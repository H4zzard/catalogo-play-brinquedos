import { getTodayISO, isPastDate, isValidISODate, isValidTime } from "./date";
import { isValidPhoneBR } from "./phone";
import {
  BRAZIL_STATES,
  MAX_HOURS,
  MIN_HOURS,
  PAYMENT_METHODS,
  type QuoteErrors,
  type QuoteField,
  type QuoteFormData,
} from "./quote";

export function validateField(
  field: QuoteField,
  data: QuoteFormData,
  todayISO: string = getTodayISO(),
): string | undefined {
  switch (field) {
    case "fullName": {
      const name = data.fullName.trim().replace(/\s+/g, " ");
      if (!name) return "Informe seu nome completo.";
      if (name.length < 5 || !name.includes(" ")) return "Informe nome e sobrenome.";
      return undefined;
    }
    case "phone":
      if (!data.phone.trim()) return "Informe seu WhatsApp com DDD.";
      if (!isValidPhoneBR(data.phone)) return "Confira o número. Ex.: (81) 99999-9999.";
      return undefined;
    case "eventDate":
      if (!data.eventDate) return "Escolha a data do evento.";
      if (!isValidISODate(data.eventDate)) return "Data inválida.";
      if (isPastDate(data.eventDate, todayISO)) return "A data não pode estar no passado.";
      return undefined;
    case "startTime":
      if (!data.startTime) return "Informe o horário de início.";
      if (!isValidTime(data.startTime)) return "Horário inválido.";
      return undefined;
    case "hours":
      if (!Number.isInteger(data.hours) || data.hours < MIN_HOURS)
        return `A duração mínima é de ${MIN_HOURS} horas.`;
      if (data.hours > MAX_HOURS) return `Máximo de ${MAX_HOURS} horas.`;
      return undefined;
    case "city":
      if (data.city.trim().length < 2) return "Informe a cidade do evento.";
      return undefined;
    case "state":
      if (!(BRAZIL_STATES as readonly string[]).includes(data.state)) return "Selecione o estado.";
      return undefined;
    case "address":
      return undefined; // opcional
    case "paymentMethod":
      if (!PAYMENT_METHODS.some((m) => m.id === data.paymentMethod))
        return "Escolha a forma de pagamento preferida.";
      return undefined;
  }
}

export function validateQuote(
  data: QuoteFormData,
  itemCount: number,
  todayISO: string = getTodayISO(),
): QuoteErrors {
  const errors: QuoteErrors = {};
  if (itemCount < 1) errors.items = "Adicione pelo menos um brinquedo ao orçamento.";
  (Object.keys(data) as QuoteField[]).forEach((field) => {
    const message = validateField(field, data, todayISO);
    if (message) errors[field] = message;
  });
  return errors;
}

export function hasErrors(errors: QuoteErrors): boolean {
  return Object.values(errors).some(Boolean);
}
