import { MANDATORY_PRELAUNCH_DISCLOSURE } from "../config/legal";
import {
  SUPPORTED_LOCALES,
  type Locale,
} from "../domain/types";

/**
 * English is the complete working source. Spanish and Italian provide interface
 * architecture and fall back to English for any missing key. Substantive legal
 * copy is never inherited as "approved" merely because an interface locale exists.
 */
export type TranslationDictionary = {
  localeName: string;
  common: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    back: string;
    continue: string;
    learnMore: string;
    search: string;
    clearFilters: string;
    noResults: string;
    loading: string;
    unavailable: string;
    illustrativeDemoData: string;
    illustrativeVisual: string;
    futureCategory: string;
    plannedInactive: string;
    pendingData: string;
  };
  navigation: {
    platform: string;
    platformOverview: string;
    howItWorks: string;
    infrastructure: string;
    technology: string;
    security: string;
    verification: string;
    custody: string;
    proofOfReserves: string;
    passports: string;
    tokenization: string;
    redemption: string;
    assets: string;
    exploreAssets: string;
    allPrograms: string;
    initialPrograms: string;
    industrialMetals: string;
    copperPowder: string;
    nickelWire: string;
    futureCategories: string;
    registry: string;
    enterprise: string;
    enterpriseServices: string;
    enterpriseTokenization: string;
    licensing: string;
    assetOwners: string;
    industrialBuyers: string;
    participation: string;
    earlyParticipation: string;
    programOverview: string;
    acquisitionProcess: string;
    discountMethodology: string;
    eligibility: string;
    restrictedJurisdictions: string;
    waitlist: string;
    investorPresentation: string;
    company: string;
    about: string;
    developmentStatus: string;
    governance: string;
    news: string;
    contact: string;
    resources: string;
    resourcesHub: string;
    documentation: string;
    whitepaper: string;
    faq: string;
    riskDisclosure: string;
    antiFraud: string;
    legalDisclosures: string;
    support: string;
    portal: string;
    participantPortal: string;
    redemptionPortal: string;
  };
  forms: {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    participantType: string;
    interestArea: string;
    personType: string;
    individual: string;
    company: string;
    companyName: string;
    intendedUse: string;
    subject: string;
    message: string;
    enquiryType: string;
    consent: string;
    disclosureAcknowledgement: string;
    required: string;
    invalidEmail: string;
    selectCountry: string;
    consentRequired: string;
    acknowledgementRequired: string;
    submitWaitlist: string;
    submitEnquiry: string;
    submitting: string;
    waitlistSuccess: string;
    enquirySuccess: string;
    errorSummary: string;
    unexpectedError: string;
  };
  legal: {
    prelaunchDisclosureLabel: string;
    mandatoryDisclosure: string;
    noOfferLabel: string;
    illustrativeDataLabel: string;
    jurisdictionNoticeLabel: string;
    legalTranslationPending: string;
    englishControls: string;
    readRiskDisclosure: string;
    readPrivacyNotice: string;
    readTerms: string;
    effectiveDate: string;
    version: string;
    status: string;
  };
  statuses: {
    draft: string;
    underReview: string;
    approved: string;
    published: string;
    unpublished: string;
    archived: string;
    illustrative: string;
    pendingVerification: string;
    verificationInProgress: string;
    approvedForPublication: string;
    notPublished: string;
    suspended: string;
    completed: string;
    inProgress: string;
    planned: string;
    awaitingInformation: string;
    awaitingApproval: string;
    inactive: string;
  };
};

type Primitive = string | number | boolean | null | undefined;
export type DeepPartial<T> = {
  [Key in keyof T]?: T[Key] extends Primitive
    ? T[Key]
    : T[Key] extends readonly unknown[]
      ? T[Key]
      : DeepPartial<T[Key]>;
};

