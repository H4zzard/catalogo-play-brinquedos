import { normalizeWhatsAppNumber } from "@/lib/whatsapp";

/**
 * Configuração centralizada.
 *
 * WhatsApp comercial que recebe os orçamentos:
 * defina NEXT_PUBLIC_WHATSAPP_ORCAMENTOS no arquivo .env.local (ou nas
 * variáveis de ambiente da hospedagem). Ex.: NEXT_PUBLIC_WHATSAPP_ORCAMENTOS=5581999999999
 *
 * Observação: variáveis NEXT_PUBLIC_ são embutidas no build. Após alterar,
 * reinicie o `npm run dev` ou gere um novo build.
 */
export const WHATSAPP_ORCAMENTOS: string | null = normalizeWhatsAppNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_ORCAMENTOS,
);

export const IS_DEVELOPMENT = process.env.NODE_ENV === "development";

export const SITE = {
  name: "Play Brinquedos",
  title: "Play Brinquedos — Catálogo e Orçamentos",
  description:
    "Escolha brinquedos infláveis e equipamentos de diversão para sua festa e solicite um orçamento pelo WhatsApp.",
} as const;
