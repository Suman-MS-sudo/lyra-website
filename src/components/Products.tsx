"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useCatalog } from "@/components/store/StoreProvider";
import ProductCard from "@/components/store/ProductCard";
import type { ProductCategory } from "@/lib/pricing";
import { IconArrowRight } from "@/components/store/icons";

type Tab = "all" | ProductCategory;

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All products" },
  { key: "vending-machine", label: "Vending machines" },
  { key: "incinerator", label: "Incinerators" },
  { key: "napkin", label: "Refill napkins" },
];

/** Homepage product range: tabbed grid fed by the catalogue in data.ts. */
export default function Products() {
  const { catalog } = useCatalog();
  const [tab, setTab] = useState<Tab>("vending-machine");
  const shown = tab === "all" ? catalog : catalog.filter((p) => p.category === tab);
  const count = (c: ProductCategory) => catalog.filter((p) => p.category === c).length;

  return (
    <section id="products" className="scroll-mt-28 bg-subtle py-20 sm:py-24 lg:py-28">
      <div className="lyra-container">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="kicker">Product range</p>
            <h2 className="mt-4 text-display-lg font-semibold text-ink">
              Choose Anything From <span className="text-gradient">Basic</span> to <span className="text-gradient">Smart</span> — Not a
              One-Size-Fits-All Machine
            </h2>
          </div>
          <p className="max-w-lg text-[17px] leading-relaxed text-body lg:justify-self-end">
            Lyra Enterprises engineers all 13 models in Chennai — {count("vending-machine")} vending machines, {count("incinerator")}{" "}
            incinerators, {count("napkin")} napkin variants — and ships them across India with dedicated support. Compare every model on our{" "}
            <Link href="/sanitary-napkin-vending-machine-price-india" className="font-medium text-brand hover:underline">
              vending machine price
            </Link>{" "}
            list, read our guides on{" "}
            <Link href="/blog/manual-vs-automatic-napkin-vending-machine" className="font-medium text-brand hover:underline">
              manual vs automatic napkin vending machines
            </Link>{" "}
            and{" "}
            <Link href="/blog/upi-vs-coin-vending-machine" className="font-medium text-brand hover:underline">
              UPI vs coin vending machines
            </Link>
            , or buy both halves of a washroom setup in the{" "}
            <Link href="/products/vending-incinerator-bundle" className="font-medium text-brand hover:underline">
              vending machine and incinerator bundle
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 max-md:mt-6 max-md:gap-3 max-md:border-b-0 max-md:pb-0">
          <LayoutGroup id="range-tabs">
            <div role="tablist" aria-label="Filter products" className="flex gap-1 overflow-x-auto max-md:-mx-4 max-md:gap-2 max-md:px-4">
              {TABS.map((t) => {
                const active = tab === t.key;
                return (
                  <button
                    key={t.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls="range-grid"
                    onClick={() => setTab(t.key)}
                    className={`relative h-10 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${
                      active ? "text-canvas" : "text-body hover:text-ink max-md:bg-surface"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="range-tab-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
          <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            Open the full shop <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div id="range-grid" role="tabpanel" aria-label="Products">
        <motion.ul layout className="m-rail mt-8 grid grid-cols-2 gap-3 max-md:mt-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, k) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={p} index={k} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        </div>
      </div>
    </section>
  );
}
