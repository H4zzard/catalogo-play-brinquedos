"use client";

import { ShoppingCart } from "lucide-react";
import type { Ref } from "react";

interface FloatingCartButtonProps {
  count: number;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Carrinho flutuante: sempre visível.
 * - 0 itens: botão circular com ícone.
 * - 1+ itens: expande para cápsula "Ver orçamento" com contador.
 * A expansão é feita em CSS (grid 0fr → 1fr), sem deslocar a página.
 */
export function FloatingCartButton({ count, onClick, ref }: FloatingCartButtonProps) {
  const expanded = count > 0;
  const label =
    count === 0
      ? "Abrir orçamento. Nenhum brinquedo selecionado"
      : `Ver orçamento. ${count} ${count === 1 ? "brinquedo selecionado" : "brinquedos selecionados"}`;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-haspopup="dialog"
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex h-16 items-center rounded-full bg-brand-blue text-white shadow-float ring-4 ring-white transition-[background-color,transform] duration-200 hover:bg-brand-blue-dark active:scale-95 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]"
    >
      <span className="relative grid size-16 shrink-0 place-items-center">
        <ShoppingCart aria-hidden="true" className="size-7" strokeWidth={2.25} />
        {expanded && (
          <span
            key={count}
            aria-hidden="true"
            className="absolute top-2 right-1.5 grid h-6 min-w-6 animate-pop place-items-center rounded-full bg-brand-red px-1.5 text-xs font-extrabold text-white ring-2 ring-brand-blue"
          >
            {count}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="grid transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{ gridTemplateColumns: expanded ? "1fr" : "0fr" }}
      >
        <span className="overflow-hidden">
          <span
            className={`block pr-6 text-base font-extrabold whitespace-nowrap transition-opacity duration-200 ${
              expanded ? "opacity-100 delay-100" : "opacity-0"
            }`}
          >
            Ver orçamento
          </span>
        </span>
      </span>
    </button>
  );
}
