"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { PRODUCT_IDS, type Product } from "@/data/products";
import { cartStore } from "@/lib/cart-store";

cartStore.configure(PRODUCT_IDS);

export function useCart(products: readonly Product[]) {
  const ids = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const items = useMemo(() => {
    const byId = new Map(products.map((p) => [p.id, p]));
    return ids.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));
  }, [ids, products]);

  const selected = useMemo(() => new Set(ids), [ids]);
  const isSelected = useCallback((id: string) => selected.has(id), [selected]);

  return {
    items,
    count: items.length,
    isSelected,
    add: cartStore.add,
    remove: cartStore.remove,
    toggle: cartStore.toggle,
  };
}
