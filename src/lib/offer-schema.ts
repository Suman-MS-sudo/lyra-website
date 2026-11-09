import { SITE } from "@/lib/data";
import { HANDLING_DAYS, TRANSIT_DAYS } from "@/lib/delivery";

/** How buyers can pay: online through Razorpay, or offline against a purchase order. */
export const PAYMENT_ACCEPTED = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Wallet", "Bank Transfer", "Cheque", "Cash"];

/**
 * Shared schema.org Offer fields (price validity, shipping, returns) so every Product
 * snippet on the site states the same terms as the policy pages and the Merchant Center feed.
 *
 * shippingRate is deliberately left out: freight is quoted by delivery pincode, so a fixed
 * (or zero) rate would be untrue. Google treats it as an optional enhancement.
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
  // Matches /return-policy (and Merchant Center): India, defective or damaged units only, 10 days, free return shipping, no exchanges.
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "IN",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 10,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
    merchantReturnLink: `${SITE.url}/return-policy`,
  },
};
