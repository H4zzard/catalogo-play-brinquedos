/** Tipos e constantes do formulário de orçamento. */

export type PaymentMethodId = "pix" | "credito" | "debito" | "dinheiro";

export const PAYMENT_METHODS: readonly { id: PaymentMethodId; label: string }[] = [
  { id: "pix", label: "Pix" },
  { id: "credito", label: "Cartão de crédito" },
  { id: "debito", label: "Cartão de débito" },
  { id: "dinheiro", label: "Dinheiro à vista" },
];

export function getPaymentLabel(id: PaymentMethodId | ""): string {
  return PAYMENT_METHODS.find((m) => m.id === id)?.label ?? "";
}

export const MIN_HOURS = 3;
/** Limite técnico do seletor (um dia). Não é regra comercial. */
export const MAX_HOURS = 24;

export const BRAZIL_STATES = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const;

export interface QuoteFormData {
  fullName: string;
  phone: string;
  eventDate: string;
  startTime: string;
  hours: number;
  city: string;
  state: string;
  address: string;
  paymentMethod: PaymentMethodId | "";
}

export const INITIAL_QUOTE_FORM: QuoteFormData = {
  fullName: "",
  phone: "",
  eventDate: "",
  startTime: "",
  hours: MIN_HOURS,
  city: "",
  state: "",
  address: "",
  paymentMethod: "",
};

export type QuoteField = keyof QuoteFormData;
export type QuoteErrors = Partial<Record<QuoteField | "items", string>>;

/** Ordem visual dos campos, usada para focar o primeiro erro. */
export const FIELD_ORDER: readonly QuoteField[] = [
  "fullName",
  "phone",
  "eventDate",
  "startTime",
  "hours",
  "city",
  "state",
  "address",
  "paymentMethod",
];
