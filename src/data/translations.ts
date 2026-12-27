export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Lot Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Robert Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(352) 555-0199',
      locationLabel: 'Property Address or Parcel Town',
      locationPlaceholder: 'e.g. Citrus Springs, Dunnellon or Ocala',
      acreageLabel: 'Lot Size / Project Scope',
      acreageOptions: [
        'Under 1/4 Acre (Brush / Pad Prep)',
        '1/4 – 1/2 Acre Residential Homesite',
        '1/2 – 1 Acre Wooded Parcel',
        '1 – 2 Acres Mini-Farm / Driveway',
        '5+ Acres Tract / Custom Project',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        'Thank you! Dana and the Land Lifters Clearing and Hauling LLC crew will review your lot details and follow up promptly — or call (352) 302-0263.',
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Parcel or Lot Size',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any property size from 0.10 to 50 acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Brush & Tree Density',
      step3Title: '3. Optional Grading, Driveways & Hauling',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Clearing & Site Prep',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A quick on-site evaluation is required to inspect tree canopy, stump density, drainage slopes, and haul distances. You can book your free walkthrough directly with Ashley, our virtual assistant, or using the calendar right below.',
      estimateNoteAssistantCta: 'Book with Ashley (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Gary Thompson',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(352) 555-0142',
      addressLabel: 'Property Address / Town',
      addressPlaceholder: 'Citrus Springs / Dunnellon / Marion County, FL',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Permit prep (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'Land Lifters Clearing and Hauling LLC will review your parcel details and follow up to coordinate your free on-site walkthrough.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project highlight',
      fallbackLabel: 'Land Lifters Clearing and Hauling LLC',
      closeLightbox: 'Close project viewer',
      prevPhoto: 'Previous project',
      nextPhoto: 'Next project',
    },
    reviews: {
      googleBadge: 'Google Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Kenneth Davis',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(352) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Parcel ID',
      propertyAddressPlaceholder: 'Citrus Springs / Dunnellon / Inverness, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Size',
      acreagePlaceholder: 'e.g. 1/2 Acre Wooded Lot',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Selective Land Clearing',
          line: '• Selective brush, saw palmetto & tree clearing while protecting flagged mature shade oaks and pines.',
        },
        {
          label: 'Building Pad Grading',
          line: '• Root raking, rough & finish grading and compaction for house, barn, or shed building pad.',
        },
        {
          label: 'Millings / Limerock Drive',
          line: '• Delivery, spread, crown & compaction of asphalt millings or Florida limerock driveway base.',
        },
        {
          label: 'Culvert & Swale Apron',
          line: '• County-spec culvert pipe placement, ditch swale shaping & reinforced driveway entrance.',
        },
        {
          label: 'Dump-Trailer Haul-Off',
          line: '• Complete hydraulic dump-trailer haul-off of cleared brush, logs, pulled stumps & rubble.',
        },
      ],
      scopePlaceholder:
        'Describe selective tree clearing, stump removal, building pad grading, culvert pipe, millings driveway, or haul-off...',
      scopeFallback:
        'Land clearing, brush & stump extraction, finish lot grading, driveway prep, and haul-off per on-site walkthrough.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Citrus & Marion County land clearing, grading & hauling terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Clearing & Hauling Terms',
      standardTerms: [
        {
          title: 'Private Utilities & Survey Markers:',
          body: 'Property owner will flag property corners, septic drainfields, well heads, irrigation heads, and private underground lines prior to mobilization. Public 811 locate requested as needed.',
        },
        {
          title: 'Selective Canopy & Scope Boundaries:',
          body: 'Work includes brush clearing, tree/stump extraction, grading, culvert placement, or material hauling strictly as listed above. Extra fill loads or additional acres are approved prior to work.',
        },
        {
          title: 'Permits & Haul Access:',
          body: 'Client confirms ownership or written authorization for parcel entry, county right-of-way culvert permitting if required, and clear 12-foot equipment access.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Heavy rain scheduling adjusts to avoid soil rutting and protect finish grade. Balance is due upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'Land Lifters Clearing and Hauling LLC · Citrus Springs, FL 34433 · FL #L16000172398 · USDOT #3742066 · (352) 302-0263',
      authorizedContractorLabel: 'Owner / Lead Operator',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Roberto Díaz',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(352) 555-0199',
      locationLabel: 'Dirección o Zona del Terreno',
      locationPlaceholder: 'Ej. Citrus Springs, Dunnellon u Ocala',
      acreageLabel: 'Tamaño del Lote / Alcance',
      acreageOptions: [
        'Menos de 1/4 Acre (Maleza / Base)',
        '1/4 – 1/2 Acre Lote Residencial',
        '1/2 – 1 Acre Terreno Arbolado',
        '1 – 2 Acres Finca Pequeña / Entrada',
        '5+ Acres Parcela / Proyecto Especial',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación del terreno.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Dana y el equipo de Land Lifters Clearing and Hauling LLC revisarán tu terreno y te contactarán pronto — o llama al (352) 302-0263.',
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Superficie en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 50 acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Arbolado y Maleza',
      step3Title: '3. Nivelación, Accesos y Acarreo Opcional',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Desmonte y Preparación',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una evaluación gratuita en sitio para revisar arboleda, tocones, drenaje y acarreo, la cual puedes agendar ahora con Ashley, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Ashley (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Carlos Méndez',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(352) 555-0142',
      addressLabel: 'Dirección o Localidad',
      addressPlaceholder: 'Citrus Springs / Dunnellon / Marion County, FL',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Permisos de obra (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección del terreno.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'Land Lifters Clearing and Hauling LLC revisará los datos de tu lote y te contactará para coordinar la visita gratuita en sitio.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar ficha del proyecto',
      fallbackLabel: 'Land Lifters Clearing and Hauling LLC',
      closeLightbox: 'Cerrar visor de proyecto',
      prevPhoto: 'Proyecto anterior',
      nextPhoto: 'Proyecto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Google',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Tomás Morales',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(352) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Lote o Parcela',
      propertyAddressPlaceholder: 'Citrus Springs / Dunnellon / Inverness, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Superficie / Alcance',
      acreagePlaceholder: 'Ej. 1/2 Acre Arbolado',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Desmonte Selectivo',
          line: '• Desbroce selectivo de maleza, palmito y arbolado conservando robles y pinos marcados.',
        },
        {
          label: 'Plataforma y Nivelación',
          line: '• Rastrillado de raíces, nivelación fina y compactación de base para vivienda o bodega.',
        },
        {
          label: 'Entrada Fresado / Caliza',
          line: '• Suministro, tendido, bombeo y compactación de acceso con fresado asfáltico o roca caliza.',
        },
        {
          label: 'Alcantarilla y Cuneta',
          line: '• Colocación de tubo alcantarilla reglamentario, conformado de cuneta y acceso reforzado.',
        },
        {
          label: 'Acarreo Hidráulico',
          line: '• Carga y retiro en remolque de volteo de troncos, ramas, tocones y escombros.',
        },
      ],
      scopePlaceholder:
        'Describe desmonte selectivo, retiro de tocones, nivelación de plataforma, alcantarilla, entrada o acarreo...',
      scopeFallback:
        'Desmonte selectivo, extracción de maleza y tocones, nivelación de lote, acceso y acarreo según visita en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de desmonte, nivelación y acarreo en Citrus y Marion County.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios Privados y Linderos:',
          body: 'El propietario señalará mojones de lindero, fosas sépticas, pozos de agua, líneas de riego y tuberías privadas antes de iniciar. Se solicita marcación pública 811 cuando corresponda.',
        },
        {
          title: 'Árboles Conservados y Alcance:',
          body: 'El trabajo cubre desmonte, retiro de tocones, nivelación, alcantarilla o acarreo estrictamente según lo listado arriba. Cargas extra de relleno o área adicional se aprueban previamente.',
        },
        {
          title: 'Permisos y Acceso de Equipo:',
          body: 'El cliente confirma titularidad o permiso de paso al terreno, permisos municipales de acceso si aplican y entrada libre de al menos 12 pies para maquinaria.',
        },
        {
          title: 'Clima y Forma de Pago:',
          body: 'Ante lluvias fuertes se reprograma para evitar rodadas profundas y proteger la rasante final. El saldo se liquida al revisar y terminar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'Land Lifters Clearing and Hauling LLC · Citrus Springs, FL 34433 · FL #L16000172398 · USDOT #3742066 · (352) 302-0263',
      authorizedContractorLabel: 'Propietario / Operador Principal',
    },
  },
};
