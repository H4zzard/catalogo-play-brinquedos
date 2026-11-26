"use client";

import { Check, Maximize2 } from "lucide-react";
import { memo } from "react";
import type { Product } from "@/data/products";
import { getCardSpecs } from "@/lib/format";
import { AddToQuoteButton } from "./AddToQuoteButton";
import { ProductImage } from "./ProductImage";
import { ProductSpecs } from "./ProductSpecs";

interface ProductCardProps {
  product: Product;
  selected: boolean;
  missingImage: boolean;
  priority: boolean;
  onToggle: (id: string) => void;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard = memo(function ProductCard({
  product,
  selected,
  missingImage,
  priority,
  onToggle,
  onOpenDetails,
}: ProductCardProps) {
  const specs = getCardSpecs(product);

  return (
    <article
      aria-label={product.name}
      className={`@container flex w-full min-w-0 flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-card ring-1 transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover ${
        selected ? "ring-2 ring-brand-green/70" : "ring-line"
      }`}
    >
      <button
        type="button"
        onClick={() => onOpenDetails(product)}
        className="group relative block aspect-square w-full overflow-hidden bg-white"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <ProductImage
          product={product}
          missing={missingImage}
          priority={priority}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line transition group-hover:bg-brand-blue group-hover:text-white"
        >
          <Maximize2 className="size-3.5" />
        </span>
        {selected && (
          <span
            aria-hidden="true"
            className="absolute top-2 left-2 grid size-7 animate-pop place-items-center rounded-full bg-brand-green text-white shadow-md"
          >
            <Check strokeWidth={3} className="size-4" />
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-2.5 p-2.5 pt-2 @[170px]:p-3.5 @[170px]:pt-2.5">
        <h2 className="text-[14.5px] leading-snug font-extrabold text-balance break-words hyphens-auto text-ink @[150px]:text-[15px] @[200px]:text-base">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="text-left hover:text-brand-blue"
          >
            {product.name}
          </button>
        </h2>

        <ProductSpecs specs={specs} />

        <div className="mt-auto pt-0.5">
          <AddToQuoteButton
            productName={product.name}
            selected={selected}
            onToggle={() => onToggle(product.id)}
          />
        </div>
      </div>
    </article>
  );
});
