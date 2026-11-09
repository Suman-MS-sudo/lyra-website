import type { Metadata } from "next";
import StaticInfoPage from "@/components/StaticInfoPage";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import { SITE } from "@/lib/data";

const PAGE_URL = `${SITE.url}/privacy-policy`;
const PAGE_TITLE = "Privacy Policy | Lyra Enterprises";
const PAGE_DESCRIPTION =
  "Privacy Policy for Lyra Enterprises covering customer information collected through product enquiries, quotation requests and website use.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: ["lyra enterprises privacy policy", "vending machine manufacturer data privacy india"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy",
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  isPartOf: { "@type": "WebSite", "@id": `${SITE.url}/#website` },
  publisher: { "@type": "Organization", name: "Lyra Enterprises", url: SITE.url },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: PAGE_URL },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <StaticInfoPage
      title="Privacy Policy"
      description="This Privacy Policy explains how Lyra Enterprises collects, uses and protects customer information when you browse our website or submit an enquiry."
      crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
    >
      <p><strong>Effective date:</strong> March 21, 2026</p>

      <h2>Information We Collect</h2>
      <p>We may collect your name, phone number, email address, company or institution name, city, state, product preferences and order quantity when you use our website or submit an enquiry.</p>

      <h2>How We Use Information</h2>
      <ul>
        <li>To process enquiries and product orders</li>
        <li>To share quotations, pricing and product details</li>
        <li>To coordinate shipping, installation support and invoicing</li>
        <li>To respond to refund, cancellation or support requests</li>
        <li>To improve our products, services and website experience</li>
      </ul>

      <h2>Data Sharing</h2>
      <p>We share customer information only with service providers and partners required to complete business operations, including logistics, delivery coordination and customer support. We do not sell personal data.</p>
      <p>After an online order or rental booking, we pass your email address, order reference, delivery country and estimated delivery date to Google so that Google Customer Reviews can offer you an optional one-time survey about your purchase. You receive the survey only if you accept that offer, and Google&apos;s use of this information is covered by its own privacy policy.</p>

      <h2>Data Retention</h2>
      <p>We retain order and inquiry information for business, accounting, legal and support purposes for as long as reasonably necessary.</p>

      <h2>Your Rights</h2>
      <p>You may contact us to request correction or deletion of your personal information, subject to legal, accounting and operational requirements.</p>

      <h2>Contact</h2>
      <p>For privacy-related requests, contact Lyra Enterprises at <ObfuscatedEmail>our email</ObfuscatedEmail> or +91-81223 78860.</p>
    </StaticInfoPage>
    </>
  );
}