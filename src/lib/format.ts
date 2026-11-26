import type { Product } from "@/data/products";

const metersFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 3.3 → "3,30 m" */
export function formatMeters(value: number): string {
  return `${metersFormatter.format(value)} m`;
}

/** 3.3 → "3,30" (sem unidade) */
function formatNumber(value: number): string {
  return metersFormatter.format(value);
}

export type SpecKind = "dimensions" | "diameter" | "wall" | "weight" | "quantity" | "age" | "none";

export interface ProductSpec {
  kind: SpecKind;
  /** Rótulo curto, ex.: "C × L × A" */
  label: string;
  /** Valor exibido, ex.: "3,30 × 3,30 × 3,00 m" */
  value: string;
  /** Versão por extenso, para leitores de tela e tooltip. */
  description: string;
}

/**
 * Resumo compacto das medidas, ex.: C × L × A → "3,30 × 3,30 × 3,00 m".
 * Só usa as medidas informadas; nunca completa com valores inventados.
 */
export function getDimensionSummary(product: Product): ProductSpec | null {
  const d = product.dimensions;
  if (!d) return null;

  if (d.diameter !== undefined) {
    return {
      kind: "diameter",
      label: "Diâmetro",
      value: formatMeters(d.diameter),
      description: `Diâmetro: ${formatMeters(d.diameter)}`,
    };
  }

  const parts: { short: string; long: string; value: number }[] = [];
  if (d.length !== undefined) parts.push({ short: "C", long: "Comprimento", value: d.length });
  if (d.width !== undefined) parts.push({ short: "L", long: "Largura", value: d.width });
  if (d.height !== undefined) parts.push({ short: "A", long: "Altura", value: d.height });
  if (parts.length === 0) return null;

  return {
    kind: "dimensions",
    label: parts.map((p) => p.short).join(" × "),
    value: `${parts.map((p) => formatNumber(p.value)).join(" × ")} m`,
    description: parts.map((p) => `${p.long}: ${formatMeters(p.value)}`).join(", "),
  };
}

export function getAgeSpec(product: Product): ProductSpec | null {
  if (!product.showAgeRange) return null;
  const value = product.ageRange?.trim() ? product.ageRange.trim() : "Sob consulta";
  return {
    kind: "age",
    label: "Faixa etária",
    value,
    description: `Faixa etária: ${value.toLowerCase() === "sob consulta" ? "sob consulta" : value}`,
  };
}

/** Informações especiais (paredes, peso suportado, quantidade). */
export function getSpecialSpecs(product: Product): ProductSpec[] {
  const specs: ProductSpec[] = [];
  if (product.wallHeightApprox !== undefined) {
    const v = `aprox. ${formatMeters(product.wallHeightApprox)}`;
    specs.push({
      kind: "wall",
      label: "Paredes",
      value: v,
      description: `Altura das paredes: ${v}`,
    });
  }
  if (product.maxWeightKg !== undefined) {
    const v = `até ${product.maxWeightKg} kg`;
    specs.push({
      kind: "weight",
      label: "Peso suportado",
      value: v,
      description: `Capacidade máxima: limite de peso suportado ${v}`,
    });
  }
  if (product.quantityUnits !== undefined) {
    const v = `${product.quantityUnits} unidades`;
    specs.push({
      kind: "quantity",
      label: "Quantidade",
      value: v,
      description: `Quantidade informada: ${v}`,
    });
  }
  return specs;
}

/** Informações compactas exibidas no card e na lista do carrinho. */
export function getCardSpecs(product: Product): ProductSpec[] {
  const specs: ProductSpec[] = [];
  const dims = getDimensionSummary(product);
  if (dims) specs.push(dims);
  specs.push(...getSpecialSpecs(product));

  if (!dims && product.quantityUnits === undefined) {
    specs.push({
      kind: "none",
      label: "Medidas",
      value: "Sob consulta",
      description: "Medidas: sob consulta",
    });
  }

  const age = getAgeSpec(product);
  if (age) specs.push(age);
  return specs;
}

/** Ficha completa: cada medida em uma linha, por extenso. */
export function getDetailedSpecs(product: Product): ProductSpec[] {
  const d = product.dimensions ?? {};
  const specs: ProductSpec[] = [];
  const add = (label: string, value: number | undefined) => {
    if (value === undefined) return;
    specs.push({
      kind: label === "Diâmetro" ? "diameter" : "dimensions",
      label,
      value: formatMeters(value),
      description: `${label}: ${formatMeters(value)}`,
    });
  };
  add("Comprimento", d.length);
  add("Largura", d.width);
  add("Altura", d.height);
  add("Diâmetro", d.diameter);

  const special = getSpecialSpecs(product).map((s) =>
    s.kind === "wall"
      ? { ...s, label: "Altura das paredes" }
      : s.kind === "weight"
        ? { ...s, label: "Capacidade máxima" }
        : s,
  );
  specs.push(...special);

  if (specs.length === 0) {
    specs.push({
      kind: "none",
      label: "Medidas",
      value: "Sob consulta",
      description: "Medidas: sob consulta",
    });
  }

  const age = getAgeSpec(product);
  if (age) specs.push(age);
  return specs;
}

/** Texto de uma linha para a lista do carrinho. */
export function getCompactSpecLine(product: Product): string {
  return getCardSpecs(product)
    .filter((s) => s.kind !== "age")
    .map((s) => (s.kind === "dimensions" ? s.value : `${s.label}: ${s.value}`))
    .join(" · ");
}

/** 1 → "1 brinquedo/equipamento"; 3 → "3 brinquedos/equipamentos" */
export function formatItemCount(count: number): string {
  return count === 1 ? "1 brinquedo/equipamento" : `${count} brinquedos/equipamentos`;
}

/** Normaliza texto para busca: minúsculas e sem acentos. */
export function normalizeSearch(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}
