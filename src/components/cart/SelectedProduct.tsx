"use client";

import { Trash2 } from "lucide-react";
import type { Product } from "@/data/products";
import { getAgeSpec, getCompactSpecLine } from "@/lib/format";
import { ProductImage } from "../ProductImage";

interface SelectedProductProps {
  product: Product;
  index: number;
  missingImage: boolean;
  onRemove: (id: string, index: number) => void;
}

export function SelectedProduct({ product, index, missingImage, onRemove }: SelectedProductProps) {
  const specLine = getCompactSpecLine(product);
  const age = getAgeSpec(product);
  return (
    <li className="flex animate-fade-in items-center gap-3 rounded-2xl bg-white p-2.5 pr-2 shadow-card ring-1 ring-line">
      <div className="size-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-line">
        <ProductImage product={product} missing={missingImage} sizes="80px" compact />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[15px] leading-snug font-extrabold break-words text-ink">
          {product.name}
        </p>
        {specLine && <p className="mt-0.5 text-[13px] leading-snug text-muted">{specLine}</p>}
        {age && (
          <p className="text-[13px] leading-snug text-muted">
            {age.label}: {age.value.toLowerCase() === "sob consulta" ? "sob consulta" : age.value}
          </p>
        )}
      </div>
      <button
        type="button"
        data-remove-index={index}
        onClick={() => onRemove(product.id, index)}
        className="grid size-11 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-brand-red-soft hover:text-brand-red active:scale-95"
        aria-label={`Remover ${product.name} do orçamento`}
      >
        <Trash2 aria-hidden="true" className="size-5" />
      </button>
    </li>
  );
}
