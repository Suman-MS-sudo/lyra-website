"use client";

import Link from "next/link";
import {
  RENTAL_DEPOSIT,
  RENTAL_MIN_YEARS,
  RENTAL_PATH,
  RENTAL_PLANS,
  rentWithGst,
  rupees,
  signingCharge,
  signingOption,
} from "@/lib/rental";
import { IconArrowRight, IconCheck } from "@/components/store/icons";
import { TIER_MODEL, TierToggle, useRentalTier } from "@/components/rental/RentalTier";

/** Ten-cell meter that fills with the plan's napkin capacity (100 = full). */
function CapacityMeter({ capacity }: { capacity: number }) {
  const filled = Math.round(capacity / 10);
  return (
    <span aria-hidden className="flex h-10 items-end gap-[3px]">
      {Array.from({ length: 10 }, (_, k) => (
        <span
          key={k}
          style={{ height: `${30 + k * 7}%` }}
          className={`w-[5px] rounded-full ${k < filled ? "bg-primary-500" : "bg-line-strong/60"}`}
        />
      ))}
    </span>
  );
}

/**
 * The three monthly rental plans as cards, with an RFID / IoT switch so each card shows one price.
 * `hrefBase` is where the plan buttons go ("" = this page's own booking form).
 */
export default function RentalPlanCards({ hrefBase = RENTAL_PATH, headingLevel = "h3" }: { hrefBase?: string; headingLevel?: "h2" | "h3" }) {
  const { tier, setTier } = useRentalTier();
  const Heading = headingLevel;
  const save6 = signingOption("deposit6").discountPct;
  const save12 = signingOption("deposit12").discountPct;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <TierToggle tier={tier} setTier={setTier} />
        <p className="text-sm text-muted">Prices update for the machine you choose.</p>
      </div>

      <ul className="m-rail m-rail-wide grid gap-4 md:grid-cols-3 lg:gap-5">
        {RENTAL_PLANS.map((p) => {
          const rent = p.prices[tier];
          const today = signingCharge(rent, 1, "deposit").total;
          return (
            <li
              key={p.id}
              className={`spotlight relative flex flex-col rounded-[24px] border p-6 sm:p-7 ${
                p.popular ? "border-primary-500/60 bg-surface shadow-[0_30px_70px_-30px_rgb(var(--brand)/0.55)]" : "border-line bg-surface"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  Most chosen
                </span>
              )}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{p.name} plan</p>
                  <Heading className="mt-2 font-display text-[1.35rem] font-semibold leading-tight tracking-tight text-ink">{p.capacity} napkins</Heading>
                </div>
                <CapacityMeter capacity={p.capacity} />
              </div>

              <p className="mt-6 flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-ink tabular">{rupees(rent)}</span>
                <span className="text-sm font-medium text-muted">/ month</span>
              </p>
              <p className="mt-1.5 text-[12.5px] text-muted tabular">+ GST · {rupees(rentWithGst(rent))} per month with GST</p>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-subtle px-4 py-3">
                <span className="text-[13px] leading-tight text-body">
                  <span className="block font-semibold text-ink">Pay today</span>
                  Deposit + 1st month, with GST
                </span>
                <span className="whitespace-nowrap font-display text-lg font-semibold text-ink tabular">{rupees(today)}</span>
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-body">
                <span className="font-semibold text-ink">Ideal for:</span> {p.idealFor}
              </p>
              <ul className="mb-7 mt-4 space-y-2 text-[13.5px] text-body">
                {["Installation, servicing, repairs and parts", "Live monitoring and low-stock alerts", "You only refill napkins"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <IconCheck className="mt-0.5 h-4 w-4 flex-none text-brand" strokeWidth={2.2} />
                    {t}
                  </li>
                ))}
              </ul>

              <Link href={`${hrefBase}?plan=${p.id}&model=${TIER_MODEL[tier]}#enquire`} className={`btn mt-auto h-12 w-full ${p.popular ? "btn-primary" : "btn-secondary"}`}>
                Choose {p.capacity} napkins <IconArrowRight className="h-4 w-4" />
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        Per machine, ex-GST. {RENTAL_MIN_YEARS}-year agreement; the {rupees(RENTAL_DEPOSIT)} deposit is refunded at the end. Pay 6 months upfront to save{" "}
        {save6}% or a year to save {save12}%. Napkin refills are bought from Lyra.
      </p>
    </div>
  );
}
