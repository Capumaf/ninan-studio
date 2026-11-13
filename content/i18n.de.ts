import type { Dictionary } from "./i18n.types"

export const de: Dictionary = {
  hero: {
    t1: "Digitale Systeme",
    t2: "für Startups.",
    t3: "Mit Klarheit gebaut.",
    t4: "Digital Product Builder",

    p1: "Ich baue moderne digitale Systeme für Frontend-Interfaces, Produkt-Workflows, Automatisierung und Startup-Operations.",
    p2: "NINAN ist eine unabhängige digitale Praxis, die Frontend-Entwicklung, Produktdenken, KI-gestützte Workflows und Business-Execution für Startups und wachsende Teams kombiniert.",

    start: "Projekt starten",
    view: "Ausgewählte Arbeiten",

    based: "Zwischen Europa und Lateinamerika",

    issue: "Unabhängige digitale Praxis",
    place: "Remote — Europa / Lateinamerika",
    est: "Fokus auf Startup-Execution",

    principle: "Fähigkeiten",

    m1: "Produktsysteme & Startup-Workflows",
    m2: "Frontend-Interfaces & UI-Implementierung",
    m3: "KI-gestützte Operations & Automatisierung",

    available: "Offen für Freelance-Projekte, Beratung und ausgewählte Festanstellungen",
  },

  nav: {
    about: "Über mich",
    work: "Arbeiten",
    services: "Leistungen",
    process: "Prozess",
    contact: "Kontakt",
    processCta: "Prozess",
    contactCta: "Kontakt",
    menu: "Menü",
    close: "Schließen",
  },

  about: {
  kicker: "ÜBER MICH",
  title: "NINAN Studio ist eine unabhängige digitale Praxis von\u00A0Cesar\u00A0Pumayalla — einem Digital Product Builder mit einem Master in Innovation & Design Management, der strategisches Denken, visuelles Design und moderne Webentwicklung kombiniert, um Produkte, Systeme und Workflows zu bauen, die für Startups und wachsende Teams wirklich funktionieren.",
  p1: "Entwerfen, programmieren, ausliefern.",
  bullets: [
    "Technologie — Frontend-Systeme gebaut mit Next.js, React und TypeScript.",
    "Produkt — User Flows, MVP-Denken und strukturierte Umsetzung.",
    "Automatisierung — KI-gestützte Workflows und operative Effizienz.",
    "Operations — Prozesse, Koordination und Systeme, die Wachstum unterstützen.",
  ],
},

  work: {
    kickerLeft: "AUSGEWÄHLTE",
    kickerRight: "ARBEITEN",
    title: "Arbeiten",
    desc: "Digitale Produkte, Frontend-Interfaces, KI-Workflows und Websites in Produktion.",
    more: "Weitere Details, Demos und Projektinformationen auf Anfrage.",
    sideNote: "Startup-orientierte Umsetzung in Produkt, Frontend und Operations.",
    viewLive: "Projekt ansehen",
    linkOnRequest: "Repo oder Demo auf Anfrage.",
    items: [
      {
        id: "romia",
        name: "ROMIA — KI-gestütztes Workflow-System für Immobilien",
        meta: "KI-Workflows · Lead-Qualifizierung · Sales Operations",
        status: "IN AKTIVER ENTWICKLUNG",
        description:
          "Ein produktorientiertes Workflow-System für Vertriebsprozesse in der Immobilienbranche. ROMIA kombiniert konversationelle KI, Lead-Qualifizierungslogik, Terminklassifizierung und Follow-up-Workflows, um Vertriebsteams zu unterstützen und die Kundenbetreuung über digitale Kanäle zu verbessern. Live-Ergebnisse: +40% Qualifizierungsrate, <2s Systemlatenz.",
          href: "https://romia.io",

      },
      {
        id: "amazon-fba",
        name: "Amazon FBA Operations — Sourcing & Logistik",
        meta: "Produktoperationen · Lieferkette · Markenstrategie",
        status: "AKTIVER BUSINESS CASE",
        description:
          "End-to-End-Betrieb eines Private-Label-Produkts auf Amazon FBA — das DV180, Magnetic Dryer Vent Connector Kit: Lieferantenrecherche und -koordination, Musterbewertung, Multi-Warehouse-Versandmanagement, Compliance und Markenstrategie.",
        href: "https://ninancommerce.com",
        image: "/work/NinanCommerce-Desktop.webp",
        previews: [{ src: "/work/NinanCommerce-responsive.webp", alt: "Responsive Vorschau" }],
      },
      {
        id: "ninan-os",
        name: "NINAN OS — Operations-Zentrale in Echtzeit",
        meta: "Next.js · PostgreSQL · Prisma · Live-Dashboards",
        status: "IN AKTIVER ENTWICKLUNG",
        description:
          "Ein internes Operations-System, das eine komplette FBA-Lieferkette in Echtzeit verfolgt — Produkte, Lieferanten, Inventar, Versand, PPC und Finanzen in einem einzigen Dashboard. Gebaut mit Next.js, Prisma und PostgreSQL.",
        href: "https://ninancommerce.com",
      },

      {
       id: "ingrid",
        name: "Ingrid Pumayalla — Künstlerportfolio",
        meta: "Next.js 15 · GSAP · Canvas-Animationen · i18n EN/ES",
        status: "IN PRODUKTION",
         description: "Ein zweisprachiges Künstlerportfolio, gebaut mit Next.js 15 und JavaScript, mit individuellen GSAP-Canvas-Animationen, von Quipus inspiriertem Motion Design, responsiven Bildergalerien und vollständigem EN/ES-i18n.",
  href: "https://ingridpumayalla.com",
},


      {
        id: "pp",
        name: "P&P Remodeling — Website in Produktion",
        meta: "Next.js + TypeScript · Strukturierte Seiten · Reales Deployment",
        status: "AUSGELIEFERT",
        description:
          "Eine Website in Produktion, gebaut mit Next.js und TypeScript, mit klarer Seitenstruktur, schneller Ladezeit und lesbarem Content-Flow. Geliefert mit wartbarer Komponentenstruktur und deployed auf Vercel.",
        href: "https://www.pnp-remodeling.com/",
        image: "/work/P&Premodeling-Desktop.webp",
        previews: [{ src: "/work/P&Premodeling-responsive.webp", alt: "Responsive Vorschau P&P Remodeling" }],
      },
      {
        id: "guillermo",
        name: "Website für Psychotherapiepraxis",
        meta: "Auslieferung in Produktion · Content-Struktur · Barrierefreiheit",
        status: "AUSGELIEFERT",
        description:
          "Eine ruhige, inhaltsgeführte Website, die Klarheit und Vertrauen vermittelt. Die Umsetzung priorisiert lesbare Typografie, klare Hierarchie und eine Struktur, die auf SEO und langfristige Wartbarkeit ausgelegt ist.",
        href: "https://guillermo-rios.com",
        image: "/work/Psychotherapy-Desktop.webp",
        previews: [{ src: "/work/Psychotherapy-Mobile.webp", alt: "Mobile Vorschau Psychotherapy" }],
      },
      
    ],
  },

  services: {
    kicker: "LEISTUNGEN",
    title: "Systeme, die sich selbst finanzieren",
    intro: "Ich entwerfe und baue die operativen Systeme, die schlanken Teams das Skalieren ermöglichen — ohne zusätzliches Personal. Von Prozessautomatisierung bis zu vollständigen internen Tools.",
    howItWorks: {
      kicker: "SO ARBEITE ICH",
      bullets: [
        "Geschäftsziel und Nutzer-Workflow klären",
        "Produkt, Inhalt und Umsetzungsweg strukturieren",
        "Bauen, validieren und mit praktischer Umsetzung verbessern",
      ],
      cta: "Arbeiten ansehen",
    },
    blocks: [
      {
        title: "Audit der Betriebssysteme",
        time: "1 WOCHE · AB €500",
        desc: "Ich analysiere, wie dein Unternehmen tatsächlich läuft — nicht, wie es laufen sollte. Du bekommst ein klares Bild davon, wo Zeit und Geld verloren gehen, plus einen priorisierten Aktionsplan.",
        bullets: [
          "Vollständige Prozessanalyse deiner Kern-Workflows",
          "Diagnose von Engpässen und Ineffizienzen",
          "Bericht zu Automatisierungspotenzial mit ROI-Schätzungen",
          "1 Strategiegespräch zur Besprechung der Ergebnisse",
        ],
        cta: "Audit buchen",
      },
      {
        title: "Automatisierungs-Sprint",
        time: "2–3 WOCHEN · AB €1.400",
        desc: "Ich baue und implementiere die Automatisierungen, die die repetitivste Arbeit deines Teams eliminieren — mit n8n, Make und KI-Agenten.",
        bullets: [
          "Design und Implementierung von Workflow-Automatisierung",
          "KI-gestützte Prozesse (Lead-Qualifizierung, Follow-ups, Datensynchronisation)",
          "Integration zwischen deinen bestehenden Tools (CRM, WhatsApp, E-Mail, Tabellen)",
          "Dokumentation und Übergabe, damit dein Team es eigenständig betreiben kann",
        ],
        cta: "ROMIA ansehen",
      },
      {
        title: "Individuelle interne Systeme",
        time: "PROJEKTBASIERT · AB €2.500",
        desc: "Wenn Standardsoftware nicht passt, baue ich das interne Tool, das dein Unternehmen wirklich braucht — von Dashboards bis zu vollständigen Betriebsplattformen.",
        bullets: [
          "Individuelle Dashboards und interne Tools (Next.js, PostgreSQL)",
          "Echtzeit-Tracking: Inventar, Finanzen, Produktion oder Verkauf",
          "Rollenbasierter Zugriff für Teams und Partner",
          "Gebaut, um mit deinem Unternehmen zu skalieren",
        ],
        cta: "Systeme ansehen",
      },
    ],
    close: "Nicht sicher, wo du anfangen sollst? Genau dafür ist das Audit gedacht.",
  },

  process: {
    kicker: "PROZESS",
    title: "So arbeite ich",
    intro: "Ein klarer Workflow mit Fokus auf Struktur, Produktdenken und praktische Umsetzung.",
    intro2: "Vom Geschäftskontext bis zur Umsetzung bleibt der Prozess auf Klarheit, nützliche Systeme und messbaren Fortschritt fokussiert.",
    rail: [
      { title: "Struktur", body: "Ziel definieren, Unklarheiten reduzieren und eine klarere Grundlage vor dem Bauen schaffen." },
      { title: "Umsetzung", body: "Entscheidungen in Interfaces, Workflows und Systeme übersetzen, die in realen Geschäftskontexten nützlich sind." },
    ],
    toggleOpen: "Öffnen",
    toggleView: "Ansehen",
    footer: "Fokus: nützliche Systeme, klare Workflows und ausgelieferte Ergebnisse.",
    steps: [
      {
        step: "SCHRITT 01",
        title: "Kontext & Ziele",
        desc: "Das Geschäftsproblem, den Nutzerbedarf und den operativen Kontext verstehen, bevor die Lösung definiert wird.",
        bullets: ["Geschäftsziel", "User Journey", "Operative Rahmenbedingungen"],
      },
      {
        step: "SCHRITT 02",
        title: "Struktur & Strategie",
        desc: "Informationen, Workflow und Umsetzungsweg in ein klares System organisieren.",
        bullets: ["Produktstruktur", "Workflow-Map", "Content- und Interface-Hierarchie"],
      },
      {
        step: "SCHRITT 03",
        title: "Bauen & Implementieren",
        desc: "Die Strategie in Frontend-Interfaces, Workflow-Logik oder operative Systeme übersetzen.",
        bullets: ["Frontend-Implementierung", "Automatisierungslogik", "QA und Iteration"],
      },
      {
        step: "SCHRITT 04",
        title: "Launch & Verbesserung",
        desc: "Deployen, validieren und durch fokussierte Iteration verbessern.",
        bullets: ["Deployment oder Übergabe", "Feedback-Loop", "Verfeinerung und nächste Schritte"],
      },
    ],
  },

  footer: {
    brand: "CESAR PUMAYALLA",
    claim: "Unabhängige digitale Praxis für Produktsysteme, Frontend-Interfaces und KI-gestützte Workflows.",
    links: {
      items: [
        { label: "ARBEITEN", href: "/de#work" },
        { label: "GITHUB", href: "https://github.com/Capumaf" },
        { label: "LINKEDIN", href: "https://www.linkedin.com/in/cesarpumayalla/" },
        { label: "EMAIL", href: "mailto:cesarpumayalla@ninan-studio.com" },
      ],
    },
    contact: {
      email: "cesarpumayalla@ninan-studio.com",
      location: "Berlin, Deutschland · Arbeit mit Kunden in Deutschland / EU · Freelance & Vertrag",
    },
    bottom: "© 2026 Cesar Pumayalla — Ninan Studio.",
  },

  contact: {
    kicker: "KONTAKT",
    title: "Lass uns beheben, was dich Zeit kostet",
    body: "Ob ein unübersichtlicher Prozess, ein Workflow, der nicht skaliert, oder ein System, das du von Grund auf brauchst — beschreib mir kurz, worum es geht, und ich melde mich innerhalb von 24–48h.",
    ctaEmail: "E-Mail",
    ctaWhatsapp: "WhatsApp",
    form: {
      name: "Name",
      email: "E-Mail",
      details: "Nachricht / Projektdetails",
      submit: "Senden",
    },
    footerNote: "Berlin · EN / DE / ES · Antwortzeit: 24–48h",
  },
}