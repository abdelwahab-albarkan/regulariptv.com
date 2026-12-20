# Trust, E-E-A-T & Transparency Audit — Germany Market

**Project:** Independent German Internet-TV / IPTV Information Portal (`de-tv-portal`)  
**Audit Date:** 2026-12-20  
**Architecture:** Exact 26 active web pages (`23` intended indexable + `3` `noindex` legal templates)  
**Indexing Status:** Disabled via dual-gate (`isSiteIndexingEnabled() === false`); not deployed.

---

## 1. Summary of Trust & Transparency Improvements Implemented

| Trust Dimension | Weakness Found Before Audit | Implemented Solution | Source File(s) | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Editorial Standards & Source Verification** | No documented editorial sourcing policy or primary-source citations anywhere on the site. | Built central verified authority registry (`8` official German/manufacturer primary sources with verification date `2026-12-20`) and mounted reusable `AuthoritativeSources` citation boxes across `/vergleich`, `/preise`, `/geraete`, `/faq`, `/ueber-uns`, all `4` hubs, all `6` ratgeber articles, and all `3` guides. | `src/data/authority-sources.ts`, `src/components/sections/AuthoritativeSources.tsx` | **Implemented & Verified** |
| **Fact vs. Estimate vs. Pending Data Separation** | Calculators and comparison tables lacked explicit assumption & scope labels. | Added explicit **"Modellannahmen"** disclosure in `BandwidthCalculator`, explicit **non-guarantee disclaimer** in `DeviceCompatibilityExplorer`, **local vs. ISP diagnostic boundary** in `TroubleshootingAssistant`, **3-tier status pills** in `MethodologyRubric`, and a dedicated section on `/ueber-uns` and `/preise`. | `BandwidthCalculator.tsx`, `DeviceCompatibilityExplorer.tsx`, `TroubleshootingAssistant.tsx`, `MethodologyRubric.tsx`, `src/app/ueber-uns/page.tsx`, `src/app/preise/page.tsx` | **Implemented & Verified** |
| **Commercial Disclosure & Ranking Independence** | No explicit commercial/affiliate disclosure or update policy on `/ueber-uns` or `/preise`. | Added **Aktualisierungsrichtlinie** and **Finanzierungs- & Unabhängigkeitshinweis** on `/ueber-uns`, **Transparenzhinweis zu Euro-Preisen** on `/preise`, and cleaned Footer disclosure copy. | `src/app/ueber-uns/page.tsx`, `src/app/preise/page.tsx`, `src/components/layout/Footer.tsx` | **Implemented & Verified** |
| **Removal of Staging / Developer Jargon** | Raw `"Phase 1"`, `"Phase 2"`, `"NEXT_PUBLIC_CONTACT_EMAIL"`, `"NEXT_PUBLIC_WHATSAPP_NUMBER"`, and `"Umgebungsvariablen"` appeared in public copy. | Removed all internal dev/env strings from `/kontakt`, `/rechtliches`, `/faq`, `ProviderComparisonTable`, and `Footer` while keeping placeholders 100% honest. | `src/app/kontakt/page.tsx`, `src/app/rechtliches/page.tsx`, `src/data/faq.ts`, `ProviderComparisonTable.tsx`, `Footer.tsx` | **Implemented & Verified** |
| **Structured Data Identity Integrity** | `buildArticleSchema()` previously emitted placeholder `[MARKENNAME]` as `publisher.name` even before launch identity was configured. | Gated `publisher` in `buildArticleSchema()` behind `isLaunchIdentityConfigured()`, matching `layout.tsx`'s gating of `Organization` JSON-LD. | `src/lib/seo/json-ld.tsx` | **Implemented & Verified** |
| **Legal Template Protection** | Templates existed, but needed clear public explanation of pre-launch status. | Verified `/impressum`, `/datenschutz`, and `/agb` all remain `indexable: false` (`noindex`), zero fabricated company/address/VAT data exist, and `/rechtliches` clearly explains the pre-launch legal verification gate. | `src/app/rechtliches/page.tsx`, `src/app/impressum/page.tsx`, `src/app/datenschutz/page.tsx`, `src/app/agb/page.tsx` | **Verified** |

---

## 2. Zero-Fabrication Verification Checklist

Verified directly against the codebase:
- **Company identity / German address / HRB / VAT ID:** Not fabricated (`[UNTERNEHMENSNAME]`, `[STRASSE UND HAUSNUMMER]`, `[UST-IDNR. GEMÄSS § 27A USTG]` preserved).
- **Provider partnerships / licenses / certifications:** Zero invented claims.
- **Author qualifications / first-hand lab tests:** Zero fabricated author bios or unperformed hardware lab tests claimed.
- **Customer testimonials / star ratings:** `TestimonialsSection` remains honestly empty until real verified reviews exist.
- **Commercial EUR prices / channel counts:** Zero invented prices or outdated scraped promo prices hardcoded into pricing or comparison tables.

---

## 3. Mandatory Owner Inputs Still Required Before Enabling Indexing (`P0`)

Even with strong technical and editorial transparency, the site **must remain `noindex` and undeployed** until the owner supplies:
1. Final independent **Brand Name** (`NEXT_PUBLIC_BRAND_NAME`) and production **Domain** (`NEXT_PUBLIC_SITE_URL`).
2. Real German **Impressum** details pursuant to `§ 5 DDG` and `§ 18 Abs. 2 MStV` (operator name, legal form, physical address, real email/phone, commercial register & VAT ID if applicable).
3. Legally reviewed **Datenschutzerklärung (DSGVO)** naming the actual hosting provider, log retention period, and contact-form processing basis.
4. Named **editorial owner / reviewer** details (for real E-E-A-T accountability on `/ueber-uns` and articles).
5. **Verified German provider tariff dataset** (timestamped official EUR prices, renewal prices, sender counts, and contract terms) if commercial provider comparisons are to compete head-to-head with `dslweb.de` and `iptv-anbieter.info`.
