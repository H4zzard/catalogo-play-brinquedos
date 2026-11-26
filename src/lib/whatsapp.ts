import type { Product } from "@/data/products";
import { formatDateBR } from "./date";
import { formatItemCount } from "./format";
import { formatPhoneBR, onlyDigits } from "./phone";
import { getPaymentLabel, type QuoteFormData } from "./quote";

/**
 * Normaliza o número configurado em NEXT_PUBLIC_WHATSAPP_ORCAMENTOS.
 * Aceita "+55 (81) 99999-9999", "5581999999999" ou "81999999999"
 * (sem código do país, assume Brasil/55). Retorna null se inválido ou vazio.
 */
export function normalizeWhatsAppNumber(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const digits = onlyDigits(raw);
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) return digits;
  // Outros países: formato internacional E.164 (8 a 15 dígitos).
  if (!digits.startsWith("55") && digits.length >= 8 && digits.length <= 15) return digits;
  return null;
}

export function buildQuoteMessage(data: QuoteFormData, products: readonly Product[]): string {
  const address = data.address.trim();
  const lines: string[] = [
    "🎈 *PLAY BRINQUEDOS*",
    "*SOLICITAÇÃO DE ORÇAMENTO*",
    "",
    "👤 *DADOS DO CLIENTE*",
    `Nome: ${data.fullName.trim().replace(/\s+/g, " ")}`,
    `WhatsApp: ${formatPhoneBR(data.phone)}`,
    "",
    "🎉 *DADOS DO EVENTO*",
    `Data: ${formatDateBR(data.eventDate)}`,
    `Horário previsto: ${data.startTime}`,
    `Duração: ${data.hours} ${data.hours === 1 ? "hora" : "horas"}`,
    `Cidade/UF: ${data.city.trim()} - ${data.state}`,
  ];
  if (address) lines.push(`Endereço: ${address}`);

  lines.push(
    "",
    "🧸 *BRINQUEDOS SELECIONADOS*",
    ...products.map((p, i) => `${i + 1}. ${p.name}`),
    "",
    "💳 *PAGAMENTO PREFERIDO*",
    getPaymentLabel(data.paymentMethod),
    "",
    "📋 *TOTAL DE ITENS*",
    formatItemCount(products.length),
    "",
    "Gostaria de consultar a disponibilidade para essa data e receber um orçamento. Obrigado(a)!",
  );
  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
