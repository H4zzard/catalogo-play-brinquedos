"use client";

import { ArrowLeft, Plus, ShoppingCart, Sparkles } from "lucide-react";
import { useState, type FormEvent, type RefObject } from "react";
import { IS_DEVELOPMENT, WHATSAPP_ORCAMENTOS } from "@/config/site";
import type { Product } from "@/data/products";
import { useModalDialog } from "@/hooks/useModalDialog";
import { formatItemCount } from "@/lib/format";
import { FIELD_ORDER, type QuoteErrors, type QuoteField, type QuoteFormData } from "@/lib/quote";
import { hasErrors, validateField, validateQuote } from "@/lib/validation";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Confetti } from "../Decorations";
import { EventForm } from "../form/EventForm";
import { SelectedProduct } from "./SelectedProduct";
import { WhatsAppQuote } from "./WhatsAppQuote";

interface CartFullscreenProps {
  open: boolean;
  items: readonly Product[];
  missingImageIds: ReadonlySet<string>;
  form: QuoteFormData;
  todayISO: string;
  onFormChange: (next: QuoteFormData) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLElement | null>;
}

/**
 * Tela cheia do orçamento (100% da largura e 100dvh), sem trocar de URL.
 * Usa <dialog> modal: foco preso, fundo inerte e rolagem independente.
 */
export function CartFullscreen({
  open,
  items,
  missingImageIds,
  form,
  todayISO,
  onFormChange,
  onRemove,
  onClose,
  returnFocusRef,
}: CartFullscreenProps) {
  const dialogRef = useModalDialog(open, onClose, { returnFocusRef });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [showConfigError, setShowConfigError] = useState(false);

  const count = items.length;
  const fieldErrorCount = FIELD_ORDER.filter((f) => errors[f]).length;

  const updateField = <K extends QuoteField>(field: K, value: QuoteFormData[K]) => {
    const next = { ...form, [field]: value };
    onFormChange(next);
    // Depois de mostrar um erro, revalida enquanto o cliente corrige.
    if (errors[field] || submitted) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next, todayISO) }));
    }
  };

  const handleBlur = (field: QuoteField) => {
    const value = form[field];
    const filled = typeof value === "string" ? value.trim() !== "" : true;
    if (!filled && !submitted) return; // não acusa erro só por passar pelo campo
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form, todayISO) }));
  };

  const handleRemove = (id: string, index: number) => {
    onRemove(id);
    // Mantém o foco num lugar útil depois de remover.
    requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const next =
        dialog.querySelector<HTMLElement>(`[data-remove-index="${index}"]`) ??
        dialog.querySelector<HTMLElement>(`[data-remove-index="${index - 1}"]`) ??
        dialog.querySelector<HTMLElement>("#explorar-brinquedos");
      next?.focus();
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setShowConfigError(false);

    const nextErrors = validateQuote(form, count, todayISO);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      const first = FIELD_ORDER.find((f) => nextErrors[f]);
      if (first) {
        const el = document.getElementById(first);
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return;
    }

    if (!WHATSAPP_ORCAMENTOS) {
      setShowConfigError(true);
      if (IS_DEVELOPMENT) {
        console.warn(
          "[Play Brinquedos] Defina NEXT_PUBLIC_WHATSAPP_ORCAMENTOS em .env.local para habilitar o envio.",
        );
      }
      return;
    }

    const message = buildQuoteMessage(form, items);
    window.open(buildWhatsAppUrl(WHATSAPP_ORCAMENTOS, message), "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="carrinho-titulo"
      className="app-dialog app-dialog-fullscreen fixed inset-0 m-0 h-dvh w-full bg-[#f6f8fc] open:animate-screen-in"
    >
      <div className="flex h-full flex-col">
        {/* Cabeçalho da tela */}
        <header className="relative z-10 shrink-0 border-b border-line bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
          <div className="mx-auto grid h-16 max-w-2xl grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 sm:px-4">
            <button
              type="button"
              onClick={onClose}
              aria-label="Voltar ao catálogo"
              className="flex h-11 min-w-11 items-center gap-1 justify-self-start rounded-xl px-2.5 font-bold text-brand-blue transition hover:bg-brand-blue-soft active:scale-95 min-[360px]:pr-3 min-[360px]:pl-2"
            >
              <ArrowLeft aria-hidden="true" className="size-6 shrink-0" />
              <span aria-hidden="true" className="hidden min-[360px]:inline">
                Voltar
              </span>
            </button>
            <h2
              id="carrinho-titulo"
              className="text-center text-lg font-extrabold whitespace-nowrap text-ink"
            >
              Seu orçamento
            </h2>
            <span
              className="justify-self-end pr-2 text-sm font-bold whitespace-nowrap text-muted"
              aria-live="polite"
            >
              {count === 0 ? "" : `${count} ${count === 1 ? "item" : "itens"}`}
            </span>
          </div>
        </header>

        {/* Conteúdo com rolagem própria */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto max-w-2xl px-4 pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-6">
            {count === 0 ? (
              <EmptyCart onExplore={onClose} />
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                <section aria-labelledby="itens-titulo" className="flex flex-col gap-3">
                  <div className="flex items-end justify-between gap-3">
                    <h3 id="itens-titulo" className="text-lg font-extrabold text-ink">
                      Brinquedos selecionados
                    </h3>
                    <span className="rounded-full bg-brand-blue-soft px-3 py-1 text-sm font-extrabold whitespace-nowrap text-brand-blue">
                      {formatItemCount(count)}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {items.map((product, index) => (
                      <SelectedProduct
                        key={product.id}
                        product={product}
                        index={index}
                        missingImage={missingImageIds.has(product.id)}
                        onRemove={handleRemove}
                      />
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand-blue/30 font-bold text-brand-blue transition hover:border-brand-blue hover:bg-brand-blue-soft active:scale-[0.98]"
                  >
                    <Plus aria-hidden="true" className="size-5" strokeWidth={2.5} />
                    Adicionar mais brinquedos
                  </button>
                </section>

                <EventForm
                  data={form}
                  errors={errors}
                  todayISO={todayISO}
                  onChange={updateField}
                  onBlur={handleBlur}
                />

                <WhatsAppQuote
                  configured={Boolean(WHATSAPP_ORCAMENTOS)}
                  isDevelopment={IS_DEVELOPMENT}
                  showConfigError={showConfigError}
                  errorCount={submitted ? fieldErrorCount : 0}
                />
              </form>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

function EmptyCart({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative isolate flex flex-col items-center overflow-hidden rounded-3xl bg-white px-6 py-14 text-center shadow-card ring-1 ring-line">
      <Confetti className="absolute inset-0 -z-10 opacity-30" />
      <div className="relative grid size-28 place-items-center rounded-full bg-brand-blue-soft">
        <ShoppingCart aria-hidden="true" className="size-12 text-brand-blue" strokeWidth={1.75} />
        <Sparkles
          aria-hidden="true"
          className="absolute -top-1 -right-1 size-8 text-brand-yellow drop-shadow-sm"
        />
      </div>
      <p className="mt-6 text-xl font-extrabold text-ink">Seu orçamento está vazio</p>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
        Escolha os brinquedos que combinam com a sua festa e volte aqui para pedir o orçamento.
      </p>
      <button
        id="explorar-brinquedos"
        type="button"
        onClick={onExplore}
        className="mt-7 h-13 rounded-2xl bg-brand-blue px-7 text-base font-extrabold text-white shadow-[0_10px_20px_-10px_rgb(29_95_214/0.8)] transition hover:bg-brand-blue-dark active:scale-95"
      >
        Explorar brinquedos
      </button>
    </div>
  );
}