export const ENGLISH_DICTIONARY: TranslationDictionary = {
  localeName: "English",
  common: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    back: "Back",
    continue: "Continue",
    learnMore: "Learn more",
    search: "Search",
    clearFilters: "Clear filters",
    noResults: "No matching records",
    loading: "Loading",
    unavailable: "Unavailable",
    illustrativeDemoData: "ILLUSTRATIVE / DEMO DATA",
    illustrativeVisual: "Illustrative visual — not evidence",
    futureCategory: "FUTURE CATEGORY / PRE-LAUNCH",
    plannedInactive: "PLANNED / INACTIVE",
    pendingData: "Pending data",
  },
  navigation: {
    platform: "Platform",
    platformOverview: "Overview",
    howItWorks: "How ReserveChain Works",
    infrastructure: "Platform Infrastructure",
    technology: "Technology",
    security: "Security",
    verification: "Independent Verification",
    custody: "Custody & Vault Structure",
    proofOfReserves: "Proof of Reserves",
    passports: "Digital Asset Passports",
    tokenization: "Tokenization",
    redemption: "Physical Redemption",
    assets: "Assets",
    exploreAssets: "Explore Real-World Assets",
    allPrograms: "All Asset Programs",
    initialPrograms: "Initial Asset Programs",
    industrialMetals: "Industrial Metal Programs",
    copperPowder: "Ultrafine Copper Powder",
    nickelWire: "Ultrafine Nickel Wire 0.025 mm",
    futureCategories: "Future Asset Categories",
    registry: "Asset Registry",
    enterprise: "Enterprise",
    enterpriseServices: "Enterprise Services",
    enterpriseTokenization: "Enterprise Tokenization Services",
    licensing: "Technology Licensing & White-Label",
    assetOwners: "Asset Owners & Originators",
    industrialBuyers: "Industrial Buyers",
    participation: "Participation",
    earlyParticipation: "Early Participation Program",
    programOverview: "Program Overview",
    acquisitionProcess: "How Token Acquisition Will Work",
    discountMethodology: "20% Discount Methodology",
    eligibility: "Eligibility & KYC",
    restrictedJurisdictions: "Restricted Jurisdictions",
    waitlist: "Join the Waitlist",
    investorPresentation: "Investor Presentation",
    company: "Company",
    about: "About ReserveChain",
    developmentStatus: "Corporate Development Status",
    governance: "Governance",
    news: "News & Announcements",
    contact: "Contact",
    resources: "Resources",
    resourcesHub: "Resources",
    documentation: "Documentation",
    whitepaper: "Whitepaper",
    faq: "FAQ",
    riskDisclosure: "Risk Disclosure",
    antiFraud: "Anti-Fraud Notice",
    legalDisclosures: "Legal & Disclosures",
    support: "Support",
    portal: "Portal",
    participantPortal: "Participant Portal",
    redemptionPortal: "Redemption Portal",
  },
  forms: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    country: "Country",
    participantType: "Participant type",
    interestArea: "Interest area",
    personType: "Individual or company",
    individual: "Individual",
    company: "Company",
    companyName: "Company name",
    intendedUse: "Intended use",
    subject: "Subject",
    message: "Message",
    enquiryType: "Enquiry type",
    consent: "I consent to the processing of my information for this request.",
    disclosureAcknowledgement: "I have read and acknowledge the prelaunch disclosure.",
    required: "This field is required.",
    invalidEmail: "Enter a valid email address.",
    selectCountry: "Select a country.",
    consentRequired: "Consent is required before submission.",
    acknowledgementRequired: "You must acknowledge the prelaunch disclosure.",
    submitWaitlist: "Register interest",
    submitEnquiry: "Submit enquiry",
    submitting: "Submitting…",
    waitlistSuccess: "Your registration of interest has been received.",
    enquirySuccess: "Your enquiry has been received.",
    errorSummary: "Please correct the highlighted fields.",
    unexpectedError: "The request could not be completed. Please try again.",
  },
  legal: {
    prelaunchDisclosureLabel: "Mandatory prelaunch disclosure",
    mandatoryDisclosure: MANDATORY_PRELAUNCH_DISCLOSURE,
    noOfferLabel: "No tokens are being offered or sold",
    illustrativeDataLabel: "Illustrative / demo data — not evidence",
    jurisdictionNoticeLabel: "Jurisdiction and eligibility notice",
    legalTranslationPending: "Legal translation pending review. English remains controlling.",
    englishControls: "English legal text controls until an approved translation is published.",
    readRiskDisclosure: "Read the Risk Disclosure",
    readPrivacyNotice: "Read the Privacy Notice",
    readTerms: "Read the Terms of Use",
    effectiveDate: "Effective date",
    version: "Version",
    status: "Publication status",
  },
  statuses: {
    draft: "Draft",
    underReview: "Under Review",
    approved: "Approved",
    published: "Published",
    unpublished: "Unpublished",
    archived: "Archived",
    illustrative: "Illustrative",
    pendingVerification: "Pending Verification",
    verificationInProgress: "Verification in Progress",
    approvedForPublication: "Approved for Publication",
    notPublished: "Not Published",
    suspended: "Suspended",
    completed: "Completed",
    inProgress: "In Progress",
    planned: "Planned",
    awaitingInformation: "Awaiting Information",
    awaitingApproval: "Awaiting Approval",
    inactive: "Inactive",
  },
};

