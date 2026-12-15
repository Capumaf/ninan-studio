import { ImageResponse } from "next/og"
import { languages, type Lang } from "@/content/i18n"
import { SITE_META } from "@/lib/site"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Ninan Studio"

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }))
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const safeLang: Lang = (languages as readonly string[]).includes(lang) ? (lang as Lang) : "en"
  const [line1, line2] = SITE_META[safeLang].tagline.split(". ")

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F7F7F5",
          color: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase" }}>
          <span style={{ fontWeight: 700 }}>Ninan</span>
          <span style={{ marginLeft: 12, opacity: 0.55 }}>Studio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>{line1.endsWith(".") ? line1 : `${line1}.`}</span>
          <span style={{ opacity: 0.45 }}>{line2}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
            opacity: 0.6,
            borderTop: "1px solid rgba(10,10,10,0.15)",
            paddingTop: 28,
          }}
        >
          <span>Cesar Pumayalla</span>
          <span>ninan-studio.com</span>
        </div>
      </div>
    ),
    size,
  )
}
