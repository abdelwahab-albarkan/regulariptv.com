import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig, isLaunchIdentityConfigured } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import {
  JsonLd,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/json-ld";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Legales Internet-TV in Deutschland`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.tagline,
  applicationName: siteConfig.brandName,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasRealCompanyIdentity = isLaunchIdentityConfigured();

  return (
    <html lang="de" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--fg-primary)] antialiased">
        {/* Organization JSON-LD rendered ONLY when real verified company details are configured */}
        {hasRealCompanyIdentity && <JsonLd data={buildOrganizationSchema()} />}
        <JsonLd data={buildWebSiteSchema()} />
        <Header />
        <main id="hauptinhalt" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
