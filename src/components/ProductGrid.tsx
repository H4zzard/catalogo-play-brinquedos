"use client";

import { SearchX } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: readonly Product[];
  missingImageIds: ReadonlySet<string>;
  isSelected: (id: string) => boolean;
  onToggle: (id: string) => void;
  onOpenDetails: (product: Product) => void;
  onClearFilters: () => void;
}

export function ProductGrid({
  products,
  missingImageIds,
  isSelected,
  onToggle,
  onOpenDetails,
  onClearFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line px-6 py-12 text-center">
        <SearchX aria-hidden="true" className="size-10 text-brand-blue/60" />
        <p className="text-lg font-extrabold text-ink">Nenhum brinquedo encontrado</p>
        <p className="max-w-xs text-[15px] text-muted">
          Tente buscar por outro nome ou veja todas as categorias.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-1 h-11 rounded-xl bg-brand-blue px-5 font-extrabold text-white transition hover:bg-brand-blue-dark active:scale-95"
        >
          Ver todos os brinquedos
        </button>
      </div>
    );
  }

  return (
    // 2 colunas iguais no celular (inclusive 320px), 3 em tablet e 4 no desktop.
    <ul className="grid grid-cols-2 gap-[clamp(0.625rem,3vw,1.25rem)] sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.id} className="flex min-w-0">
          <ProductCard
            product={product}
            selected={isSelected(product.id)}
            missingImage={missingImageIds.has(product.id)}
            priority={index < 4}
            onToggle={onToggle}
            onOpenDetails={onOpenDetails}
          />
        </li>
      ))}
    </ul>
  );
}
