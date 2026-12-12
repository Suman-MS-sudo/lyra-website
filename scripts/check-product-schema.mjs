#!/usr/bin/env node
/**
 * Build-time guard for Product rich results and Merchant listings.
 *
 * Reads every prerendered page in .next/server/app (or the folder given as the first
 * argument), parses its JSON-LD and fails if any schema.org Product has no offer, or an
 * offer without a price (Offer: price, AggregateOffer: lowPrice) or priceCurrency.
 *
 * Runs after `next build` (see package.json "build"); a non-zero exit fails the deploy.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] ?? ".next/server/app";

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith(".html")) yield path;
  }
}

const types = (node) => [].concat(node?.["@type"] ?? []);

/** Every object in a JSON-LD tree (covers @graph, ItemList items, nested offers). */
function* walk(node) {
  if (Array.isArray(node)) for (const n of node) yield* walk(n);
  else if (node && typeof node === "object") {
    yield node;
    for (const v of Object.values(node)) yield* walk(v);
  }
}

function problems(product) {
  const offers = [].concat(product.offers ?? []);
  if (!offers.length) return ["no offers"];
  return offers.flatMap((o, i) => {
    const at = offers.length > 1 ? `offers[${i}]` : "offers";
    const out = [];
    const aggregate = types(o).includes("AggregateOffer");
    const price = aggregate ? o.lowPrice : o.price ?? o.priceSpecification?.price;
    if (price === undefined || price === null || price === "") out.push(`${at} has no ${aggregate ? "lowPrice" : "price"}`);
    if (!o.priceCurrency && !o.priceSpecification?.priceCurrency) out.push(`${at} has no priceCurrency`);
    return out;
  });
}

const ldRe = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
let pages = 0;
let products = 0;
const errors = [];

for (const file of htmlFiles(root)) {
  pages++;
  const html = readFileSync(file, "utf8");
  for (const [, json] of html.matchAll(ldRe)) {
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      errors.push(`${relative(root, file)}: invalid JSON-LD`);
      continue;
    }
    for (const node of walk(data)) {
      if (!types(node).includes("Product")) continue;
      products++;
      for (const p of problems(node)) errors.push(`${relative(root, file)}: Product "${node.name ?? "?"}" ${p}`);
    }
  }
}

if (!pages) {
  console.error(`check-product-schema: no prerendered pages found in ${root}`);
  process.exit(1);
}
if (errors.length) {
  console.error(`check-product-schema: ${errors.length} problem(s) in Product schema:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-product-schema: ${products} Product schemas on ${pages} pages, all with price and priceCurrency.`);
