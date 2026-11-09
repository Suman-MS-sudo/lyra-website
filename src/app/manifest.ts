import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lyra Enterprises — Vending Machines & Incinerators",
    short_name: "Lyra Enterprises",
    description:
      "India's #1 manufacturer of sanitary napkin vending machines and incinerators. Coin, UPI, WiFi and IoT models for schools, hospitals and offices.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    lang: "en-IN",
    categories: ["business", "shopping"],
    icons: [
      { src: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/images/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
