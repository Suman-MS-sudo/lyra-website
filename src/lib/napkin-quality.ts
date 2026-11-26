/**
 * Napkin quality facts: the single source for the napkin product pages, the rental page and llms.txt.
 *
 * Every certificate here belongs to the MANUFACTURER (Eternis Hygiene Products, Pune), not to Lyra,
 * and is worded that way on purpose. Specs are from Eternis's specification sheet for the Ultra XL /
 * Ultra XXL variants that Lyra supplies.
 *
 * Caveats (owner decided 2026-11-27 to publish anyway):
 * - The BIS licence copy on file covers 14 Aug 2024 to 13 Aug 2025, scope "thick napkins". Update
 *   BIS_LICENCE when the renewed licence arrives, or remove it.
 * - The lab results are from a 280 mm XL *thick* sample (Oct 2025). The lab's report restricts use in
 *   media without its written permission, so the lab is not named and the report is not published.
 */

export const NAPKIN_MAKER = {
  name: "Eternis Hygiene Products",
  place: "Chakan, Pune, Maharashtra",
} as const;

export const WHO_GMP = {
  number: "EU/WG/01670",
  issuer: "EU Certification Limited",
  verifyUrl: "https://www.eucert.co.uk",
  registered: "23 November 2026",
  recertification: "22 November 2029",
  scope: "manufacturing of sanitary napkins, diapers and other hygiene products",
} as const;

export const BIS_LICENCE = {
  number: "CM/L-7500282309",
  standard: "IS 5405",
} as const;

/** IS 5405:2025 test results on a manufacturer's 280 mm XL sample (lab and report deliberately not named). */
export const NAPKIN_TESTS = {
  standard: "IS 5405:2025",
  sample: "280 mm XL napkin",
  tested: "October 2025",
  results: [
    { test: "Total bacterial and fungal bioburden", result: "Below 50 cfu/g", limit: "Not more than 1,000 cfu/g" },
    { test: "Staphylococcus aureus (common skin pathogen)", result: "Absent", limit: "Shall be absent" },
    { test: "Phthalates (7 tested: DIBP, DBP, BBP, DEHP, DNOP, DINP, DIDP)", result: "Not detected", limit: "Not more than 0.1%" },
  ],
} as const;

export type NapkinSpec = { slug: string; name: string; variant: string; specs: { label: string; value: string }[] };

/** Manufacturer's specification for the variants Lyra supplies. */
export const NAPKIN_SPECS: NapkinSpec[] = [
  {
    slug: "xl-sanitary-napkin",
    name: "XL (280 mm)",
    variant: "Ultra XL, ultra-thin, tri-fold",
    specs: [
      { label: "Length", value: "285 ± 5 mm" },
      { label: "Width (with wings)", value: "155 ± 3 mm" },
      { label: "Absorbent core", value: "250 × 70 mm" },
      { label: "Absorbency", value: "80 ml (coloured water at 15 ml/min)" },
      { label: "Wings", value: "Yes" },
      { label: "Fold", value: "Tri-fold, ultra-thin" },
      { label: "Core", value: "Cellulose pulp with SAP (super absorbent gel)" },
      { label: "Top sheet", value: "Absorbent dry-net top sheet" },
      { label: "pH", value: "7 to 8.5 (skin-friendly)" },
      { label: "GST", value: "Exempt" },
    ],
  },
  {
    slug: "xxl-sanitary-napkin",
    name: "XXL (320 mm)",
    variant: "Ultra XXL, ultra-thin, tri-fold",
    specs: [
      { label: "Length", value: "320 ± 5 mm" },
      { label: "Width (with wings)", value: "165 ± 3 mm" },
      { label: "Absorbent core", value: "290 × 73 mm" },
      { label: "Absorbency", value: "100 ml+ (coloured water at 15 ml/min)" },
      { label: "Wings", value: "Yes" },
      { label: "Fold", value: "Tri-fold, ultra-thin" },
      { label: "Core", value: "Cellulose pulp with SAP (super absorbent gel)" },
      { label: "Top sheet", value: "Absorbent dry-net top sheet" },
      { label: "pH", value: "7 to 8.5 (skin-friendly)" },
      { label: "GST", value: "Exempt" },
    ],
  },
];

export const napkinSpecFor = (slug: string) => NAPKIN_SPECS.find((s) => s.slug === slug);

/** One quotable paragraph for FAQs, schema descriptions and llms.txt. */
export const NAPKIN_QUALITY_ANSWER = `Lyra's XL (280 mm) and XXL (320 mm) sanitary napkins are ultra-thin, winged, tri-fold pads with a cellulose pulp and super-absorbent gel core (80 ml and 100 ml+ absorbency) and a skin-friendly pH of 7 to 8.5. They are manufactured for Lyra by ${NAPKIN_MAKER.name}, ${NAPKIN_MAKER.place}, which holds WHO-GMP certificate ${WHO_GMP.number} (${WHO_GMP.issuer}) and BIS licence ${BIS_LICENCE.number} for ${BIS_LICENCE.standard} sanitary napkins. In ${NAPKIN_TESTS.standard} laboratory testing of the manufacturer's ${NAPKIN_TESTS.sample}, microbial bioburden was below 50 cfu/g (limit 1,000), Staphylococcus aureus was absent and no phthalates were detected.`;
