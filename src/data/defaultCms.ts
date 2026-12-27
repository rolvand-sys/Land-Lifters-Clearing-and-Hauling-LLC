import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'llch-v3',
  updatedAt: '2026-12-27T23:45:00.000Z',
  theme: {
    primaryColor: '#4F7B19',
    primaryDarkColor: '#3B5E10',
    accentColor: '#DFB37A',
    lightGreenColor: '#B9DC7A',
    darkSurfaceColor: '#1B2314',
    darkCardColor: '#24301B',
  },
  business: {
    businessName: 'Land Lifters Clearing and Hauling LLC',
    shortName: 'Land Lifters Clearing and Hauling LLC',
    brandMonogram: 'LLCH',
    ownerName: 'Dana G. Robbins',
    assistantName: 'Ashley',
    primaryKeyword: {
      en: 'Land Clearing, Site Grading, Driveways & Hauling',
      es: 'Desmonte de Terrenos, Nivelación, Accesos y Acarreo',
    },
    cityState: 'Citrus Springs, FL',
    serviceArea:
      'Citrus & Marion Counties, FL — Citrus Springs, Dunnellon, Inverness, Beverly Hills, Crystal River, Hernando, Lecanto, Homosassa & Ocala',
    serviceCities: [
      'Citrus Springs, FL',
      'Dunnellon, FL',
      'Inverness, FL',
      'Beverly Hills, FL',
      'Crystal River, FL',
      'Ocala, FL',
    ],
    phone: '(352) 302-0263',
    phoneHref: 'tel:+13523020263',
    email: '',
    operatingHours: {
      en: 'Call (352) 302-0263 to Confirm Hours & Free Estimates',
      es: 'Llama al (352) 302-0263 para Confirmar Horarios y Estimados Gratis',
    },
    googleRating: 4.1,
    googleReviewCount: 11,
    googleRatingLabel: {
      en: '4.1★ · 11 Google Reviews · Veteran-Owned Land Clearing',
      es: '4.1★ · 11 Reseñas en Google · Empresa Veterana de Desmonte',
    },
    logoUrl: '/assets/llch/logo.png',
    heroImageUrl: '/assets/llch/hero.jpg',
    assistantAvatarUrl: '/assets/llch/ashley-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 450,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard residential lot, brush cleanup & homesite pad prep',
        subtitleEs: 'Lote residencial estándar, limpieza de maleza y preparación de base',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre homesite clearing, culvert apron & driveway grading',
        subtitleEs: 'Desmonte de medio acre, alcantarilla y nivelación de entrada',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre wooded parcel with oak/pine thinning & root raking',
        subtitleEs: 'Parcela arbolada completa de 1 acre con rastrillado de raíces',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Mini-farm, barn pad, pasture underbrush clearing & fence lines',
        subtitleEs: 'Finca pequeña, base para establo, limpieza de pastizal y cercas',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage tracts, ranch land & builder sites',
        subtitleEs: 'Descuento multi-acre · Fincas extensas, ranchos y constructoras',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Underbrush & Saw Palmetto Clearing',
        labelEs: 'Limpieza Ligera de Maleza y Palmito',
        descriptionEn: 'Thin scrub, saw palmettos, small saplings & rough grading without dense timber',
        descriptionEs: 'Matorral ligero, palmito sierra, brotes pequeños y nivelación inicial',
        fixedRates: {
          '0.25': [650, 950],
          '0.50': [1100, 1550],
          '1.00': [1850, 2600],
          '2.00': [3300, 4600],
        },
        perAcreRange: [1450, 2100],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Standard Wooded Lot Clearing & Grading',
        labelEs: 'Desmonte Estándar Arbolado y Nivelación',
        descriptionEn: 'Dense Florida scrub oak, pine clearing, selective canopy keep & pad leveling',
        descriptionEs: 'Robles y pinos medianos, preservación selectiva de sombra y nivelación',
        fixedRates: {
          '0.25': [950, 1450],
          '0.50': [1650, 2400],
          '1.00': [2800, 4100],
          '2.00': [5100, 7400],
        },
        perAcreRange: [2350, 3400],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Full Site Prep',
        labelEs: 'Desmonte Pesado, Tocones y Preparación Total',
        descriptionEn: 'Thick pine/oak canopy, root raking, stump extraction & finish build-pad grade',
        descriptionEs: 'Arboleda densa, extracción de tocones, rastrillado y rasante lista para obra',
        fixedRates: {
          '0.25': [1400, 2150],
          '0.50': [2450, 3600],
          '1.00': [4200, 6200],
          '2.00': [7600, 11200],
        },
        perAcreRange: [3500, 5200],
      },
    ],
    addons: [
      {
        id: 'culvert-driveway',
        icon: 'wrench',
        price: 1250,
        labelEn: 'Culvert Pipe & Driveway Apron Prep',
        labelEs: 'Instalación de Alcantarilla y Acceso',
        descriptionEn: 'Driveway culvert pipe setting, ditch slope shaping & limerock or millings base',
        descriptionEs: 'Colocación de tubo alcantarilla, conformado de cuneta y base de acceso',
      },
      {
        id: 'millings-limerock',
        icon: 'disc',
        price: 1450,
        labelEn: 'Asphalt Millings / Limerock Delivery & Spread',
        labelEs: 'Entrega y Tendido de Fresado o Caliza',
        descriptionEn: 'Hauled and laser-graded compacted driveway aggregate with clean edge crown',
        descriptionEs: 'Acarreo y tendido compactado de fresado asfáltico o roca caliza nivelada',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 680,
        labelEn: 'Dump-Trailer Brush, Log & Debris Haul-Off',
        labelEs: 'Acarreo y Retiro de Troncos y Escombros',
        descriptionEn: 'Full hydraulic dump-trailer load removal of cleared brush, stumps & storm limbs',
        descriptionEs: 'Retiro en remolque hidráulico de ramas, troncos y desechos vegetales',
      },
      {
        id: 'building-pad',
        icon: 'shovel',
        price: 920,
        labelEn: 'House / Barn Pad Grading & Fill Spread',
        labelEs: 'Nivelación y Relleno de Plataforma para Casa/Nave',
        descriptionEn: 'Compacted level pad grading for new construction, mobile homes, pole barns & sheds',
        descriptionEs: 'Plataforma compactada y nivelada para construcción, bodega o casa prefabricada',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Army Veteran Owned · Citrus & Marion Counties, Florida — Serving Since 2016',
        es: 'Empresa de Veterano del Ejército · Condados de Citrus y Marion — Desde 2016',
      },
      licensedLabel: {
        en: 'USDOT #3742066 · FL #L16000172398',
        es: 'USDOT #3742066 · FL #L16000172398',
      },
      spanishBadge: {
        en: 'Citrus Springs & Dunnellon, FL · 4.1★ Google',
        es: 'Citrus Springs y Dunnellon, FL · 4.1★ Google',
      },
      subheadline: {
        en: 'Land Lifters Clearing and Hauling LLC provides dependable land clearing, forestry mulching, hauling, site prep, tree work, demolition, grading, driveways & culverts across Citrus Springs, Dunnellon, Inverness, Crystal River & Ocala.',
        es: 'Land Lifters Clearing and Hauling LLC ofrece desmonte profesional de terrenos, desbroce forestal, acarreo, preparación de lotes, trabajos de árboles, demolición, nivelación y entradas en Citrus Springs, Dunnellon, Inverness y Ocala.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (352) 302-0263',
        es: 'Llamar (352) 302-0263',
      },
      serviceAreaPrefix: {
        en: 'Proudly Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Send your parcel or driveway details to Dana G. Robbins — or call (352) 302-0263 directly.',
        es: 'Envía los detalles de tu terreno o acceso a Dana G. Robbins — o llama al (352) 302-0263.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Building Lots, Acreage & Rural Estates',
        es: 'Planificación Preliminar · Lotes Residenciales, Fincas y Acceso',
      },
      title: {
        en: 'Land Clearing & Hauling Cost Estimator',
        es: 'Calculadora de Desmonte, Nivelación y Acarreo',
      },
      subtitle: {
        en: 'Get a quick ballpark range for underbrush removal, wooded lot clearing, culvert aprons, asphalt millings driveways, building pads, or dump-trailer haul-off.',
        es: 'Obtén un rango preliminar para limpieza de maleza, desmonte arbolado, alcantarillas, entradas de fresado asfáltico, plataformas o acarreo.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Tract Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Tree density, stump volume, soil conditions, fill dirt/limerock tonnage, and haul distances are confirmed during your free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. La densidad de árboles, volumen de tocones, tipo de suelo y tonelaje de material se confirman en tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Solicita Tu Visita Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range directly to Land Lifters Clearing and Hauling LLC to schedule a walkthrough with Dana.',
        es: 'Envía este rango preliminar a Land Lifters Clearing and Hauling LLC para coordinar una visita con Dana.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7:30 AM – 6:00 PM · Citrus Springs, Dunnellon & Ocala, FL',
        es: 'Lun – Sáb 7:30 AM – 6:00 PM · Citrus Springs, Dunnellon y Ocala, FL',
      },
      title: {
        en: 'Schedule a Free On-Site Walkthrough',
        es: 'Agenda Tu Visita Gratis al Terreno',
      },
      subtitle: {
        en: 'Pick a convenient arrival window Monday through Saturday for Dana to walk your lot, mark selective shade trees to keep, and hand you a clear written quote.',
        es: 'Elige una ventana disponible de lunes a sábado para que Dana recorra tu terreno, marque los árboles a conservar y te entregue una cotización clara.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Services · Clearing, Grading, Driveways & Hauling',
        es: '6 Servicios Principales · Desmonte, Nivelación, Entradas y Acarreo',
      },
      title: {
        en: 'Complete Land Prep From Raw Woods to Build-Ready',
        es: 'Del Monte Cerrado a Un Terreno Listo Para Construir',
      },
      subtitle: {
        en: 'Owner-operated equipment, fair pricing, and meticulous finish work backed by Army veteran discipline and southern hospitality across Central Florida.',
        es: 'Maquinaria propia operada por su dueño, precios justos y acabado minucioso con disciplina de veterano y trato cercano en el centro de Florida.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '12 Real Project Photos · Google Business & Facebook',
        es: '12 Fotos Reales de Proyectos · Google Business y Facebook',
      },
      title: {
        en: 'Land Lifters Clearing and Hauling in the Field',
        es: 'Land Lifters Clearing and Hauling en Acción',
      },
      subtitle: {
        en: 'Authentic photos from our Google Business Profile and Facebook page — showing real land clearing, house pad grading, grapple loading, forestry mulching, debris hauling, and our local Citrus Springs crew.',
        es: 'Fotos reales de nuestro perfil de Google Business y Facebook: desmontes, nivelación de plataformas, carga de troncos, desbroce de palmitos, acarreo pesado y nuestro equipo local en Citrus Springs.',
      },
    },
    reviews: {
      kicker: {
        en: '4.1★ Google Rating (11 Total Reviews) · Citrus Springs, FL',
        es: '4.1★ en Google (11 Reseñas Totales) · Citrus Springs, FL',
      },
      title: {
        en: 'Featured 5-Star Google Reviews',
        es: 'Reseñas Destacadas de 5 Estrellas en Google',
      },
      subtitle: {
        en: 'Real customer reviews from Land Lifters Clearing and Hauling LLC on Google — read feedback from property owners across Citrus and Marion Counties.',
        es: 'Reseñas reales de clientes de Land Lifters Clearing and Hauling LLC en Google — lee las experiencias de propietarios en Citrus y Marion County.',
      },
      leaveReviewNote: {
        en: 'Worked with Land Lifters Clearing and Hauling LLC? Share your experience on Google or connect with us on Facebook.',
        es: '¿Trabajaste con Land Lifters Clearing and Hauling LLC? Comparte tu reseña en Google o visítanos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Grading & Hauling FAQ',
        es: 'Preguntas Sobre Desmonte, Nivelación y Acarreo',
      },
      subtitle: {
        en: 'Straight answers on our service radius, selective tree clearing, culvert & driveway installations, fill hauling, and how free site walkthroughs work.',
        es: 'Respuestas claras sobre nuestra zona de cobertura, preservación de árboles, alcantarillas, acarreo de rellenos y cómo agendar tu visita gratuita.',
      },
    },
    footer: {
      tagline: {
        en: 'Land Lifters Clearing and Hauling LLC — Army veteran-owned land clearing, brush & tree removal, grading, driveways, culverts & hauling serving Citrus and Marion Counties since 2016.',
        es: 'Land Lifters Clearing and Hauling LLC — Empresa veterana de desmonte, retiro de maleza y árboles, nivelación, entradas y acarreo en Citrus y Marion County desde 2016.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Ashley with Land Lifters Clearing and Hauling LLC in Citrus Springs, FL. Ask me about lot clearing, driveways & culverts, fill/debris hauling, ballpark estimates, or book a free walkthrough with Dana!",
      welcomeEs:
        '¡Hola! Soy Ashley de Land Lifters Clearing and Hauling LLC en Citrus Springs, FL. Pregúntame sobre desmonte de lotes, entradas con fresado, alcantarillas, acarreos o agenda una visita gratis con Dana.',
      extraInstructions:
        "You are Ashley, the friendly bilingual virtual assistant (23 years old) for Land Lifters Clearing and Hauling LLC (Florida LLC #L16000172398, USDOT #3742066, Army veteran-owned, operating since 2016) based at 8135 N Brook Way, Citrus Springs, FL 34433. Owner / Operator: Dana G. Robbins (crew also includes Michael). Primary Phone: (352) 302-0263. Google Rating: 4.1★ across 11 verified Google reviews. Hours: Call (352) 302-0263 to confirm availability and schedule free on-site estimates. Google Business Profile: https://share.google/mDOsOT2NVYdsf0OUJ. Facebook Page: https://www.facebook.com/landlifters/. Service Area: Citrus & Marion Counties — Citrus Springs, Dunnellon, Inverness, Beverly Hills, Crystal River, Hernando, Lecanto, Homosassa & Ocala. Core Services (from Facebook & Google): Land Clearing, Forestry Mulching, Hauling, Site Prep, Tree Work, Demolition, Lot Grading, House/Barn Building Pads, Asphalt Millings & Limerock Driveways, Culvert Pipes & Firewood Delivery. Estimator ballpark figures: Minimum mobilization $450; 1/4 acre ~$650–$2,150, 1/2 acre ~$1,100–$3,600, 1 acre ~$1,850–$6,200, 2 acres ~$3,300–$11,200, 5+ acre tracts qualify for a 12% multi-acre discount. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Residential & Acreage Land Clearing',
      titleEs: 'Desmonte Residencial y de Fincas',
      summaryEn:
        'Clean clearing of overgrown pine, scrub oak, and dense saw palmetto lots while carefully flagging and preserving the healthy shade trees you want to keep.',
      summaryEs:
        'Limpieza completa de terrenos cerrados con pinos, robles y palmito sierra, protegiendo y conservando los árboles de sombra que elijas.',
      highlightsEn: [
        'Selective canopy preservation around oaks & pines',
        'Heavy underbrush, vines & palmetto root removal',
        'Clean park-like finish with zero trash buried',
      ],
      highlightsEs: [
        'Preservación selectiva de robles y pinos sanos',
        'Arranque profundo de palmito y maleza densa',
        'Terreno limpio sin enterrar troncos ni escombros',
      ],
    },
    {
      id: 'grading-pads',
      number: '02',
      icon: 'layers',
      titleEn: 'Site Prep, Lot Grading & Building Pads',
      titleEs: 'Preparación, Nivelación y Plataformas',
      summaryEn:
        'Precision laser-checked rough and finish grading for new custom homes, manufactured home pads, pole barns, detached garages, and backyard drainage.',
      summaryEs:
        'Nivelación precisa para cimientos de viviendas, casas prefabricadas, bodegas agrícolas, cocheras y pendientes de drenaje pluvial.',
      highlightsEn: [
        'House, barn & shed pad leveling and compaction',
        'Positive drainage slope away from foundations',
        'Root-raked soil ready for builders or sod',
      ],
      highlightsEs: [
        'Plataformas niveladas y compactadas para obra',
        'Pendiente de drenaje alejada de los cimientos',
        'Suelo limpio y rastrillado listo para construir o empastar',
      ],
    },
    {
      id: 'driveways-culverts',
      number: '03',
      icon: 'disc',
      titleEn: 'Driveways, Millings & Culvert Pipes',
      titleEs: 'Entradas, Fresado Asfáltico y Alcantarillas',
      summaryEn:
        'Durable driveway installations using compacted asphalt millings, Florida limerock, or crushed stone paired with properly pitched culvert pipes and swales.',
      summaryEs:
        'Construcción de caminos y entradas con fresado asfáltico compactado o caliza de Florida, junto con tubos de alcantarilla y cunetas bien drenadas.',
      highlightsEn: [
        'Asphalt millings, limerock & gravel spread and crowned',
        'County-spec culvert pipe placement & ditch grading',
        'Aprons, turnarounds & RV/boat parking pads',
      ],
      highlightsEs: [
        'Fresado asfáltico, caliza y grava nivelada y compactada',
        'Colocación de tubería pluvial y perfilado de cunetas',
        'Accesos, retornos y bahías para remolques o RV',
      ],
    },
    {
      id: 'hauling-fill',
      number: '04',
      icon: 'shovel',
      titleEn: 'Fill Dirt, Aggregate & Debris Hauling',
      titleEs: 'Acarreo de Relleno, Grava y Escombros',
      summaryEn:
        'Reliable dump-trailer hauling of clean fill dirt, topsoil, limerock, asphalt millings, cleared logs, stumps, concrete chunks, and storm debris.',
      summaryEs:
        'Servicio de volteo y remolque hidráulico para tierra de relleno, caliza, fresado asfáltico, troncos, tocones y retiro de escombros.',
      highlightsEn: [
        'Fill dirt, topsoil, sand & aggregate delivery',
        'Green waste, logs, stumps & demolition haul-off',
        'USDOT #3742066 compliant hauling fleet',
      ],
      highlightsEs: [
        'Entrega de tierra limpia, arena, caliza y fresado',
        'Retiro total de ramas, tocones y material de obra',
        'Flota autorizada USDOT #3742066',
      ],
    },
    {
      id: 'fence-pasture',
      number: '05',
      icon: 'wheat',
      titleEn: 'Fence Lines & Pasture Reclamation',
      titleEs: 'Linderos Para Cercas y Recuperación de Pastos',
      summaryEn:
        'Straight, obstacle-free perimeter corridors cleared cleanly for survey stakes and farm fencing, plus reclaiming overgrown horse and cattle pastures.',
      summaryEs:
        'Apertura recta y limpia de brechas perimetrales para topografía y cercado, además de recuperación de potreros invadidos por matorral.',
      highlightsEn: [
        'Clear survey & boundary corridors without fence damage',
        'Overgrown fencerow vine & sapling extraction',
        'Smooth access lanes for trailers and tractors',
      ],
      highlightsEs: [
        'Corredores limpios para lindero y estacas topográficas',
        'Eliminación de maleza y rebrotes en cercas existentes',
        'Carriles nivelados para paso de remolques y equipo',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Stump Extraction & Storm Debris Recovery',
      titleEs: 'Extracción de Tocones y Limpieza Post-Tormenta',
      summaryEn:
        'Safe removal of uprooted pines, storm-damaged oaks, surface stumps, and tangled windfalls so residential lots and rural roads reopen fast.',
      summaryEs:
        'Retiro seguro de pinos caídos, robles dañados por tormenta, tocones y ramazón acumulada para despejar accesos y lotes rápidamente.',
      highlightsEn: [
        'Root-ball lifting & stump hole backfill leveling',
        'Fast blocked-driveway & fallen-tree clearing',
        'Complete branch, trunk & storm debris haul-away',
      ],
      highlightsEs: [
        'Extracción de cepellones y relleno nivelado del hueco',
        'Despeje rápido de entradas bloqueadas por árboles',
        'Acarreo completo de troncos y restos de tormenta',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'llch-work-01',
      url: '/assets/llch/work-01.jpg',
      titleEn: 'Staked & Graded Residential House Pad',
      titleEs: 'Plataforma Residencial Estacada y Nivelada',
      locationEn: 'Citrus Springs, FL · Site Prep',
      locationEs: 'Citrus Springs, FL · Preparación de Lote',
      captionEn:
        'Cleanly cleared, leveled, and staked building pad framed by mature pines — prepped and ready for new residential foundation layout.',
      captionEs:
        'Lote despejado, nivelado y marcado con estacas entre pinos maduros, listo para el trazado de cimentación residencial.',
    },
    {
      id: 'llch-work-02',
      url: '/assets/llch/work-02.jpg',
      titleEn: 'Completed Compacted Fill-Dirt House Pad',
      titleEs: 'Plataforma Compactada con Tierra de Relleno',
      locationEn: 'Citrus County, FL · House Pads',
      locationEs: 'Citrus County, FL · Plataformas',
      captionEn:
        'Imported clean orange-clay fill dirt spread evenly and compacted into a flat, elevated building pad surrounded by Florida woods.',
      captionEs:
        'Relleno limpio extendido y compactado formando una base elevada, pareja y firme rodeada de vegetación natural de Florida.',
    },
    {
      id: 'llch-work-03',
      url: '/assets/llch/work-03.jpg',
      titleEn: 'Fill-Dirt Spreading & Skid-Steer Grading',
      titleEs: 'Distribución de Relleno y Nivelación con Minicargador',
      locationEn: 'Citrus & Marion County · Grading',
      locationEs: 'Citrus y Marion County · Nivelación',
      captionEn:
        'Compact track loader actively knocking down delivered fill mounds to establish proper building pad elevation and drainage grade.',
      captionEs:
        'Cargador compacto de orugas esparciendo montículos de tierra de relleno para dar altura y pendiente correcta de drenaje.',
    },
    {
      id: 'llch-work-04',
      url: '/assets/llch/work-04.jpg',
      titleEn: 'Full-Lot Clearing with Excavator & Skid Steer',
      titleEs: 'Desmonte Completo con Excavadora y Minicargador',
      locationEn: 'Citrus Springs, FL · Google 5★ Project',
      locationEs: 'Citrus Springs, FL · Proyecto 5★ Google',
      captionEn:
        'Wide open sandy homesite cleared with both our CAT track loader and excavator while keeping tall Florida pines intact in the background.',
      captionEs:
        'Amplio lote abierto y limpio usando nuestra excavadora y minicargador CAT mientras se conservan los pinos altos del perímetro.',
    },
    {
      id: 'llch-work-05',
      url: '/assets/llch/work-05.jpg',
      titleEn: 'CAT Grapple Skid Steer Moving Pine Timber',
      titleEs: 'Minicargador CAT con Garra Moviendo Troncos',
      locationEn: 'Dunnellon, FL · Google 5★ Project',
      locationEs: 'Dunnellon, FL · Proyecto 5★ Google',
      captionEn:
        'Heavy hydraulic grapple attachment lifting felled pine logs cleanly out of the cleared work zone for safe loading and haul-off.',
      captionEs:
        'Garra hidráulica pesada trasladando troncos de pino recién cortados fuera de la zona despejada para su carga y retiro.',
    },
    {
      id: 'llch-work-06',
      url: '/assets/llch/work-06.jpg',
      titleEn: 'On-Site Timber Bucking & Complete Cleanup',
      titleEs: 'Troceo de Troncos en Sitio y Limpieza Total',
      locationEn: 'Citrus County, FL · Google 5★ Project',
      locationEs: 'Citrus County, FL · Proyecto 5★ Google',
      captionEn:
        'Crew cutting down felled pine timber with chainsaws while the loader suspends heavy logs safely off the sandy ground.',
      captionEs:
        'Nuestro equipo seccionando troncos caídos con motosierra mientras el cargador los sostiene con seguridad para agilizar el retiro.',
    },
    {
      id: 'llch-work-07',
      url: '/assets/llch/work-07.jpg',
      titleEn: 'Residential Brush & Tree Clearing Next to Home',
      titleEs: 'Limpieza de Maleza y Pinos Junto a Vivienda',
      locationEn: 'Citrus Springs, FL · Google 5★ Project',
      locationEs: 'Citrus Springs, FL · Proyecto 5★ Google',
      captionEn:
        'Careful machine work clearing overgrown pine branches and thick brush right beside an existing home with zero structural impact.',
      captionEs:
        'Trabajo cuidadoso con maquinaria despejando ramas de pino y maleza espesa junto a una vivienda existente sin dañar la estructura.',
    },
    {
      id: 'llch-work-08',
      url: '/assets/llch/work-08.jpg',
      titleEn: 'Debris Loading into Branded Land Lifters Truck',
      titleEs: 'Carga de Escombros en Camión de Land Lifters',
      locationEn: 'Citrus Springs, FL · Hauling',
      locationEs: 'Citrus Springs, FL · Acarreo',
      captionEn:
        'CAT compact track loader loading heavy residential clean-out debris straight into our branded Land Lifters dump truck.',
      captionEs:
        'Minicargador CAT cargando escombros y restos de limpieza residencial directamente en nuestro camión de volteo Land Lifters.',
    },
    {
      id: 'llch-work-09',
      url: '/assets/llch/work-09.jpg',
      titleEn: 'Full Residential Lot & Driveway Clean-Out',
      titleEs: 'Limpieza Integral de Propiedad y Entrada',
      locationEn: 'Citrus County, FL · Debris Removal',
      locationEs: 'Citrus County, FL · Retiro de Escombros',
      captionEn:
        'Operator perspective clearing heavy bulk debris off a residential driveway with our Land Lifters dump truck staged on the street.',
      captionEs:
        'Vista desde cabina retirando desechos pesados de una entrada residencial con nuestro camión de volteo listo para carga.',
    },
    {
      id: 'llch-work-10',
      url: '/assets/llch/work-10.jpg',
      titleEn: 'Thick Saw Palmetto & Underbrush Clearing',
      titleEs: 'Desbroce de Palmito Sierra y Maleza Densa',
      locationEn: 'Citrus Springs, FL · Forestry Clearing',
      locationEs: 'Citrus Springs, FL · Desbroce Forestal',
      captionEn:
        'Heavy-duty track loader pushing straight through dense Florida saw palmettos and scrub brush to reclaim an overgrown parcel.',
      captionEs:
        'Cargador de orugas abriendo paso entre palmitos sierra y matorral denso típico de Florida para recuperar la parcela.',
    },
    {
      id: 'llch-work-11',
      url: '/assets/llch/work-11.jpg',
      titleEn: 'Excavator Transport & Fleet Mobilization',
      titleEs: 'Transporte de Excavadora y Flota Propia',
      locationEn: 'Citrus & Marion County · Equipment Fleet',
      locationEs: 'Citrus y Marion County · Flota Propia',
      captionEn:
        'Heavy-duty pickup and gooseneck trailer delivering our full-size excavator straight to the job site — USDOT #3742066 compliant.',
      captionEs:
        'Camioneta pesada y remolque cuello de ganso movilizando nuestra excavadora directamente al terreno (USDOT #3742066).',
    },
    {
      id: 'llch-work-12',
      url: '/assets/llch/work-12.jpg',
      titleEn: 'Meet the Land Lifters Clearing & Hauling Team',
      titleEs: 'Conoce al Equipo de Land Lifters Clearing & Hauling',
      locationEn: 'Citrus Springs, FL · Local Family Crew',
      locationEs: 'Citrus Springs, FL · Equipo Local',
      captionEn:
        'Our local Citrus Springs team at a community event under the Land Lifters Clearing and Hauling LLC canopy — proud to serve Central Florida.',
      captionEs:
        'Nuestro equipo local de Citrus Springs en un evento comunitario bajo el toldo oficial de Land Lifters Clearing and Hauling LLC.',
    },
  ],
  reviews: [
    {
      id: 'rev-llch-01',
      author: 'Traveler290',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Dana and his crew are extremely professional and safe. For full site work there\'s no one better than these guys — highly recommend. The owner is an army veteran which I love supporting.',
      textEs:
        'Dana y su equipo son sumamente profesionales y seguros. Para trabajo completo de terreno no hay nadie mejor — los recomiendo mucho. El dueño es veterano del ejército, lo cual me encanta apoyar.',
    },
    {
      id: 'rev-llch-02',
      author: 'Adam Lerner',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I contracted Land Lifters to clear about an acre of Pine Trees, Oak Trees and all the under brush. The price was very reasonable. Dana and Michael were very professional and friendly, so were all of their workers. These gentlemen far exceeded my expectations. I highly recommend this business for any and all land clearing needs.',
      textEs:
        'Contraté a Land Lifters para despejar aproximadamente un acre de pinos, robles y toda la maleza. El precio fue muy razonable. Dana, Michael y todo su equipo fueron muy profesionales y amables, superaron mis expectativas.',
    },
    {
      id: 'rev-llch-03',
      author: 'David Stein',
      location: 'Google Review · Citrus County, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Dana and his crew are fantastic! They removed an enormous amount of debris and cleared some of the property. Not only are they professional, the crew was friendly and accommodating. Dana made time on a Sunday to meet me, and went the extra mile to get the job done! I highly recommend them.',
      textEs:
        '¡Dana y su equipo son fantásticos! Retiraron una enorme cantidad de escombros y despejaron parte de la propiedad. Profesionales, amables y serviciales; Dana incluso se reunió conmigo en domingo para sacar el trabajo adelante.',
    },
    {
      id: 'rev-llch-04',
      author: 'Robert DePratter III',
      location: 'Google Review · Citrus County, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Dana and his crew were very professional. I felt very comfortable knowing that they were on the job, they are very easy to work with and they do a complete job — total cleanup at the end. I would highly recommend Land Lifters.',
      textEs:
        'Dana y su equipo fueron muy profesionales. Me sentí muy tranquilo sabiendo que estaban en el trabajo; es muy fácil tratar con ellos y dejan todo completamente limpio al finalizar. Recomiendo ampliamente a Land Lifters.',
    },
    {
      id: 'rev-llch-05',
      author: 'Emily Holmes',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I can\'t recommend these guys enough. They\'ve done a bunch of work at my place — super fast, easy to deal with, and they\'re awesome communicators! We\'ll be calling them again when we need work done!',
      textEs:
        'No puedo recomendar lo suficiente a este equipo. Han hecho varios trabajos en mi propiedad: súper rápidos, fáciles de tratar y con excelente comunicación. ¡Volveremos a llamarlos!',
    },
    {
      id: 'rev-llch-06',
      author: 'Ashlee Robbins',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Land Lifters is the best choice for all your land clearing, tree service and site prep. They are knowledgeable and great at what they do. Trust the locals at Land Lifters, they will do it right.',
      textEs:
        'Land Lifters es la mejor opción para desmonte de terrenos, servicio de árboles y preparación de lotes. Tienen experiencia y hacen el trabajo bien hecho desde la primera vez.',
    },
    {
      id: 'rev-llch-07',
      author: 'Logan Robbins',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Best land clearing crew around, quick moving, and affordable. Land Lifters is the go to company for property clearing.',
      textEs:
        'El mejor equipo de desmonte de la zona, rápidos y a buen precio. Land Lifters es la empresa de referencia para limpieza de terrenos.',
    },
    {
      id: 'rev-llch-08',
      author: 'David Robbins Jr.',
      location: 'Google Review · Citrus Springs, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'The best in the business period... Very professional, southern hospitality.',
      textEs:
        'Los mejores en este rubro... Muy profesionales y con auténtica hospitalidad sureña.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas does Land Lifters Clearing and Hauling LLC serve?',
      questionEs: '¿Qué zonas atiende Land Lifters Clearing and Hauling LLC?',
      answerEn:
        'Headquartered at 8135 N Brook Way in Citrus Springs, FL (34433), we serve Citrus and Marion Counties — including Citrus Springs, Dunnellon, Inverness, Beverly Hills, Crystal River, Hernando, Lecanto, Homosassa, and Ocala.',
      answerEs:
        'Con base en 8135 N Brook Way, Citrus Springs, FL (34433), cubrimos los condados de Citrus y Marion: Citrus Springs, Dunnellon, Inverness, Beverly Hills, Crystal River, Hernando, Lecanto, Homosassa y Ocala.',
    },
    {
      id: 'faq-trees',
      questionEn: 'Can you clear dense brush and palmettos while saving mature oak or pine trees?',
      questionEs: '¿Pueden limpiar la maleza y palmitos conservando pinos o robles maduros?',
      answerEn:
        'Yes. During your free on-site walkthrough, we flag every tree you want to keep so our crew selectively removes palmettos, brush, and unwanted pines without harming your shade canopy.',
      answerEs:
        'Sí. En la visita gratuita marcamos con cinta los árboles que deseas conservar para retirar únicamente el palmito, matorral y árboles no deseados sin dañar tu sombra.',
    },
    {
      id: 'faq-driveways',
      questionEn: 'Do you install culvert pipes, asphalt millings, and limerock driveways?',
      questionEs: '¿Instalan alcantarillas pluviales y entradas de fresado asfáltico o caliza?',
      answerEn:
        'Yes. We deliver and compact asphalt millings, Florida limerock, and gravel, shape roadside drainage swales, and set driveway culvert pipes cleanly to county grade.',
      answerEs:
        'Sí. Suministramos y compactamos fresado asfáltico, caliza de Florida y grava, perfilamos cunetas pluviales y colocamos alcantarillas de acceso con pendiente correcta.',
    },
    {
      id: 'faq-hauling',
      questionEn: 'Do you haul away cleared logs and debris or leave piles on site?',
      questionEs: '¿Se llevan los troncos y desechos o los dejan amontonados en el lote?',
      answerEn:
        'We offer complete hydraulic dump-trailer haul-off of brush, logs, root balls, and concrete debris so you are never left dealing with unsightly burn piles or leftover trash.',
      answerEs:
        'Ofrecemos retiro completo en remolque hidráulico de ramas, troncos, cepellones y escombros para que no queden montones de quema ni basura en tu terreno.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How are land clearing and grading estimates priced?',
      questionEs: '¿Cómo se calculan los presupuestos de desmonte y nivelación?',
      answerEn:
        'Estimates depend on acreage, vegetation density, stump count, whether brush is hauled off-site, and any fill dirt, limerock, or culvert work needed. Use our online estimator for a ballpark, then Dana confirms an exact written price on-site.',
      answerEs:
        'Dependen de los acres, densidad vegetal, cantidad de tocones, si el material se acarrea fuera y si se requiere relleno, caliza o alcantarilla. Nuestra calculadora da un rango preliminar y Dana confirma el precio exacto por escrito en sitio.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How can I schedule a free walkthrough with Dana?',
      questionEs: '¿Cómo puedo agendar una visita gratis con Dana?',
      answerEn:
        'Call or text (352) 302-0263 to confirm scheduling, pick a convenient window directly on our booking calendar above, or chat with Ashley right on this page.',
      answerEs:
        'Llama o envía mensaje al (352) 302-0263 para confirmar disponibilidad, elige tu horario en nuestro calendario en línea o escribe a Ashley en esta misma página.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const minFee = pricing.minimumMobilizationFee || 450;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 450;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 450;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[0] * lot.acres)
      : fixed[0];
  const rawBaseMax =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[1] * lot.acres)
      : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
