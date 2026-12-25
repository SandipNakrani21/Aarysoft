import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AmbientPause } from "@/components/layout/AmbientPause";
import { DesktopEffects } from "@/components/layout/DesktopEffects";
import { MotionController } from "@/components/layout/MotionController";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site-config";
import { brandGradient } from "@/lib/brand-gradient";
import { consentScript } from "@/lib/visit";

/* Single family across the whole site, matching the Aarsoft brand site. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company",
    "custom software development",
    "web application development",
    "mobile app development",
    "AI solutions",
    "cloud and DevOps",
    "ERP and CRM development",
    "API integration",
    "IT consulting",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0C15" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable}`}
      style={{
        "--color-lavender": brandGradient.lavender,
        "--color-gold": brandGradient.gold,
        "--gradient-primary": brandGradient.background,
      } as React.CSSProperties}
      suppressHydrationWarning
    >
      <head>
        <script src="/agent-tools.js" defer />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <script dangerouslySetInnerHTML={{ __html: consentScript }} />}
      </head>
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />

        <SmoothScroll />
        <AmbientPause />
        <DesktopEffects />
        <MotionController />
        <Navbar />
        <noscript><nav aria-label="Navigation without JavaScript" className="relative z-50 flex flex-wrap gap-4 bg-white px-6 py-4 text-ink-900">{["services", "solutions", "industries", "about", "work", "insights", "careers", "contact"].map(path => <a key={path} href={`/${path}`} className="capitalize underline">{path}</a>)}</nav></noscript>

        <main id="main" tabIndex={-1}>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
