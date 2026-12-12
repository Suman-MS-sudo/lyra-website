import { blogPosts } from "@/lib/data";

type Post = (typeof blogPosts)[number];

/** Blog posts most relevant to each product, best first (2–3 each). */
const BY_PRODUCT: Record<string, string[]> = {
  "push-button-vending-machine": ["manual-vs-automatic-napkin-vending-machine", "solo-vs-duo-vs-quad-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india"],
  "solo-coin-vending-machine": ["upi-vs-coin-vending-machine", "solo-vs-duo-vs-quad-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india"],
  "solo-multi-coin-vending-machine": ["upi-vs-coin-vending-machine", "solo-vs-duo-vs-quad-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india"],
  "solo-rfid-vending-machine": ["solo-vs-duo-vs-quad-napkin-vending-machine", "iot-vending-machine-technology-india", "sanitary-napkin-vending-machine-rental-guide"],
  "solo-qr-vending-machine": ["upi-vs-coin-vending-machine", "iot-vending-machine-technology-india", "manual-vs-automatic-napkin-vending-machine"],
  "solo-wave-vending-machine": ["manual-vs-automatic-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india", "why-every-school-needs-napkin-vending-machine"],
  "solo-wifi-vending-machine": ["iot-vending-machine-technology-india", "solo-vs-duo-vs-quad-napkin-vending-machine", "sanitary-napkin-vending-machine-rental-guide"],
  "solo-ethernet-vending-machine": ["iot-vending-machine-technology-india", "solo-vs-duo-vs-quad-napkin-vending-machine", "sanitary-napkin-vending-machine-rental-guide"],
  "lyra-micro-incinerator": ["napkin-incinerator-vs-sanitary-bin", "solid-waste-management-rules-2016-india-guide", "why-every-school-needs-napkin-vending-machine"],
  "lyra-mini-incinerator": ["napkin-incinerator-vs-sanitary-bin", "solid-waste-management-rules-2016-india-guide", "lnt-manapakkam-case-study"],
  "lyra-maxi-incinerator": ["napkin-incinerator-vs-sanitary-bin", "solid-waste-management-rules-2016-india-guide", "gem-tender-sanitary-napkin-vending-machine-guide"],
  "xl-sanitary-napkin": ["why-every-school-needs-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india", "manual-vs-automatic-napkin-vending-machine"],
  "xxl-sanitary-napkin": ["why-every-school-needs-napkin-vending-machine", "best-sanitary-napkin-vending-machine-india", "upi-vs-coin-vending-machine"],
};

const FALLBACK = ["best-sanitary-napkin-vending-machine-india", "manual-vs-automatic-napkin-vending-machine", "upi-vs-coin-vending-machine"];

export function relatedPosts(productSlug: string): Post[] {
  return (BY_PRODUCT[productSlug] ?? FALLBACK)
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is Post => !!p)
    .slice(0, 3);
}
