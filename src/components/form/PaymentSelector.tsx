"use client";

import { Banknote, Check, CreditCard, QrCode, WalletCards, type LucideIcon } from "lucide-react";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/lib/quote";
import { FieldError } from "./FormField";

const ICONS: Record<PaymentMethodId, LucideIcon> = {
  pix: QrCode,
  credito: CreditCard,
  debito: WalletCards,
  dinheiro: Banknote,
};

interface PaymentSelectorProps {
  value: PaymentMethodId | "";
  error?: string;
  onChange: (value: PaymentMethodId) => void;
}

/**
 * Seleção da forma de pagamento PREFERIDA.
 * Apenas informativa: não realiza cobrança nem confirma condições comerciais.
 */
export function PaymentSelector({ value, error, onChange }: PaymentSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <div
        role="radiogroup"
        aria-label="Forma de pagamento preferida"
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "paymentMethod-erro" : "pagamento-nota"}
        className="grid grid-cols-2 gap-2.5"
      >
        {PAYMENT_METHODS.map((method, index) => {
          const Icon = ICONS[method.id];
          const checked = value === method.id;
          return (
            <label
              key={method.id}
              className={`relative flex min-h-[4.75rem] min-w-0 cursor-pointer flex-col items-start justify-center gap-1.5 rounded-2xl border-2 p-3 transition active:scale-[0.98] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-blue/25 ${
                checked
                  ? "border-brand-blue bg-brand-blue-soft"
                  : error
                    ? "border-brand-red/50 bg-white"
                    : "border-slate-200 bg-white hover:border-brand-blue/40"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                id={index === 0 ? "paymentMethod" : undefined}
                value={method.id}
                checked={checked}
                onChange={() => onChange(method.id)}
                className="sr-only"
              />
              <Icon
                aria-hidden="true"
                className={`size-6 ${checked ? "text-brand-blue" : "text-muted"}`}
              />
              <span className="text-[14.5px] leading-tight font-bold text-ink">{method.label}</span>
              <span
                aria-hidden="true"
                className={`absolute top-2.5 right-2.5 grid size-5 place-items-center rounded-full border-2 transition ${
                  checked ? "border-brand-blue bg-brand-blue text-white" : "border-slate-300"
                }`}
              >
                {checked && <Check className="size-3" strokeWidth={4} />}
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id="paymentMethod-erro" message={error} />
      <p id="pagamento-nota" className="text-sm leading-snug text-muted">
        A forma de pagamento é apenas uma preferência: nada é cobrado agora.
      </p>
    </div>
  );
}