export const SPANISH_OVERRIDES = {
  localeName: "Español",
  common: {
    skipToContent: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    back: "Volver",
    continue: "Continuar",
    learnMore: "Más información",
    search: "Buscar",
    clearFilters: "Borrar filtros",
    noResults: "No hay registros coincidentes",
    loading: "Cargando",
    unavailable: "No disponible",
    illustrativeDemoData: "DATOS ILUSTRATIVOS / DEMO",
    illustrativeVisual: "Imagen ilustrativa — no constituye evidencia",
    futureCategory: "CATEGORÍA FUTURA / PRELANZAMIENTO",
    plannedInactive: "PLANIFICADO / INACTIVO",
    pendingData: "Datos pendientes",
  },
  navigation: {
    platform: "Plataforma",
    platformOverview: "Resumen",
    howItWorks: "Cómo funciona ReserveChain",
    infrastructure: "Infraestructura de la plataforma",
    technology: "Tecnología",
    security: "Seguridad",
    verification: "Verificación independiente",
    custody: "Estructura de custodia y bóveda",
    proofOfReserves: "Prueba de reservas",
    passports: "Pasaportes digitales de activos",
    tokenization: "Tokenización",
    redemption: "Redención física",
    assets: "Activos",
    exploreAssets: "Explorar activos del mundo real",
    allPrograms: "Todos los programas de activos",
    initialPrograms: "Programas iniciales",
    industrialMetals: "Programas de metales industriales",
    copperPowder: "Polvo de cobre ultrafino",
    nickelWire: "Alambre de níquel ultrafino de 0,025 mm",
    futureCategories: "Categorías futuras",
    registry: "Registro de activos",
    enterprise: "Empresas",
    enterpriseServices: "Servicios empresariales",
    enterpriseTokenization: "Servicios empresariales de tokenización",
    licensing: "Licencias tecnológicas y marca blanca",
    assetOwners: "Propietarios y originadores de activos",
    industrialBuyers: "Compradores industriales",
    participation: "Participación",
    earlyParticipation: "Programa de participación temprana",
    programOverview: "Resumen del programa",
    acquisitionProcess: "Cómo podría funcionar una futura adquisición",
    discountMethodology: "Metodología propuesta del 20 %",
    eligibility: "Elegibilidad y KYC",
    restrictedJurisdictions: "Jurisdicciones restringidas",
    waitlist: "Unirse a la lista de interés",
    investorPresentation: "Presentación para inversores",
    company: "Empresa",
    about: "Acerca de ReserveChain",
    developmentStatus: "Estado de desarrollo corporativo",
    governance: "Gobernanza",
    news: "Noticias y anuncios",
    contact: "Contacto",
    resources: "Recursos",
    resourcesHub: "Recursos",
    documentation: "Documentación",
    whitepaper: "Documento técnico",
    faq: "Preguntas frecuentes",
    riskDisclosure: "Divulgación de riesgos",
    antiFraud: "Aviso antifraude",
    legalDisclosures: "Avisos legales",
    support: "Soporte",
    portal: "Portal",
    participantPortal: "Portal del participante",
    redemptionPortal: "Portal de redención",
  },
  forms: {
    firstName: "Nombre",
    lastName: "Apellidos",
    email: "Correo electrónico",
    country: "País",
    participantType: "Tipo de participante",
    interestArea: "Área de interés",
    personType: "Persona o empresa",
    individual: "Persona",
    company: "Empresa",
    companyName: "Nombre de la empresa",
    intendedUse: "Uso previsto",
    subject: "Asunto",
    message: "Mensaje",
    enquiryType: "Tipo de consulta",
    consent: "Consiento el tratamiento de mis datos para esta solicitud.",
    disclosureAcknowledgement: "He leído y reconozco la divulgación de prelanzamiento en inglés.",
    required: "Este campo es obligatorio.",
    invalidEmail: "Introduce una dirección de correo válida.",
    selectCountry: "Selecciona un país.",
    consentRequired: "Se requiere el consentimiento antes del envío.",
    acknowledgementRequired: "Debes reconocer la divulgación de prelanzamiento.",
    submitWaitlist: "Registrar interés",
    submitEnquiry: "Enviar consulta",
    submitting: "Enviando…",
    waitlistSuccess: "Se ha recibido su registro de interés.",
    enquirySuccess: "Se ha recibido su consulta.",
    errorSummary: "Corrige los campos indicados.",
    unexpectedError: "No se pudo completar la solicitud. Inténtalo de nuevo.",
  },
  legal: {
    prelaunchDisclosureLabel: "Divulgación obligatoria de prelanzamiento",
    noOfferLabel: "No se ofrecen ni venden tokens",
    illustrativeDataLabel: "Datos ilustrativos / demo — no constituyen evidencia",
    jurisdictionNoticeLabel: "Aviso de jurisdicción y elegibilidad",
    legalTranslationPending: "Traducción legal pendiente de revisión. El inglés sigue siendo vinculante.",
    englishControls: "El texto legal en inglés prevalece hasta que se publique una traducción aprobada.",
    readRiskDisclosure: "Leer la divulgación de riesgos",
    readPrivacyNotice: "Leer el aviso de privacidad",
    readTerms: "Leer los términos de uso",
    effectiveDate: "Fecha de entrada en vigor",
    version: "Versión",
    status: "Estado de publicación",
  },
  statuses: {
    draft: "Borrador",
    underReview: "En revisión",
    approved: "Aprobado",
    published: "Publicado",
    unpublished: "No publicado",
    archived: "Archivado",
    illustrative: "Ilustrativo",
    pendingVerification: "Verificación pendiente",
    verificationInProgress: "Verificación en curso",
    approvedForPublication: "Aprobado para publicación",
    notPublished: "No publicado",
    suspended: "Suspendido",
    completed: "Completado",
    inProgress: "En curso",
    planned: "Planificado",
    awaitingInformation: "A la espera de información",
    awaitingApproval: "A la espera de aprobación",
    inactive: "Inactivo",
  },
} as const satisfies DeepPartial<TranslationDictionary>;

