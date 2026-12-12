import { SITE } from "@/lib/data";
import { HANDLING_DAYS, TRANSIT_DAYS } from "@/lib/delivery";
import { RETURN_COUNTRIES } from "@/lib/return-countries";

/** Offer prices stay valid to the end of next year (rolled forward on every build). */
export const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;

/** How buyers can pay: online through Razorpay, or offline against a purchase order. */
export const PAYMENT_ACCEPTED = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet", "Bank Transfer", "Cheque", "Cash"];

/**
 * Return terms, matching /return-policy and Merchant Center: defective or damaged units only,
 * 10 days from delivery, Lyra pays the return pickup, no restocking fee, no exchanges; a refund
 * to the original payment method when repair or replacement isn't possible.
 */
const returnTerms = {
  description:
    "Returns accepted for defective or damaged products only, within 10 days of delivery, with free return pickup. No change-of-mind returns and no exchanges.",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 10,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/FreeReturn",
  itemDefectReturnFees: "https://schema.org/FreeReturn",
  refundType: "https://schema.org/FullRefund",
  itemCondition: ["https://schema.org/NewCondition", "https://schema.org/DamagedCondition"],
  restockingFee: { "@type": "MonetaryAmount", value: 0, currency: "INR" },
  merchantReturnLink: `${SITE.url}/return-policy`,
};

/**
 * Shared schema.org Offer fields (price validity, shipping, returns) so every Product
 * snippet on the site states the same terms as the policy pages and the Merchant Center feed.
 * Delivery is charged by location (live courier rate for the buyer's pincode, chosen at checkout),
 * so no fixed shippingRate is published.
 */
export const offerPolicies = {
  // Date the current pricelist took effect.
  validFrom: "2026-09-25",
  shippingDetails: {
    "@type": "OfferShippingDetails",
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: { "@type": "QuantitativeValue", minValue: HANDLING_DAYS.min, maxValue: HANDLING_DAYS.max, unitCode: "DAY" },
      transitTime: { "@type": "QuantitativeValue", minValue: TRANSIT_DAYS.min, maxValue: TRANSIT_DAYS.max, unitCode: "DAY" },
    },
  },
  hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "IN", ...returnTerms },
};

/**
 * The store-wide return policy. Google reads it from the Organization (Search Console
 * "Shipping and returns" / Merchant Center) and from /return-policy.
 */
export const orgReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  "@id": `${SITE.url}/return-policy#policy`,
  name: "Lyra Enterprises return policy",
  url: `${SITE.url}/return-policy`,
  applicableCountry: RETURN_COUNTRIES.map(([, iso]) => iso),
  returnPolicyCountry: "IN",
  ...returnTerms,
};
