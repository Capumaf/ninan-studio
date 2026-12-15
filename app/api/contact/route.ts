import { Resend } from "resend"

export const runtime = "nodejs"

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

const MAX = { name: 120, email: 200, message: 5000 }
const MIN_FILL_MS = 3000
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 3

// Best effort: per-instance memory, resets on cold start.
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > RATE_MAX
}

const AUTO_REPLY = {
  en: {
    subject: "Thanks for reaching out — Ninan Studio",
    greeting: (n: string) => `Hi ${n},`,
    lines: [
      "Thank you for reaching out.",
      "I've received your message and I'll get back to you within 24–48h.",
    ],
    signoff: "Best,",
  },
  es: {
    subject: "Gracias por escribir — Ninan Studio",
    greeting: (n: string) => `Hola ${n},`,
    lines: [
      "Gracias por escribirme.",
      "Recibí tu mensaje y te respondo en 24–48h.",
    ],
    signoff: "Un saludo,",
  },
  de: {
    subject: "Danke für deine Nachricht — Ninan Studio",
    greeting: (n: string) => `Hallo ${n},`,
    lines: [
      "danke für deine Nachricht.",
      "Ich habe sie erhalten und melde mich innerhalb von 24–48h.",
    ],
    signoff: "Viele Grüße",
  },
} as const

type ReplyLang = keyof typeof AUTO_REPLY

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY

    if (!apiKey) {
      console.error("Missing RESEND_API_KEY")
      return Response.json(
        { success: false, error: "Server configuration error." },
        { status: 500 }
      )
    }

    const body = await req.json()
    const name = String(body?.name ?? "").trim()
    const email = String(body?.email ?? "").trim()
    const message = String(body?.message ?? "").trim()
    const lang: ReplyLang = body?.lang in AUTO_REPLY ? body.lang : "en"

    // Bots: filled honeypot or submitted too fast. Pretend success, send nothing.
    const elapsed = Number(body?.elapsed)
    if (body?.website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
      return Response.json({ success: true })
    }

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    if (rateLimited(ip)) {
      return Response.json(
        { success: false, error: "Too many requests." },
        { status: 429 }
      )
    }

    if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
      return Response.json(
        { success: false, error: "Message too long." },
        { status: 400 }
      )
    }

    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "Please complete all fields." },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      return Response.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      )
    }

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />")

    const ownerEmail = "cesarpumayallaf@gmail.com"
    const senderEmail = "cesarpumayalla@ninan-studio.com"

    // 1) Email para ti
    const ownerResult = await resend.emails.send({
      from: `Ninan Studio <${senderEmail}>`,
      to: ownerEmail,
      replyTo: email,
      subject: `New inquiry (${lang.toUpperCase()}) — ${name}`,
      text: `New message from ninan-studio.com

Name: ${name}
Email: ${email}

Message:
${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin: 0 0 16px;">New inquiry</h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
          <div style="margin-top: 20px;">
            <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
            <p style="margin: 0;">${safeMessage}</p>
          </div>
        </div>
      `,
    })

    if (ownerResult.error) {
      console.error("Owner email error:", ownerResult.error)
      return Response.json(
        { success: false, error: "Could not send message." },
        { status: 500 }
      )
    }

    // 2) Auto-reply para el usuario, en su idioma
    const r = AUTO_REPLY[lang]
    const autoReplyResult = await resend.emails.send({
      from: `Ninan Studio <${senderEmail}>`,
      to: email,
      subject: r.subject,
      text: `${r.greeting(name)}

${r.lines.join("\n\n")}

${r.signoff}
Cesar Pumayalla
Ninan Studio`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #111;">
          <p>${r.greeting(safeName)}</p>
          ${r.lines.map((l) => `<p>${l}</p>`).join("\n          ")}
          <p style="margin-top: 24px;">
            ${r.signoff}<br />
            Cesar Pumayalla<br />
            Ninan Studio
          </p>
        </div>
      `,
    })

    if (autoReplyResult.error) {
      console.error("Auto-reply error:", autoReplyResult.error)
    }

    return Response.json({
      success: true,
      message: "Message sent successfully.",
    })
  } catch (error: unknown) {
    console.error("CONTACT API ERROR:", error)

    return Response.json(
      {
        success: false,
        error: "Something went wrong.",
      },
      { status: 500 }
    )
  }
}