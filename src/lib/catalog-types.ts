import type { ProductCategory } from "@/lib/pricing";

/** Client-safe product summary (no long descriptions). Built on the server by lib/catalog.ts. */
export type CatalogItem = {
  slug: string;
  name: string;
  fullName: string;
  code: string;
  category: ProductCategory;
  price: number;
  badge: string;
  popular: boolean;
  tagline: string;
  image: string;
  highlights: string[];
  payment?: string;
  connectivity?: string;
  iot: boolean;
  /** Cabinet sizes this model is sold in, e.g. "Solo 25 · Duo 50 · Quad 100 napkins"; only set when there is a choice. */
  cabinets?: string;
  /** Cabinet of this exact item (Solo 25, Duo 50, Quad 100 napkins); only on models sold in more than one size. */
  cabinet?: "Solo" | "Duo" | "Quad";
  capacity?: number;
  /** Slug of the Solo model this item is a size of. */
  family?: string;
};

export const CABINET_ORDER = ["Solo", "Duo", "Quad"] as const;
export type Cabinet = (typeof CABINET_ORDER)[number];
export const CABINET_NOTE: Record<Cabinet, string> = { Solo: "25 napkins · 1 motor", Duo: "50 napkins · 2 motors", Quad: "100 napkins · 4 motors" };

export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  "vending-machine": "Vending machines",
  incinerator: "Incinerators",
  napkin: "Refill napkins",
};
