import type { Dictionary } from "./i18n.types"

export const es: Dictionary = {
  hero: {
    t1: "Sistemas digitales",
    t2: "para startups.",
    t3: "Construidos con claridad.",
    t4: "Constructor de Productos Digitales",

    p1: "Construyo sistemas digitales modernos: interfaces frontend, flujos de producto, automatización y operaciones para startups.",
    p2: "NINAN es una práctica digital independiente que combina desarrollo frontend, pensamiento de producto, flujos de trabajo asistidos por IA y ejecución de negocio para startups y equipos en crecimiento.",

    start: "Iniciar un proyecto",
    view: "Trabajo seleccionado",

    based: "Entre Europa y LATAM",

    issue: "Práctica digital independiente",
    place: "Remoto — Europa / LATAM",
    est: "Enfocado en ejecución para startups",

    principle: "Capacidades",

    m1: "Sistemas de producto y flujos para startups",
    m2: "Interfaces frontend e implementación de UI",
    m3: "Operaciones y automatización asistidas por IA",

    available: "Abierto a proyectos freelance, consultoría y roles full-time seleccionados",
  },

  nav: {
    about: "Sobre mí",
    work: "Trabajo",
    services: "Servicios",
    process: "Proceso",
    contact: "Contacto",
    processCta: "Proceso",
    contactCta: "Contacto",
    menu: "Menú",
    close: "Cerrar",
  },

  about: {
  kicker: "SOBRE MÍ",
  title: "NINAN Studio es una práctica digital independiente de\u00A0Cesar\u00A0Pumayalla — un constructor de productos digitales con una Maestría en Innovation & Design Management, que combina pensamiento estratégico, diseño visual y desarrollo web moderno para construir productos, sistemas y flujos de trabajo que realmente funcionan para startups y equipos en crecimiento.",
  p1: "Diseñar, programar y lanzar.",
  bullets: [
    "Tecnología — Sistemas frontend construidos con Next.js, React y TypeScript.",
    "Producto — Flujos de usuario, pensamiento MVP y ejecución estructurada.",
    "Automatización — Flujos de trabajo asistidos por IA y eficiencia operativa.",
    "Operaciones — Procesos, coordinación y sistemas que soportan el crecimiento.",
  ],
},

  work: {
    kickerLeft: "TRABAJO",
    kickerRight: "SELECCIONADO",
    title: "Trabajo",
    desc: "Productos digitales, interfaces frontend, flujos con IA y sitios en producción.",
    more: "Contexto adicional, demos y detalles de proyectos disponibles bajo solicitud.",
    sideNote: "Ejecución orientada a startups en producto, frontend y operaciones.",
    viewLive: "Ver Proyecto",
    linkOnRequest: "Repositorio o demo bajo solicitud.",
    items: [
      {
        id: "romia",
        name: "ROMIA — sistema de flujo de trabajo inmobiliario con IA",
        meta: "Flujos con IA · Calificación de leads · Operaciones de venta",
        status: "EN DESARROLLO ACTIVO",
        description:
          "Un sistema de flujo de trabajo orientado a producto, diseñado para operaciones de venta inmobiliaria. ROMIA combina IA conversacional, lógica de calificación de leads, clasificación de citas y flujos de seguimiento para apoyar a equipos comerciales y mejorar la gestión de clientes en canales digitales. Resultados en vivo: +40% de tasa de calificación, <2s de latencia del sistema.",
          href: "https://romia.io",

      },
      {
        id: "amazon-fba",
        name: "Operaciones Amazon FBA — sourcing y logística",
        meta: "Operaciones de producto · Cadena de suministro · Estrategia de marca",
        status: "CASO DE NEGOCIO ACTIVO",
        description:
          "Operación de principio a fin de un producto private-label en Amazon FBA — el DV180, Magnetic Dryer Vent Connector Kit: investigación y coordinación de proveedores, evaluación de muestras, gestión de envíos multi-almacén, cumplimiento y estrategia de marca.",
        href: "https://ninancommerce.com",
        image: "/work/NinanCommerce-Desktop.webp",
        previews: [{ src: "/work/NinanCommerce-responsive.webp", alt: "Vista responsive" }],
      },
      {
        id: "ninan-os",
        name: "NINAN OS — centro de operaciones en tiempo real",
        meta: "Next.js · PostgreSQL · Prisma · Dashboards en vivo",
        status: "EN DESARROLLO ACTIVO",
        description:
          "Un sistema operativo interno construido para rastrear toda una cadena de suministro FBA en tiempo real — productos, proveedores, inventario, envíos, PPC y finanzas en un solo dashboard. Construido con Next.js, Prisma y PostgreSQL.",
        href: "https://ninancommerce.com",
      },

      {
       id: "ingrid",
        name: "Ingrid Pumayalla — portfolio de artista",
        meta: "Next.js 15 · GSAP · Animaciones Canvas · i18n EN/ES",
        status: "PRODUCCIÓN EN PROGRESO",
         description: "Un portfolio de artista bilingüe construido con Next.js 15 y JavaScript, con animaciones custom en GSAP y Canvas, diseño de movimiento inspirado en quipus, galerías de imágenes responsive e i18n completo EN/ES.",
  href: "https://ingridpumayalla.com",
},


      {
        id: "pp",
        name: "P&P Remodeling — sitio web en producción",
        meta: "Next.js + TypeScript · Páginas estructuradas · Despliegue real",
        status: "ENTREGADO",
        description:
          "Un sitio web en producción construido con Next.js y TypeScript, diseñado con estructura de página clara, carga rápida y flujo de contenido legible. Entregado con una configuración de componentes mantenible y desplegado en Vercel.",
        href: "https://www.pnp-remodeling.com/",
        image: "/work/P&Premodeling-Desktop.webp",
        previews: [{ src: "/work/P&Premodeling-responsive.webp", alt: "Vista responsive de P&P Remodeling" }],
      },
      {
        id: "guillermo",
        name: "Sitio web de práctica de psicoterapia",
        meta: "Entrega en producción · Estructura de contenido · Detalles de accesibilidad",
        status: "ENTREGADO",
        description:
          "Un sitio web calmado y centrado en contenido, diseñado para transmitir claridad y confianza. La implementación prioriza tipografía legible, jerarquía limpia y una estructura preparada para SEO y mantenibilidad a largo plazo.",
        href: "https://guillermo-rios.com",
        image: "/work/Psychotherapy-Desktop.webp",
        previews: [{ src: "/work/Psychotherapy-Mobile.webp", alt: "Vista móvil de Psychotherapy" }],
      },
      
    ],
  },

  services: {
    kicker: "SERVICIOS",
    title: "Sistemas que se pagan solos",
    intro: "Diseño y construyo los sistemas operativos que permiten a equipos pequeños escalar — sin sumar personal. Desde automatización de procesos hasta herramientas internas completas.",
    howItWorks: {
      kicker: "CÓMO TRABAJO",
      bullets: [
        "Aclarar el objetivo de negocio y el flujo del usuario",
        "Estructurar el producto, contenido y camino de ejecución",
        "Construir, validar y mejorar con entrega práctica",
      ],
      cta: "Ver trabajo",
    },
    blocks: [
      {
        title: "Auditoría de Sistemas Operativos",
        time: "1 SEMANA · DESDE €500",
        desc: "Mapeo cómo realmente funciona tu negocio — no cómo debería funcionar. Obtienes una imagen clara de dónde se pierde tiempo y dinero, más un plan de acción priorizado.",
        bullets: [
          "Mapeo completo de procesos en tus flujos principales",
          "Diagnóstico de cuellos de botella e ineficiencias",
          "Informe de oportunidades de automatización con estimados de ROI",
          "1 llamada de estrategia para revisar los hallazgos",
        ],
        cta: "Reservar auditoría",
      },
      {
        title: "Sprint de Automatización",
        time: "2–3 SEMANAS · DESDE €1,400",
        desc: "Construyo e implemento las automatizaciones que eliminan el trabajo repetitivo de tu equipo — usando n8n, Make y agentes de IA.",
        bullets: [
          "Diseño e implementación de automatización de flujos de trabajo",
          "Procesos asistidos por IA (calificación de leads, seguimientos, sincronización de datos)",
          "Integración entre tus herramientas existentes (CRM, WhatsApp, email, hojas de cálculo)",
          "Documentación y traspaso para que tu equipo lo opere de forma independiente",
        ],
        cta: "Ver ROMIA",
      },
      {
        title: "Sistemas Internos a Medida",
        time: "PROYECTO A MEDIDA · DESDE €2,500",
        desc: "Cuando el software estándar no encaja, construyo la herramienta interna que tu negocio realmente necesita — desde dashboards hasta plataformas operativas completas.",
        bullets: [
          "Dashboards y herramientas internas a medida (Next.js, PostgreSQL)",
          "Seguimiento en tiempo real: inventario, finanzas, producción o ventas",
          "Acceso basado en roles para equipos y socios",
          "Construido para escalar conforme crece tu negocio",
        ],
        cta: "Ver sistemas",
      },
    ],
    close: "¿No sabes por dónde empezar? La auditoría está pensada justo para eso.",
  },

  process: {
    kicker: "PROCESO",
    title: "Cómo trabajo",
    intro: "Un flujo de trabajo claro, enfocado en estructura, pensamiento de producto y entrega práctica.",
    intro2: "Desde el contexto de negocio hasta la ejecución, el proceso se mantiene enfocado en claridad, sistemas útiles y progreso medible.",
    rail: [
      { title: "Estructura", body: "Definir el objetivo, reducir la ambigüedad y crear una base más clara antes de construir." },
      { title: "Ejecución", body: "Traducir decisiones en interfaces, flujos de trabajo y sistemas útiles en contextos de negocio reales." },
    ],
    toggleOpen: "Abrir",
    toggleView: "Ver",
    footer: "Enfoque: sistemas útiles, flujos claros y resultados entregados.",
    steps: [
      {
        step: "PASO 01",
        title: "Contexto y objetivos",
        desc: "Entender el problema de negocio, la necesidad del usuario y el contexto operativo antes de definir la solución.",
        bullets: ["Objetivo de negocio", "Recorrido del usuario", "Restricciones operativas"],
      },
      {
        step: "PASO 02",
        title: "Estructura y estrategia",
        desc: "Organizar la información, el flujo de trabajo y el camino de ejecución en un sistema claro.",
        bullets: ["Estructura de producto", "Mapa de flujo de trabajo", "Jerarquía de contenido e interfaz"],
      },
      {
        step: "PASO 03",
        title: "Construcción e implementación",
        desc: "Traducir la estrategia en interfaces frontend, lógica de flujo de trabajo o sistemas operativos.",
        bullets: ["Implementación frontend", "Lógica de automatización", "QA e iteración"],
      },
      {
        step: "PASO 04",
        title: "Lanzamiento y mejora",
        desc: "Desplegar, validar y mejorar mediante iteración enfocada.",
        bullets: ["Despliegue o traspaso", "Ciclo de feedback", "Refinamiento y próximos pasos"],
      },
    ],
  },

  footer: {
    brand: "CESAR PUMAYALLA",
    claim: "Práctica digital independiente construyendo sistemas de producto, interfaces frontend y flujos de trabajo asistidos por IA.",
    links: {
      items: [
        { label: "TRABAJO", href: "/es#work" },
        { label: "GITHUB", href: "https://github.com/Capumaf" },
        { label: "LINKEDIN", href: "https://www.linkedin.com/in/cesarpumayalla/" },
        { label: "EMAIL", href: "mailto:cesarpumayalla@ninan-studio.com" },
      ],
    },
    contact: {
      email: "cesarpumayalla@ninan-studio.com",
      location: "Berlín, Alemania · Trabajando con clientes en Alemania / UE · Freelance y Contrato",
    },
    bottom: "© 2026 Cesar Pumayalla — Ninan Studio.",
  },

  contact: {
    kicker: "CONTACTO",
    title: "Arreglemos lo que te está costando tiempo",
    body: "Ya sea un proceso desordenado, un flujo de trabajo que no escala, o un sistema que necesitas construir desde cero — cuéntame brevemente qué está pasando y te respondo en 24–48h.",
    ctaEmail: "Email",
    ctaWhatsapp: "WhatsApp",
    form: {
      name: "Nombre",
      email: "Email",
      details: "Mensaje / detalles del proyecto",
      submit: "Enviar",
    },
    footerNote: "Berlín · EN / DE / ES · Tiempo de respuesta: 24–48h",
  },
}