"use client";

import { useCallback, useDeferredValue, useMemo, useRef, useState } from "react";
import { CATEGORIES, type CategoryId, type Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { getTodayISO } from "@/lib/date";
import { normalizeSearch } from "@/lib/format";
import { INITIAL_QUOTE_FORM, type QuoteFormData } from "@/lib/quote";
import { CartFullscreen } from "./cart/CartFullscreen";
import { CategoryFilter, SearchBar } from "./CatalogToolbar";
import { FloatingCartButton } from "./FloatingCartButton";
import { Header } from "./Header";
import { ProductDetails } from "./ProductDetails";
import { ProductGrid } from "./ProductGrid";

interface CatalogAppProps {
  products: readonly Product[];
  missingImageIds: string[];
}

export function CatalogApp({ products, missingImageIds }: CatalogAppProps) {
  const cart = useCart(products);
  const missing = useMemo(() => new Set(missingImageIds), [missingImageIds]);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "todos">("todos");
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [todayISO, setTodayISO] = useState("");
  const [announcement, setAnnouncement] = useState("");
  // Dados do formulário ficam aqui (somente em memória): sobrevivem ao abrir/fechar o carrinho.
  const [form, setForm] = useState<QuoteFormData>(INITIAL_QUOTE_FORM);
  const cartButtonRef = useRef<HTMLButtonElement>(null);

  const deferredQuery = useDeferredValue(query);

  const categories = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        ...c,
        count: products.filter((p) => p.category === c.id).length,
      })).filter((c) => c.count > 0),
    [products],
  );

  const visibleProducts = useMemo(() => {
    const q = normalizeSearch(deferredQuery);
    return products.filter(
      (p) =>
        (category === "todos" || p.category === category) &&
        (!q || normalizeSearch(p.name).includes(q)),
    );
  }, [products, category, deferredQuery]);

  const { toggle, isSelected } = cart;
  const handleToggle = useCallback(
    (id: string) => {
      const product = products.find((p) => p.id === id);
      const wasSelected = isSelected(id);
      toggle(id);
      if (product) {
        setAnnouncement(
          wasSelected
            ? `${product.name} removido do orçamento.`
            : `${product.name} adicionado ao orçamento.`,
        );
      }
    },
    [products, toggle, isSelected],
  );

  const openDetails = useCallback((product: Product) => setDetailsId(product.id), []);
  const closeDetails = useCallback(() => setDetailsId(null), []);
  const openCart = () => {
    setTodayISO(getTodayISO());
    setCartOpen(true);
  };
  const closeCart = useCallback(() => setCartOpen(false), []);

  const clearFilters = () => {
    setQuery("");
    setCategory("todos");
  };

  const detailsProduct = detailsId ? (products.find((p) => p.id === detailsId) ?? null) : null;

  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-6xl px-3 pb-10 min-[360px]:px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 pt-4 pb-5">
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter
            categories={categories}
            value={category}
            total={products.length}
            onChange={setCategory}
          />
        </div>

        <h2 className="sr-only">Brinquedos</h2>
        <p className="mb-3 px-1 text-sm font-semibold text-muted" aria-live="polite">
          {visibleProducts.length === products.length
            ? `${products.length} opções para a sua festa`
            : `${visibleProducts.length} ${visibleProducts.length === 1 ? "resultado" : "resultados"}`}
        </p>

        <ProductGrid
          products={visibleProducts}
          missingImageIds={missing}
          isSelected={isSelected}
          onToggle={handleToggle}
          onOpenDetails={openDetails}
          onClearFilters={clearFilters}
        />
      </main>

      <footer className="border-t border-line px-4 pt-6 pb-[calc(7rem+env(safe-area-inset-bottom))] text-center text-sm text-muted">
        <p className="font-bold text-ink">Play Brinquedos</p>
        <p className="mt-1">Locação de brinquedos para festas e eventos.</p>
        <p className="mt-1">Valores e disponibilidade são confirmados pela nossa equipe.</p>
      </footer>

      <FloatingCartButton ref={cartButtonRef} count={cart.count} onClick={openCart} />

      <ProductDetails
        product={detailsProduct}
        missingImage={detailsProduct ? missing.has(detailsProduct.id) : false}
        selected={detailsProduct ? isSelected(detailsProduct.id) : false}
        onToggle={handleToggle}
        onClose={closeDetails}
      />

      <CartFullscreen
        open={cartOpen}
        items={cart.items}
        missingImageIds={missing}
        form={form}
        todayISO={todayISO}
        onFormChange={setForm}
        onRemove={cart.remove}
        onClose={closeCart}
        returnFocusRef={cartButtonRef}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
