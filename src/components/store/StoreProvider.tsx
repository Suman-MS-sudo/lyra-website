"use client";

import { createContext, useContext, useMemo } from "react";
import type { CatalogItem } from "@/lib/catalog-types";

type Store = { catalog: CatalogItem[]; variants: CatalogItem[]; all: CatalogItem[]; bySlug: Map<string, CatalogItem> };

const StoreContext = createContext<Store>({ catalog: [], variants: [], all: [], bySlug: new Map() });

/**
 * Makes the slim product catalogue available to every client component (cart, search, drawer).
 * `catalog` is one card per model (Solo cabinets); `variants` are the Duo (50) and Quad (100)
 * cabinets; `all` is both, each Duo/Quad placed after its Solo model.
 */
export default function StoreProvider({
  catalog,
  variants = [],
  children,
}: {
  catalog: CatalogItem[];
  variants?: CatalogItem[];
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => {
      const all = catalog.flatMap((p) => [p, ...variants.filter((v) => v.family === p.slug)]);
      return { catalog, variants, all, bySlug: new Map(all.map((p) => [p.slug, p])) };
    },
    [catalog, variants],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useCatalog() {
  return useContext(StoreContext);
}
