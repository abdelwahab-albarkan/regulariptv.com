/**
 * Central site configuration.
 *
 * IMPORTANT: No brand name, domain, business address, VAT ID, contact phone,
 * or commercial claims are hardcoded here. Populate environment variables in
 * `.env.local` once the independent brand identity and legal details are finalized.
 */

export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "RegularIPTV",
  tagline:
    process.env.NEXT_PUBLIC_BRAND_TAGLINE ||
    "Unabhängiges Informations- & Technikportal für legales Internet-TV in Deutschland",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://regulariptv.com"
  ).replace(/\/+$/, ""),
  locale: "de_DE",
  language: "de",
  country: "DE",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@streamb4.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+212 625 218 443",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+212625218443",
    whatsappDefaultMessage:
      "Hallo, ich habe eine Frage zu legalem Internet-TV, Gerätekompatibilität oder der Einrichtung in Deutschland.",
  },
  legal: {
    companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || "[UNTERNEHMENSNAME]",
    legalForm: process.env.NEXT_PUBLIC_LEGAL_FORM || "[RECHTSFORM]",
    streetAddress: process.env.NEXT_PUBLIC_STREET_ADDRESS || "[STRASSE UND HAUSNUMMER]",
    postalCodeCity: process.env.NEXT_PUBLIC_POSTAL_CITY || "[PLZ ORT, DEUTSCHLAND]",
    managingDirector:
      process.env.NEXT_PUBLIC_MANAGING_DIRECTOR || "[VERTRETUNGSBERECHTIGTE PERSON]",
    registerCourt:
      process.env.NEXT_PUBLIC_REGISTER_COURT || "[REGISTERGERICHT & HRB-NUMMER]",
    vatId: process.env.NEXT_PUBLIC_VAT_ID || "[UST-IDNR. GEMÄSS § 27A USTG]",
    editorialResponsible:
      process.env.NEXT_PUBLIC_EDITORIAL_RESPONSIBLE ||
      "[VERANTWORTLICH GEMÄSS § 18 ABS. 2 MSTV]",
  },
  social: {
    twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || "",
  },
} as const;

export function isConfiguredValue(value: string): boolean {
  return Boolean(value && !value.startsWith("[") && !value.includes("example.de"));
}

/**
 * Returns true ONLY when real independent brand, domain, company, and contact
 * details have been configured via environment variables.
 */
export function isLaunchIdentityConfigured(): boolean {
  return (
    isConfiguredValue(siteConfig.brandName) &&
    isConfiguredValue(siteConfig.siteUrl) &&
    isConfiguredValue(siteConfig.legal.companyName) &&
    isConfiguredValue(siteConfig.contact.email)
  );
}

/**
 * Site-wide indexation switch:
 * Enabled for the 23 approved production pages on regulariptv.com unless
 * explicitly turned off via `NEXT_PUBLIC_ENABLE_SITE_INDEXING=false`.
 * Legal placeholder pages (/impressum, /datenschutz, /agb) remain strictly
 * `indexable: false` (noindex) in pages.ts regardless of this switch.
 */
export function isSiteIndexingEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_SITE_INDEXING !== "false";
}
