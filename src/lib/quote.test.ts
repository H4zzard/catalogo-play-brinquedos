import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/products";
import { sanitizeIds } from "./cart-store";
import { formatDateBR, getTodayISO, isPastDate } from "./date";
import { formatPhoneBR, isValidPhoneBR } from "./phone";
import { INITIAL_QUOTE_FORM, type QuoteFormData } from "./quote";
import { hasErrors, validateQuote } from "./validation";
import { buildQuoteMessage, buildWhatsAppUrl, normalizeWhatsAppNumber } from "./whatsapp";

const TODAY = "2026-11-26";

const validForm: QuoteFormData = {
  fullName: "Maria  da Silva",
  phone: "(81) 99999-8888",
  eventDate: "2026-12-05",
  startTime: "15:00",
  hours: 4,
  city: "Recife",
  state: "PE",
  address: "",
  paymentMethod: "pix",
};

describe("telefone", () => {
  it("aplica a máscara brasileira progressivamente", () => {
    expect(formatPhoneBR("8")).toBe("(8");
    expect(formatPhoneBR("819")).toBe("(81) 9");
    expect(formatPhoneBR("8133334444")).toBe("(81) 3333-4444");
    expect(formatPhoneBR("81999998888")).toBe("(81) 99999-8888");
    expect(formatPhoneBR("81999998888123")).toBe("(81) 99999-8888");
  });

  it("valida celular e fixo com DDD", () => {
    expect(isValidPhoneBR("(81) 99999-8888")).toBe(true);
    expect(isValidPhoneBR("(81) 3333-4444")).toBe(true);
    expect(isValidPhoneBR("(81) 89999-8888")).toBe(false);
    expect(isValidPhoneBR("(01) 99999-8888")).toBe(false);
    expect(isValidPhoneBR("9999-8888")).toBe(false);
  });
});

describe("datas", () => {
  it("formata DD/MM/AAAA e detecta datas passadas", () => {
    expect(formatDateBR("2026-12-05")).toBe("05/12/2026");
    expect(isPastDate("2026-11-25", TODAY)).toBe(true);
    expect(isPastDate(TODAY, TODAY)).toBe(false);
    expect(getTodayISO(new Date(2026, 0, 9))).toBe("2026-01-09");
  });
});

describe("validação do formulário", () => {
  it("aceita um formulário completo", () => {
    expect(hasErrors(validateQuote(validForm, 2, TODAY))).toBe(false);
  });

  it("exige todos os campos obrigatórios e pelo menos um item", () => {
    const errors = validateQuote(INITIAL_QUOTE_FORM, 0, TODAY);
    expect(Object.keys(errors).sort()).toEqual(
      [
        "city",
        "eventDate",
        "fullName",
        "items",
        "paymentMethod",
        "phone",
        "startTime",
        "state",
      ].sort(),
    );
    expect(errors.address).toBeUndefined();
  });

  it("não aceita data passada, menos de 3 horas, nem nome sem sobrenome", () => {
    const errors = validateQuote(
      { ...validForm, eventDate: "2026-11-01", hours: 2, fullName: "Maria" },
      1,
      TODAY,
    );
    expect(errors.eventDate).toMatch(/passado/);
    expect(errors.hours).toMatch(/mínima/);
    expect(errors.fullName).toBeDefined();
  });
});

describe("mensagem do WhatsApp", () => {
  const items = PRODUCTS.filter((p) => ["castelo-inflavel", "pipoca"].includes(p.id));

  it("segue o modelo, sem preços e sem confirmar reserva", () => {
    const msg = buildQuoteMessage(validForm, items);
    expect(msg).toBe(
      [
        "🎈 *PLAY BRINQUEDOS*",
        "*SOLICITAÇÃO DE ORÇAMENTO*",
        "",
        "👤 *DADOS DO CLIENTE*",
        "Nome: Maria da Silva",
        "WhatsApp: (81) 99999-8888",
        "",
        "🎉 *DADOS DO EVENTO*",
        "Data: 05/12/2026",
        "Horário previsto: 15:00",
        "Duração: 4 horas",
        "Cidade/UF: Recife - PE",
        "",
        "🧸 *BRINQUEDOS SELECIONADOS*",
        "1. Castelo Inflável",
        "2. Pipoca",
        "",
        "💳 *PAGAMENTO PREFERIDO*",
        "Pix",
        "",
        "📋 *TOTAL DE ITENS*",
        "2 brinquedos/equipamentos",
        "",
        "Gostaria de consultar a disponibilidade para essa data e receber um orçamento. Obrigado(a)!",
      ].join("\n"),
    );
    expect(msg).not.toMatch(/R\$|preço|valor|reserva confirmada/i);
  });

  it("inclui o endereço somente quando informado", () => {
    const msg = buildQuoteMessage({ ...validForm, address: "Boa Viagem" }, items);
    expect(msg).toContain("Cidade/UF: Recife - PE\nEndereço: Boa Viagem\n");
  });

  it("gera a URL wa.me com a mensagem codificada", () => {
    const url = buildWhatsAppUrl("5581999998888", "Olá *mundo* & 🎈\nlinha");
    expect(url).toBe(
      `https://wa.me/5581999998888?text=${encodeURIComponent("Olá *mundo* & 🎈\nlinha")}`,
    );
    expect(decodeURIComponent(url.split("text=")[1])).toBe("Olá *mundo* & 🎈\nlinha");
  });

  it("normaliza o número configurado e não inventa número", () => {
    expect(normalizeWhatsAppNumber(undefined)).toBeNull();
    expect(normalizeWhatsAppNumber("")).toBeNull();
    expect(normalizeWhatsAppNumber("abc")).toBeNull();
    expect(normalizeWhatsAppNumber("(81) 99999-8888")).toBe("5581999998888");
    expect(normalizeWhatsAppNumber("+55 81 99999-8888")).toBe("5581999998888");
  });
});

describe("carrinho", () => {
  it("guarda só IDs válidos e sem duplicação", () => {
    const valid = new Set(["a", "b"]);
    expect(sanitizeIds(["a", "a", "x", 3, "b"], valid)).toEqual(["a", "b"]);
    expect(sanitizeIds("lixo", valid)).toEqual([]);
  });
});
