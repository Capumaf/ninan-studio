import "../globals.css"
import type { ReactNode } from "react"
import type { Metadata } from "next"
import { languages, type Lang } from "@/content/i18n"
import { SITE_META, SITE_NAME, SITE_URL } from "@/lib/site"
import { I18nProvider } from "@/components/i18n/I18nProvider"
import Header from "@/components/nav/Header"
import Footer from "@/components/layout/Footer"

function isLang(x: string): x is Lang {
  return (languages as readonly string[]).includes(x)
}

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const safeLang: Lang = isLang(lang) ? lang : "en"
  const meta = SITE_META[safeLang]

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${safeLang}`,
      languages: {
        ...Object.fromEntries(languages.map((l) => [l, `/${l}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: `/${safeLang}`,
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      locale: meta.locale,
      alternateLocale: languages.filter((l) => l !== safeLang).map((l) => SITE_META[l].locale),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  }
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const resolvedParams = await params
  const lang = resolvedParams?.lang
  const safeLang: Lang = lang && isLang(lang) ? lang : "en"

  return (
    <html lang={safeLang} suppressHydrationWarning>
      <body>
        <I18nProvider key={safeLang} lang={safeLang}>
          <Header />
          <main className="pt-12 md:pt-14">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  )
}