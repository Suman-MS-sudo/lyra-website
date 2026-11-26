"use client";

import { RECHARGE_PLANS, RENTAL_PLANS, rechargeCharge, rupees } from "@/lib/rental";
import { TierToggle, useRentalTier } from "@/components/rental/RentalTier";

/**
 * Recharge prices as an effective monthly rent, so the saving is visible at a glance
 * (₹999 → ₹949 → ₹899), with the amount billed per period underneath. Follows the page's RFID / IoT switch.
 */
export default function RentalRechargeTable() {
  const { tier, setTier } = useRentalTier();
  return (
    <div>
      <TierToggle tier={tier} setTier={setTier} className="mt-6" />
      <p className="table-hint">Swipe sideways to see every column →</p>
      <div className="table-scroll mt-4 overflow-x-auto rounded-[22px] border border-line bg-surface">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-subtle">
            <tr>
              <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Capacity</th>
              {RECHARGE_PLANS.map((r) => (
                <th key={r.id} scope="col" className="px-5 py-3.5 text-right">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{r.label}</span>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${r.discountPct ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "text-muted"}`}>
                    {r.discountPct ? `SAVE ${r.discountPct}%` : "No discount"}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-body">
            {RENTAL_PLANS.map((p) => (
              <tr key={p.id}>
                <th scope="row" className="px-5 py-4 font-semibold text-ink">{p.capacity} napkins</th>
                {RECHARGE_PLANS.map((r) => {
                  const c = rechargeCharge(p.prices[tier], r.id);
                  const perMonth = Math.round(c.base / c.months);
                  return (
                    <td key={r.id} className="whitespace-nowrap px-5 py-4 text-right">
                      <span className="font-display text-lg font-semibold text-ink tabular">{rupees(perMonth)}</span>
                      <span className="text-xs text-muted"> /mo</span>
                      <span className="block text-xs text-muted tabular">
                        {c.months === 1 ? "billed monthly" : `${rupees(c.base)} per ${c.months === 3 ? "quarter" : "year"}`}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
