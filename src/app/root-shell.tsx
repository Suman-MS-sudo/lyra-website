import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import MobileTabBar from "@/components/store/MobileTabBar";
import LeadClickTracker from "@/components/LeadClickTracker";
import ClarityInit from "@/components/ClarityInit";
import StoreProvider from "@/components/store/StoreProvider";
import CartDrawer from "@/components/store/CartDrawer";
import PointerSpotlight from "@/components/store/PointerSpotlight";
import { themeInitScript } from "@/lib/theme";
import { getCatalog, getVariantCatalog } from "@/lib/catalog";

// Self-hosted (Latin subset, variable weight) so builds never depend on fetching Google Fonts:
// a bad Google response once failed the Vercel build inside next/font/google.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const sora = localFont({
  src: "./fonts/sora-latin-var.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "500 700",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const SITE_URL = "https://lyraenterprise.co.in";

/**
 * Shared root shell. There is no app/layout.tsx: English pages use (site)/layout.tsx and each
 * translated section ((hi), (ta), ...) has its own root layout, so <html lang> is right in the
 * server-rendered HTML for every language. All of them render this shell.
 */
const BASE_OTHER: Record<string, string> = {
  "geo.region": "IN-TN",
  "geo.placename": "Ambattur, Chennai, Tamil Nadu, India",
  "geo.position": "13.122041;80.144731",
  ICBM: "13.122041, 80.144731",
  "DC.language": "en",
  "DC.publisher": "Lyra Enterprises",
  // Bing Webmaster Tools manual verification (uncomment and fill in once you have a token):
  // "msvalidate.01": "YOUR_BING_VERIFICATION_TOKEN",
};

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Lyra Enterprises | Vending Machines & Incinerators India",
    template: "%s | Lyra Enterprises",
  },
  description:
    "India's #1 maker of sanitary napkin (pad) vending machines & incinerators. Coin, UPI, WiFi & IoT models. 200+ installations.",

  keywords: [
    // Primary product keywords
    "sanitary napkin vending machine",
    "pad vending machine",
    "napkin vending machine",
    "sanitary pad vending machine",
    "menstrual hygiene vending machine",
    "sanitary napkin dispenser machine",
    // Incinerator keywords
    "sanitary napkin incinerator",
    "napkin incinerator",
    "sanitary pad incinerator",
    "pad incinerator machine",
    "menstrual waste incinerator",
    "napkin destroyer machine",
    // Manufacturer + location
    "vending machine manufacturer India",
    "vending machine manufacturer Chennai",
    "incinerator manufacturer India",
    "incinerator manufacturer Chennai",
    "napkin vending machine manufacturer",
    "sanitary vending machine manufacturer Tamil Nadu",
    // Buy intent
    "buy vending machine India",
    "vending machine price India",
    "napkin vending machine price",
    "sanitary machine for schools",
    "vending machine for hospitals",
    "vending machine for offices",
    "vending machine for colleges",
    // Technology
    "coin operated vending machine India",
    "UPI vending machine",
    "QR code vending machine",
    "IoT vending machine",
    "WiFi vending machine",
    "smart vending machine India",
    // Brand + broad
    "Lyra Enterprises",
    "Lyra vending machine",
    "Lyra incinerator",
    "women hygiene machine India",
    "girls toilet vending machine",
    "school toilet napkin machine",
    // South India coverage
    "sanitary napkin vending machine South India",
    "sanitary napkin vending machine Tamil Nadu",
    "sanitary napkin vending machine Kerala",
    "sanitary napkin vending machine Karnataka",
    "sanitary napkin vending machine Andhra Pradesh",
    "sanitary napkin vending machine Telangana",
    "sanitary napkin incinerator South India",
    "vending machine manufacturer Bengaluru",
    "vending machine manufacturer Hyderabad",
    "vending machine manufacturer Kochi",
    "vending machine manufacturer Coimbatore",
    "vending machine manufacturer Vijayawada",
    // Near-me / local intent
    "sanitary napkin vending machine near me",
    "sanitary napkin incinerator near me",
    "buy sanitary napkin vending machine near me",
    "napkin vending machine dealer near me",
    // Best / top intent
    "best sanitary napkin vending machine manufacturer India",
    "best sanitary napkin incinerator manufacturer India",
    "top sanitary napkin vending machine company South India",
    "No.1 sanitary napkin vending machine manufacturer Chennai",
  ],

  authors: [{ name: "Lyra Enterprises", url: SITE_URL }],
  creator: "Lyra Enterprises",
  publisher: "Lyra Enterprises",

  category: "Manufacturing",

  alternates: {
    canonical: SITE_URL,
  },

  manifest: "/manifest.webmanifest",

  openGraph: {
    title: "Lyra Enterprises | Vending Machines & Incinerators India",
    description:
      "India's most trusted manufacturer of sanitary napkin vending machines & incinerators. Coin, UPI, WiFi & IoT models. 200+ installations across India. Manufactured in Chennai.",
    url: SITE_URL,
    siteName: "Lyra Enterprises",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Lyra Enterprises — Sanitary Napkin Vending Machine & Incinerator Manufacturer India",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Lyra Enterprises | Vending Machines & Incinerators India",
    description:
      "Buy sanitary napkin vending machines & incinerators from India's #1 manufacturer. Coin, UPI, WiFi & IoT models. 200+ installations across India.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },

  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "b80724af728d3dc1",
    // Bing Webmaster Tools: sign in at bing.com/webmasters with "Import from Google Search Console"
    // (one click, no token needed) — or if verifying manually, paste the msvalidate.01 content below.
    // yandex: "YOUR_YANDEX_VERIFICATION_TOKEN",
  },

  other: BASE_OTHER,
};

/** Root metadata for a translated section: the English defaults with the language markers changed. Pages set their own canonical. */
export function localeMetadata(lang: string): Metadata {
  return {
    ...baseMetadata,
    alternates: undefined,
    openGraph: { ...baseMetadata.openGraph, locale: `${lang}_IN` },
    other: { ...BASE_OTHER, "DC.language": lang },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#080b11" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export function RootShell({
  lang,
  children,
}: Readonly<{
  lang: string;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Applies the saved / system colour theme before first paint (no flash) */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Google Analytics — deferred to idle time so it doesn't compete with LCP/TBT */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZCS9ZJ3TXC"
          strategy="lazyOnload"
        />
        {/* Tiny gtag queue stub, inline so clicks before gtag.js loads are queued, not lost */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-ZCS9ZJ3TXC');gtag('config','AW-7565942591');`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${sora.variable} font-sans antialiased bg-canvas text-body overflow-x-clip`}
      >
        <StoreProvider catalog={getCatalog()} variants={getVariantCatalog()}>
          {children}
          <CartDrawer />
          <MobileTabBar />
          <PointerSpotlight />
        </StoreProvider>
        <FloatingActionButtons />
        <LeadClickTracker />
        <ClarityInit projectId={process.env.CLARITY_PROJECT_ID} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