export const ITALIAN_OVERRIDES = {
  localeName: "Italiano",
  common: {
    skipToContent: "Vai al contenuto",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    back: "Indietro",
    continue: "Continua",
    learnMore: "Scopri di più",
    search: "Cerca",
    clearFilters: "Cancella filtri",
    noResults: "Nessun record corrispondente",
    loading: "Caricamento",
    unavailable: "Non disponibile",
    illustrativeDemoData: "DATI ILLUSTRATIVI / DEMO",
    illustrativeVisual: "Immagine illustrativa — non costituisce prova",
    futureCategory: "CATEGORIA FUTURA / PRE-LANCIO",
    plannedInactive: "PIANIFICATO / INATTIVO",
    pendingData: "Dati in attesa",
  },
  navigation: {
    platform: "Piattaforma",
    platformOverview: "Panoramica",
    howItWorks: "Come funziona ReserveChain",
    infrastructure: "Infrastruttura della piattaforma",
    technology: "Tecnologia",
    security: "Sicurezza",
    verification: "Verifica indipendente",
    custody: "Struttura di custodia e caveau",
    proofOfReserves: "Prova delle riserve",
    passports: "Passaporti digitali degli asset",
    tokenization: "Tokenizzazione",
    redemption: "Riscatto fisico",
    assets: "Asset",
    exploreAssets: "Esplora gli asset del mondo reale",
    allPrograms: "Tutti i programmi di asset",
    initialPrograms: "Programmi iniziali",
    industrialMetals: "Programmi di metalli industriali",
    copperPowder: "Polvere di rame ultrafine",
    nickelWire: "Filo di nichel ultrafine da 0,025 mm",
    futureCategories: "Categorie future",
    registry: "Registro degli asset",
    enterprise: "Imprese",
    enterpriseServices: "Servizi per le imprese",
    enterpriseTokenization: "Servizi di tokenizzazione per le imprese",
    licensing: "Licenze tecnologiche e white-label",
    assetOwners: "Proprietari e originator di asset",
    industrialBuyers: "Acquirenti industriali",
    participation: "Partecipazione",
    earlyParticipation: "Programma di partecipazione anticipata",
    programOverview: "Panoramica del programma",
    acquisitionProcess: "Come potrebbe funzionare una futura acquisizione",
    discountMethodology: "Metodologia proposta del 20%",
    eligibility: "Idoneità e KYC",
    restrictedJurisdictions: "Giurisdizioni soggette a restrizioni",
    waitlist: "Iscriviti alla lista di interesse",
    investorPresentation: "Presentazione per investitori",
    company: "Società",
    about: "Informazioni su ReserveChain",
    developmentStatus: "Stato dello sviluppo societario",
    governance: "Governance",
    news: "Notizie e annunci",
    contact: "Contatti",
    resources: "Risorse",
    resourcesHub: "Risorse",
    documentation: "Documentazione",
    whitepaper: "Whitepaper",
    faq: "Domande frequenti",
    riskDisclosure: "Informativa sui rischi",
    antiFraud: "Avviso antifrode",
    legalDisclosures: "Note legali",
    support: "Assistenza",
    portal: "Portale",
    participantPortal: "Portale del partecipante",
    redemptionPortal: "Portale di riscatto",
  },
  forms: {
    firstName: "Nome",
    lastName: "Cognome",
    email: "Email",
    country: "Paese",
    participantType: "Tipo di partecipante",
    interestArea: "Area di interesse",
    personType: "Persona o società",
    individual: "Persona",
    company: "Società",
    companyName: "Nome della società",
    intendedUse: "Uso previsto",
    subject: "Oggetto",
    message: "Messaggio",
    enquiryType: "Tipo di richiesta",
    consent: "Acconsento al trattamento dei miei dati per questa richiesta.",
    disclosureAcknowledgement: "Ho letto e riconosco l’informativa pre-lancio in inglese.",
    required: "Questo campo è obbligatorio.",
    invalidEmail: "Inserisci un indirizzo email valido.",
    selectCountry: "Seleziona un paese.",
    consentRequired: "Il consenso è necessario prima dell’invio.",
    acknowledgementRequired: "È necessario riconoscere l’informativa pre-lancio.",
    submitWaitlist: "Registra interesse",
    submitEnquiry: "Invia richiesta",
    submitting: "Invio…",
    waitlistSuccess: "La registrazione di interesse è stata ricevuta.",
    enquirySuccess: "La richiesta è stata ricevuta.",
    errorSummary: "Correggi i campi evidenziati.",
    unexpectedError: "Impossibile completare la richiesta. Riprova.",
  },
  legal: {
    prelaunchDisclosureLabel: "Informativa obbligatoria di pre-lancio",
    noOfferLabel: "Nessun token viene offerto o venduto",
    illustrativeDataLabel: "Dati illustrativi / demo — non costituiscono prova",
    jurisdictionNoticeLabel: "Avviso su giurisdizione e idoneità",
    legalTranslationPending: "Traduzione legale in attesa di revisione. Il testo inglese resta prevalente.",
    englishControls: "Il testo legale inglese prevale finché non viene pubblicata una traduzione approvata.",
    readRiskDisclosure: "Leggi l’informativa sui rischi",
    readPrivacyNotice: "Leggi l’informativa sulla privacy",
    readTerms: "Leggi i termini di utilizzo",
    effectiveDate: "Data di entrata in vigore",
    version: "Versione",
    status: "Stato di pubblicazione",
  },
  statuses: {
    draft: "Bozza",
    underReview: "In revisione",
    approved: "Approvato",
    published: "Pubblicato",
    unpublished: "Non pubblicato",
    archived: "Archiviato",
    illustrative: "Illustrativo",
    pendingVerification: "Verifica in attesa",
    verificationInProgress: "Verifica in corso",
    approvedForPublication: "Approvato per la pubblicazione",
    notPublished: "Non pubblicato",
    suspended: "Sospeso",
    completed: "Completato",
    inProgress: "In corso",
    planned: "Pianificato",
    awaitingInformation: "In attesa di informazioni",
    awaitingApproval: "In attesa di approvazione",
    inactive: "Inattivo",
  },
} as const satisfies DeepPartial<TranslationDictionary>;

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const mergeDictionary = <T extends Record<string, unknown>>(
  base: T,
  override: DeepPartial<T>,
): T => {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) continue;
    const baseValue = result[key];
    result[key] =
      isPlainObject(baseValue) && isPlainObject(value)
        ? mergeDictionary(baseValue, value as DeepPartial<typeof baseValue>)
        : value;
  }
  return result as T;
};

