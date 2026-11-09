import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import ArticleAside from "@/components/page/ArticleAside";
import Breadcrumb from "@/components/Breadcrumb";
import BlogFaq, { type Faq } from "@/components/BlogFaq";
import { SITE, postModified } from "@/lib/data";

const SLUG = "lnt-manapakkam-case-study";

export const metadata: Metadata = {
  title: { absolute: "25 IoT Vending Machines at L&T Manapakkam, Chennai — Case Study" },
  description:
    "How Lyra Enterprises equipped L&T's Manapakkam, Chennai campus with 25 IoT-enabled sanitary napkin vending machines, backed by regular support visits.",
  keywords: [
    "iot vending machine case study india",
    "l&t sanitary napkin vending machine",
    "corporate vending machine installation chennai",
  ],
  alternates: { canonical: `${SITE.url}/blog/${SLUG}` },
  openGraph: {
    title: "25 IoT Vending Machines at L&T Manapakkam, Chennai — Case Study",
    description:
      "25 IoT-enabled sanitary napkin vending machines installed and supported by Lyra Enterprises at Larsen & Toubro's Manapakkam campus.",
    url: `${SITE.url}/blog/${SLUG}`,
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 IoT Vending Machines at L&T Manapakkam, Chennai — Case Study",
    description:
      "25 IoT-enabled sanitary napkin vending machines installed and supported by Lyra Enterprises at Larsen & Toubro's Manapakkam campus.",
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "25 IoT Vending Machines at L&T Manapakkam, Chennai — Case Study",
  description:
    "Lyra Enterprises installed 25 IoT-enabled sanitary napkin vending machines across Larsen & Toubro's Manapakkam campus in Chennai, with regular on-site support.",
  author: { "@type": "Organization", name: "Lyra Enterprises" },
  publisher: {
    "@type": "Organization",
    name: "Lyra Enterprises",
    url: SITE.url,
    logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png`, width: 442, height: 454 },
  },
  datePublished: "2026-09-15",
  dateModified: postModified("lnt-manapakkam-case-study"),
  image: [`${SITE.url}/images/og-image.jpg`],
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/blog/${SLUG}` },
  url: `${SITE.url}/blog/${SLUG}`,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
    { "@type": "ListItem", position: 3, name: "L&T Manapakkam Case Study", item: `${SITE.url}/blog/${SLUG}` },
  ],
};

const faqs: Faq[] = [
  {
    q: "How many vending machines did Lyra install at L&T Manapakkam?",
    a: "Lyra Enterprises supplied and installed 25 IoT-enabled sanitary napkin vending machines across Larsen & Toubro's Manapakkam campus in Chennai, and all 25 are operating normally.",
  },
  {
    q: "Why use IoT vending machines on a corporate campus?",
    a: "IoT machines report stock and status remotely, so the facilities team knows which restroom needs a refill without walking to every machine. Across many buildings, that turns maintenance into planned visits.",
  },
  {
    q: "Who maintains the machines at L&T Manapakkam?",
    a: "Lyra Enterprises makes regular on-site visits for restocking, servicing and connectivity checks, backed by its support team.",
  },
];

export default function LnTCaseStudy() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <div className="lyra-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-20">
        <article className="lyra-article max-w-3xl">
          <Breadcrumb crumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: "L&T Manapakkam Case Study" },
          ]} />

          <div className="article-meta mt-8">
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-widest">Case Study</span>
            <span className="ml-3 text-sm text-gray-500">15 September 2026 · 3 min read</span>
          </div>

          <h1 className="mt-5 font-bold text-3xl sm:text-4xl text-gray-900 leading-tight">
            25 IoT Vending Machines at L&amp;T Manapakkam, Chennai
          </h1>

          <p className="mt-4 text-xl text-gray-600 leading-relaxed border-l-4 border-primary-300 pl-5">
            Lyra Enterprises equipped Larsen &amp; Toubro&apos;s Manapakkam campus in Chennai with 25 IoT-enabled sanitary napkin vending machines — not a one-off installation, but an ongoing, supported deployment.
          </p>

          <div className="article-body">

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-500 to-primary-600 p-8 flex items-center justify-center">
            <div className="relative w-40 h-40">
              <Image
                src="/images/products/solo-wifi.png"
                alt="Solo WiFi IoT Sanitary Napkin Vending Machine — installed at L&T Manapakkam"
                fill
                className="object-contain drop-shadow-xl"
                sizes="160px"
              />
            </div>
          </div>

          <div className="mt-10 prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">
            <h2 className="text-2xl font-bold text-gray-900">The deployment</h2>
            <p>
              Larsen &amp; Toubro&apos;s Manapakkam facility in Chennai needed sanitary napkin
              vending across multiple restrooms at corporate scale. Lyra Enterprises supplied
              and installed <strong>25 IoT-enabled vending machines</strong> across the campus,
              each connected for remote stock and status monitoring.
            </p>

            <h2 className="text-2xl font-bold text-gray-900">How it runs today</h2>
            <p>
              All 25 machines are operating normally. Lyra Enterprises conducts{" "}
              <strong>regular on-site visits</strong> to the Manapakkam campus for
              restocking, servicing and IoT connectivity checks, backed by our support team.
            </p>

            <h2 className="text-2xl font-bold text-gray-900">Why IoT vending for a corporate campus</h2>
            <p>
              IoT-enabled machines report stock levels remotely, so facilities teams don&apos;t
              have to physically check every restroom to know when a machine needs refilling.
              For a multi-building campus like Manapakkam, that turns maintenance into a
              scheduled visit rather than a reactive one.
            </p>

            <p>
              Talk to us about an IoT vending deployment for your campus — call{" "}
              <Link href="tel:+918122378860" className="text-primary-600 font-semibold hover:underline">{SITE.phoneDisplay}</Link>{" "}
              or <Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-green-600 font-semibold hover:underline">WhatsApp us</Link>.
            </p>
          </div>

          {/* Related links */}
          </div>

          <BlogFaq faqs={faqs} />

          <div className="article-related mt-14">
            <p className="text-sm font-bold text-gray-900 mb-4">Related</p>
            <div className="space-y-3">
              <Link href="/products/solo-wifi-vending-machine" className="block text-sm text-primary-600 hover:underline">Solo WiFi — IoT Vending Machine with Cloud Reports →</Link>
              <Link href="/solutions/offices" className="block text-sm text-primary-600 hover:underline">Vending Machine Solutions for Offices →</Link>
            </div>
          </div>

          {/* CTA */}
          <div className="article-cta mt-10">
            <h3 className="font-bold text-gray-900 mb-2">Deploying across a corporate campus?</h3>
            <p className="text-sm text-gray-600 mb-4">IoT vending, remote monitoring, ongoing on-site support.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/products/solo-wifi-vending-machine" className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-blue-500 text-white font-bold rounded-full text-sm">View IoT Model</Link>
              <Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-green-500 text-white font-bold rounded-full text-sm">WhatsApp Us</Link>
            </div>
          </div>
        </article>
        <ArticleAside />
        </div>
      </main>
      <PageFooter />
    </>
  );
}
