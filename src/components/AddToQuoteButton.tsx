"use client";

import { Check, Plus, X } from "lucide-react";

interface AddToQuoteButtonProps {
  productName: string;
  selected: boolean;
  onToggle: () => void;
  size?: "md" | "lg";
}

/**
 * Botão "Adicionar" / "Adicionado".
 * Tocar novamente remove o item (nunca duplica).
 */
export function AddToQuoteButton({
  productName,
  selected,
  onToggle,
  size = "md",
}: AddToQuoteButtonProps) {
  const height = size === "lg" ? "h-13 text-base" : "h-11 text-[13.5px] @[150px]:text-sm";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        selected
          ? `Adicionado. Remover ${productName} do orçamento`
          : `Adicionar ${productName} ao orçamento`
      }
      className={`group/btn flex w-full min-w-0 items-center justify-center gap-1.5 rounded-xl px-2 font-extrabold transition duration-200 active:scale-[0.97] ${height} ${
        selected
          ? "bg-brand-green-soft text-brand-green ring-1 ring-brand-green/30 ring-inset hover:bg-brand-red-soft hover:text-brand-red hover:ring-brand-red/30"
          : "bg-brand-blue text-white shadow-[0_6px_14px_-6px_rgb(29_95_214/0.7)] hover:bg-brand-blue-dark"
      }`}
    >
      {selected ? (
        <>
          <Check aria-hidden="true" strokeWidth={3} className="size-4 shrink-0 animate-pop" />
          <span className="truncate">Adicionado</span>
          <X aria-hidden="true" className="hidden size-3.5 shrink-0 opacity-60 @[140px]:block" />
        </>
      ) : (
        <>
          <Plus aria-hidden="true" strokeWidth={3} className="size-4 shrink-0" />
          <span className="truncate">Adicionar</span>
        </>
      )}
    </button>
  );
}
