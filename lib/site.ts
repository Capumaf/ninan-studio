import type { Lang } from "@/content/i18n"

export const SITE_URL = "https://ninan-studio.com"
export const SITE_NAME = "Ninan Studio"

export const SITE_META: Record<Lang, { title: string; description: string; tagline: string; locale: string }> = {
  en: {
    title: "Ninan Studio — Digital systems for startups",
    description:
      "Independent digital studio by Cesar Pumayalla. Websites, product systems and AI-assisted workflows for startups and service businesses, built with clarity.",
    tagline: "Digital systems for startups. Built with clarity.",
    locale: "en_US",
  },
  es: {
    title: "Ninan Studio — Sistemas digitales para startups",
    description:
      "Estudio digital independiente de Cesar Pumayalla. Webs, sistemas de producto y flujos de trabajo con IA para startups y negocios de servicios, construidos con claridad.",
    tagline: "Sistemas digitales para startups. Construidos con claridad.",
    locale: "es_ES",
  },
  de: {
    title: "Ninan Studio — Digitale Systeme für Startups",
    description:
      "Unabhängiges Digitalstudio von Cesar Pumayalla. Websites, Produktsysteme und KI-gestützte Workflows für Startups und Dienstleister – mit Klarheit gebaut.",
    tagline: "Digitale Systeme für Startups. Mit Klarheit gebaut.",
    locale: "de_DE",
  },
}