export const TRANSLATION_OVERRIDES: Readonly<
  Record<Exclude<Locale, "en">, DeepPartial<TranslationDictionary>>
> = {
  es: SPANISH_OVERRIDES,
  it: ITALIAN_OVERRIDES,
};

export const DICTIONARIES: Readonly<Record<Locale, TranslationDictionary>> = {
  en: ENGLISH_DICTIONARY,
  es: mergeDictionary(ENGLISH_DICTIONARY, SPANISH_OVERRIDES),
  it: mergeDictionary(ENGLISH_DICTIONARY, ITALIAN_OVERRIDES),
};

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (SUPPORTED_LOCALES as readonly string[]).includes(value);

export const resolveLocale = (value?: string | null): Locale =>
  value && isLocale(value.toLowerCase()) ? (value.toLowerCase() as Locale) : DEFAULT_LOCALE;

export const getDictionary = (locale?: string | null): TranslationDictionary =>
  DICTIONARIES[resolveLocale(locale)];

export const LEGAL_TRANSLATION_PUBLICATION = {
  en: {
    status: "approved-source",
    publishable: true,
    fallbackLocale: null,
  },
  es: {
    status: "requires-legal-review",
    publishable: false,
    fallbackLocale: "en",
  },
  it: {
    status: "requires-legal-review",
    publishable: false,
    fallbackLocale: "en",
  },
} as const satisfies Readonly<
  Record<
    Locale,
    {
      status: "approved-source" | "requires-legal-review";
      publishable: boolean;
      fallbackLocale: "en" | null;
    }
  >
