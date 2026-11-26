import { Info, MessageCircle, TriangleAlert } from "lucide-react";

interface WhatsAppQuoteProps {
  /** Número comercial configurado em NEXT_PUBLIC_WHATSAPP_ORCAMENTOS. */
  configured: boolean;
  isDevelopment: boolean;
  /** Erro ao tentar enviar sem número configurado. */
  showConfigError: boolean;
  errorCount: number;
}

/**
 * Botão final. A validação e a abertura do link wa.me acontecem no submit do
 * formulário (CartFullscreen). O cliente faz o envio final dentro do WhatsApp.
 */
export function WhatsAppQuote({
  configured,
  isDevelopment,
  showConfigError,
  errorCount,
}: WhatsAppQuoteProps) {
  return (
    <div className="flex flex-col gap-3">
      {!configured && isDevelopment && (
        <div
          role="note"
          className="flex gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-sm leading-snug text-amber-900"
        >
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <p>
            <strong>Aviso de desenvolvimento:</strong> o WhatsApp comercial não está configurado.
            Defina <code className="font-mono font-bold">NEXT_PUBLIC_WHATSAPP_ORCAMENTOS</code> no
            arquivo <code className="font-mono font-bold">.env.local</code> e reinicie o servidor.
          </p>
        </div>
      )}

      <p className="flex items-start gap-2 rounded-2xl bg-brand-yellow-soft p-3.5 text-sm leading-snug text-ink">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-600" />
        Os valores e a disponibilidade serão confirmados pela nossa equipe.
      </p>

      {errorCount > 0 && (
        <p role="alert" className="text-center text-sm font-bold text-brand-red">
          {errorCount === 1
            ? "Falta corrigir 1 campo para continuar."
            : `Faltam corrigir ${errorCount} campos para continuar.`}
        </p>
      )}

      {showConfigError && (
        <p role="alert" className="text-center text-sm font-bold text-brand-red">
          {isDevelopment
            ? "Configure NEXT_PUBLIC_WHATSAPP_ORCAMENTOS para habilitar o envio."
            : "O envio pelo WhatsApp está temporariamente indisponível. Tente novamente mais tarde."}
        </p>
      )}

      <button
        type="submit"
        className="flex min-h-15 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#15803d] px-5 py-3 text-[17px] leading-tight font-extrabold text-white shadow-[0_12px_24px_-10px_rgb(21_128_61/0.7)] transition hover:bg-[#126c34] active:scale-[0.98]"
      >
        <MessageCircle aria-hidden="true" className="size-6 shrink-0" strokeWidth={2.5} />
        Solicitar orçamento pelo WhatsApp
      </button>

      <p className="text-center text-[13px] leading-snug text-muted">
        Abriremos o WhatsApp com a mensagem pronta. O envio final é feito por você.
      </p>
    </div>
  );
}
