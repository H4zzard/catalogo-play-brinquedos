"use client";

import { X } from "lucide-react";
import { getCategoryLabel, type Product } from "@/data/products";
import { useModalDialog } from "@/hooks/useModalDialog";
import { getDetailedSpecs } from "@/lib/format";
import { AddToQuoteButton } from "./AddToQuoteButton";
import { ProductImage } from "./ProductImage";
import { ProductSpecs } from "./ProductSpecs";

interface ProductDetailsProps {
  product: Product | null;
  missingImage: boolean;
  selected: boolean;
  onToggle: (id: string) => void;
  onClose: () => void;
}

/** Visualização completa do produto, sem sair da página. */
export function ProductDetails({
  product,
  missingImage,
  selected,
  onToggle,
  onClose,
}: ProductDetailsProps) {
  const dialogRef = useModalDialog(product !== null, onClose);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="detalhes-titulo"
      className="app-dialog mx-0 mt-auto mb-0 w-full rounded-t-[1.75rem] bg-white shadow-2xl open:animate-sheet-in sm:m-auto sm:w-[min(56rem,calc(100%-3rem))] sm:rounded-[1.75rem]"
      onClick={(e) => {
        // Toque fora do conteúdo (no fundo escurecido) fecha.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {product && (
        <div className="max-h-[92dvh] overflow-y-auto overscroll-contain sm:max-h-[min(88dvh,44rem)]">
          <div className="sticky top-0 z-10 flex justify-center bg-gradient-to-b from-white via-white/90 to-transparent pt-2 sm:hidden">
            <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-slate-200" />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 grid size-11 place-items-center rounded-full bg-white/95 text-ink shadow-md ring-1 ring-line transition hover:bg-slate-100 active:scale-95"
            aria-label="Fechar detalhes"
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          <div className="grid gap-5 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:grid-cols-2 sm:gap-8 sm:p-8">
            <div className="mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl bg-white ring-1 ring-line sm:max-w-none">
              <ProductImage
                product={product}
                missing={missingImage}
                sizes="(min-width: 640px) 420px, 90vw"
                priority
              />
            </div>

            <div className="flex min-w-0 flex-col gap-4 sm:pt-6">
              <div>
                <p className="text-sm font-bold tracking-wide text-brand-blue uppercase">
                  {getCategoryLabel(product.category)}
                </p>
                <h2
                  id="detalhes-titulo"
                  className="mt-1 text-2xl leading-tight font-extrabold text-balance text-ink"
                >
                  {product.name}
                </h2>
              </div>

              <ProductSpecs specs={getDetailedSpecs(product)} variant="details" />

              <p className="text-sm leading-relaxed text-muted">
                Valores e disponibilidade são confirmados pela nossa equipe após a solicitação de
                orçamento.
              </p>

              <div className="mt-auto">
                <AddToQuoteButton
                  productName={product.name}
                  selected={selected}
                  onToggle={() => onToggle(product.id)}
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
