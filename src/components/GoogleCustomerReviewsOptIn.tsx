"use client";

import { useEffect, useRef } from "react";
import { estimatedDeliveryDate } from "@/lib/delivery";

const MERCHANT_ID = 5842526211;
const PLATFORM_SCRIPT = "https://apis.google.com/js/platform.js?onload=renderOptIn";

type Props = {
  orderId: string;
  email: string;
};

declare global {
  interface Window {
    renderOptIn?: () => void;
    ___gcfg?: { lang: string };
    gapi?: {
      load: (name: string, cb: () => void) => void;
      surveyoptin: { render: (opts: Record<string, unknown>) => void };
    };
  }
}

/**
 * Google Customer Reviews survey opt-in. Google requires it on every order confirmation, and these
 * surveys are what build the store rating. Renders Google's own centred dialog, once per order;
 * it shows nothing until Google has approved the merchant account for the programme.
 */
export default function GoogleCustomerReviewsOptIn({ orderId, email }: Props) {
  // The confirmation re-renders when the server check finishes; Google allows one opt-in per page.
  const rendered = useRef(false);

  useEffect(() => {
    if (rendered.current || !orderId || !email) return;
    rendered.current = true;

    window.renderOptIn = () => {
      window.gapi?.load("surveyoptin", () => {
        window.gapi?.surveyoptin.render({
          merchant_id: MERCHANT_ID,
          order_id: orderId,
          email,
          delivery_country: "IN",
          estimated_delivery_date: estimatedDeliveryDate(),
          opt_in_style: "CENTER_DIALOG",
        });
      });
    };

    // A second order without a page reload: Google's script is already here and won't call back.
    if (window.gapi?.load) {
      window.renderOptIn();
      return;
    }

    window.___gcfg = { lang: "en" };
    const script = document.createElement("script");
    script.src = PLATFORM_SCRIPT;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, [orderId, email]);

  return null;
}
