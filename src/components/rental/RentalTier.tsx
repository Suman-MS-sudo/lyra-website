"use client";

import { createContext, useContext, useState } from "react";
import { RENTAL_TIERS, type RentalTier } from "@/lib/rental";

/**
 * Which machine type (RFID or IoT) the rental prices on a page are shown for. Wrap a page in
 * <RentalTierProvider> so every price block switches together; without a provider each block keeps
 * its own state.
 */
type TierState = { tier: RentalTier; setTier: (t: RentalTier) => void };
const TierContext = createContext<TierState | null>(null);

export const DEFAULT_TIER: RentalTier = "rfid";

/** A machine of each type, used when a plan button opens the checkout. */
export const TIER_MODEL: Record<RentalTier, string> = { rfid: "solo-rfid-vending-machine", iot: "solo-wifi-vending-machine" };

export function RentalTierProvider({ children }: { children: React.ReactNode }) {
  const [tier, setTier] = useState<RentalTier>(DEFAULT_TIER);
  return <TierContext.Provider value={{ tier, setTier }}>{children}</TierContext.Provider>;
}

export function useRentalTier(): TierState {
  const shared = useContext(TierContext);
  const [tier, setTier] = useState<RentalTier>(DEFAULT_TIER);
  return shared ?? { tier, setTier };
}

const TIER_NOTES: Record<RentalTier, string> = {
  rfid: "Solo RFID · tap-a-card access",
  iot: "Solo WiFi or Ethernet · UPI + coin",
};

/** Segmented RFID / IoT switch. */
export function TierToggle({ tier, setTier, className = "" }: TierState & { className?: string }) {
  return (
    <div role="radiogroup" aria-label="Machine type" className={`inline-grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1 ${className}`}>
      {RENTAL_TIERS.map((t) => {
        const on = tier === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setTier(t.id)}
            className={`rounded-xl px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:px-5 ${
              on ? "bg-primary-600 text-white shadow-sm" : "text-ink hover:bg-subtle"
            }`}
          >
            <span className="block text-sm font-semibold">{t.id === "rfid" ? "RFID machine" : "IoT machine"}</span>
            <span className={`block text-[11.5px] ${on ? "text-white/80" : "text-muted"}`}>{TIER_NOTES[t.id]}</span>
          </button>
        );
      })}
    </div>
  );
}
