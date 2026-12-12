import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import { Callout, CtaBand } from "@/components/page/Blocks";
import AddToCartButton from "@/components/AddToCartButton";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { SITE, vendingMachines, allVendingMachines, incinerators, formatINR, priceInclGst, type Product } from "@/lib/data";
import { RENTAL_PATH, RENTAL_PLANS } from "@/lib/rental";
import { fill, getContent } from "@/i18n/content";
import CabinetPriceTable from "@/components/page/CabinetPriceTable";
import { localizedPath, pageAlternates, LOCALES, type TranslatedLocale } from "@/i18n/locales";

const PAGE = "price" as const;
const hreflangOf = (code: TranslatedLocale) => LOCALES.find((l) => l.code === code)!.hreflang;

export function priceMetadata(code: TranslatedLocale): Metadata {
  const c = getContent(code).price;
  const title = fill(c.title);
  const description = fill(c.description);
  const url = `${SITE.url}${localizedPath(PAGE, code)}`;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(PAGE, code),
    openGraph: { title, description, url, type: "article", locale: `${code}_IN`, images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE.url}/images/og-image.jpg`] },
  };
}

const cell =
  "flex items-center justify-between gap-4 border-t border-line py-2 text-body before:text-xs before:font-medium before:text-muted before:content-[attr(data-label)] md:table-cell md:border-0 md:px-5 md:py-4 md:before:content-none";
const th = "px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";

export default function LocalizedPricePage({ code }: { code: TranslatedLocale }) {
  const t = getContent(code);
  const c = t.price;
  const url = `${SITE.url}${localizedPath(PAGE, code)}`;
  const faqs = c.faqs.map((f) => ({ q: fill(f.q), a: fill(f.a) }));
  const bySlug = (slug: string) => vendingMachines.find((p) => p.slug === slug)!;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: fill(c.title),
        description: fill(c.description),
        inLanguage: hreflangOf(code),
        isPartOf: { "@id": `${SITE.url}/#website` },
        publisher: { "@id": `${SITE.url}/#organization` },
        dateModified: "2026-12-05",
      },
      {
        "@type": "ItemList",
        itemListElement: [...allVendingMachines, ...incinerators].map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.fullName, url: `${SITE.url}/products/${p.slug}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.ui.home, item: SITE.url },
          { "@type": "ListItem", position: 2, name: t.ui.vendingMachines, item: `${SITE.url}${localizedPath("category", code)}` },
          { "@type": "ListItem", position: 3, name: t.ui.priceList, item: url },
        ],
      },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  const table = (items: Product[], kind: "vm" | "inc") => (
    <div className="md:overflow-hidden md:rounded-[24px] md:border md:border-line md:bg-surface">
      <table className="block w-full text-sm md:table">
        <thead className="hidden bg-subtle md:table-header-group">
          <tr className="text-left">
            <th className={th}>{t.ui.model}</th>
            <th className={th}>{kind === "vm" ? t.ui.payment : t.ui.capacity}</th>
            <th className={`${th} text-right`}>{t.ui.priceExGst}</th>
            <th className={`${th} text-right`}>{t.ui.priceWithGst}</th>
            <th className="px-5 py-4"><span className="sr-only">Add to cart</span></th>
          </tr>
        </thead>
        <tbody className="block space-y-3 md:table-row-group md:space-y-0 md:divide-y md:divide-line">
          {items.map((p) => (
            <tr key={p.slug} className="block rounded-[20px] border border-line bg-surface p-4 md:table-row md:rounded-none md:border-0 md:p-0">
              <td className="block pb-3 md:table-cell md:px-5 md:py-4">
                <Link href={`/products/${p.slug}`} className="group flex items-center gap-3">
                  <span className="relative h-14 w-14 flex-none overflow-hidden rounded-xl bg-subtle">
                    <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1.5" />
                  </span>
                  <span className="font-display text-[15px] font-semibold leading-snug text-ink group-hover:text-brand">{p.name}</span>
                </Link>
              </td>
              <td data-label={kind === "vm" ? t.ui.payment : t.ui.capacity} className={cell}>
                {kind === "vm" ? t.vm[p.slug as keyof typeof t.vm].payment : t.inc[p.slug as keyof typeof t.inc].capacity}
              </td>
              <td data-label={t.ui.priceExGst} className={`${cell} md:text-right`}>
                <span className="font-display text-base font-semibold text-ink tabular">{formatINR(p.price)}</span>
              </td>
              <td data-label={t.ui.priceWithGst} className={`${cell} tabular md:text-right`}>{formatINR(priceInclGst(p.price))}</td>
              <td className="block pt-3 md:table-cell md:px-5 md:py-4 md:text-right">
                <AddToCartButton slug={p.slug} name={p.fullName} price={p.price} variant="compact" className="w-full md:w-auto [&_button]:w-full md:[&_button]:w-auto" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          topBar={<LanguageSwitcher page={PAGE} current={code} />}
          crumbs={[{ label: t.ui.home, href: "/" }, { label: t.ui.vendingMachines, href: localizedPath("category", code) }, { label: t.ui.priceList }]}
          eyebrow={c.eyebrow}
          title={c.h1}
          lead={
            <>
              <div className="mb-6 rounded-[20px] border border-line bg-surface p-5 text-[16px] leading-relaxed text-ink" role="note">
                <p>{fill(c.answer1)}</p>
                <p className="mt-2 text-body">{fill(c.answer2)}</p>
              </div>
              <p>{fill(c.lead)}</p>
              <p className="mt-3 text-sm text-muted">
                <time dateTime="2026-12">{t.ui.lastUpdated}</time>
              </p>
            </>
          }
        />

        <Section title={c.tableH2}>{table(vendingMachines, "vm")}</Section>

        <Section id="cabinet-sizes" tone="subtle" title={t.cabinet.h2}>
          <div className="max-w-3xl space-y-3 text-[16px] leading-relaxed text-body">
            <p>{fill(t.cabinet.intro)}</p>
            <p>{fill(t.cabinet.choose)}</p>
          </div>
          <CabinetPriceTable className="mt-6" labels={t.cabinet.table} />
        </Section>

        <Section id="pad-vending-machine-price" title={c.padH2}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="space-y-4 text-[16px] leading-relaxed text-body">
              <p>{fill(c.padP1)}</p>
              <p>{fill(c.padP2)}</p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {vendingMachines.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="flex h-full items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-colors hover:border-brand">
                    <span className="text-sm font-semibold text-ink">{p.name}</span>
                    <span className="font-display text-sm font-semibold text-ink tabular">{formatINR(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="price-by-type" tone="subtle" title={c.typesH2}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.types.map((ty) => {
              const items = ty.slugs.map(bySlug);
              const lo = Math.min(...items.map((p) => p.price));
              const hi = Math.max(...items.map((p) => p.price));
              return (
                <div key={ty.type} className="flex flex-col rounded-[20px] border border-line bg-surface p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {ty.type}: {lo === hi ? formatINR(lo) : `${formatINR(lo)}–${formatINR(hi)}`}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{ty.what}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="font-medium text-brand hover:underline">{p.name}</Link>{" "}
                        <span className="text-body">· {formatINR(p.price)} {t.ui.plusGst}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="rental" title={c.rentalH2}>
          <p className="max-w-3xl text-[16px] leading-relaxed text-body">{fill(c.rentalP)}</p>
          <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-3">
            {RENTAL_PLANS.map((plan) => (
              <li key={plan.id} className="rounded-[20px] border border-line bg-surface p-5">
                <h3 className="font-display text-base font-semibold text-ink">
                  {plan.cabinet} · {t.cabinet.table.napkins.replace("{n}", String(plan.capacity))}
                </h3>
                <p className="mt-2 text-sm text-body">
                  RFID <strong className="font-semibold text-ink tabular">{formatINR(plan.prices.rfid)}</strong> · IoT{" "}
                  <strong className="font-semibold text-ink tabular">{formatINR(plan.prices.iot)}</strong>
                </p>
                <p className="mt-1 text-xs text-muted">{t.cabinet.perMonth}</p>
              </li>
            ))}
          </ul>
          <Link href={RENTAL_PATH} className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">
            {c.rentalLink} {t.ui.inEnglish} →
          </Link>
        </Section>

        <Section tone="subtle" title={c.incH2}>
          {table(incinerators, "inc")}
          <div className="mt-8">
            <Callout title={c.comboTitle} body={fill(c.comboBody)} href="/offers/push-button-micro-combo" label={`${c.comboLink} →`} />
          </div>
        </Section>

        <Section title={c.costH2}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {c.costs.map(([h, b]) => (
              <div key={h} className="rounded-[20px] border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{b}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="subtle" title={t.ui.faq} narrow>
          <FaqList items={faqs} />
        </Section>

        <CtaBand title={c.ctaTitle} body={c.ctaBody} primary={{ href: "/contact", label: t.ui.getQuote }} secondary={{ href: SITE.whatsapp, label: t.ui.whatsapp }} />
      </main>
      <PageFooter />
    </>
  );
}