>;

export type LegalCopyResolution = Readonly<{
  requestedLocale: Locale;
  renderedLocale: Locale;
  text: string;
  translationReviewed: boolean;
  notice: string | null;
}>;

/**
 * Resolve substantive legal text safely. Spanish and Italian UI labels may be
 * translated, but legal body copy renders the approved English source unless an
 * approved locale-specific record is passed explicitly by the CMS.
 */
export const resolveLegalCopy = (
  requestedLocale: Locale,
  englishSource: string,
  approvedTranslation?: Readonly<{ locale: Exclude<Locale, "en">; text: string; approved: true }>,
): LegalCopyResolution => {
  if (requestedLocale === "en") {
    return {
      requestedLocale,
      renderedLocale: "en",
      text: englishSource,
      translationReviewed: true,
      notice: null,
    };
  }

  if (approvedTranslation?.locale === requestedLocale && approvedTranslation.approved) {
    return {
      requestedLocale,
      renderedLocale: requestedLocale,
      text: approvedTranslation.text,
      translationReviewed: true,
      notice: null,
    };
  }

  return {
    requestedLocale,
    renderedLocale: "en",
    text: englishSource,
    translationReviewed: false,
    notice: DICTIONARIES[requestedLocale].legal.legalTranslationPending,
  };
};

export const resolveMandatoryDisclosure = (
  requestedLocale: Locale,
  approvedTranslation?: Readonly<{ locale: Exclude<Locale, "en">; text: string; approved: true }>,
): LegalCopyResolution =>
  resolveLegalCopy(requestedLocale, MANDATORY_PRELAUNCH_DISCLOSURE, approvedTranslation);

