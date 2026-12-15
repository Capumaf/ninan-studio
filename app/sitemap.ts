import type { MetadataRoute } from "next"
import { languages } from "@/content/i18n"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return languages.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: new Date(),
    alternates: {
      languages: Object.fromEntries(languages.map((l) => [l, `${SITE_URL}/${l}`])),
    },
  }))
}
