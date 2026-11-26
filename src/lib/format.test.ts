import { describe, expect, it } from "vitest";
import { PRODUCTS, type Product } from "@/data/products";
import {
  formatItemCount,
  formatMeters,
  getCardSpecs,
  getDetailedSpecs,
  getDimensionSummary,
  normalizeSearch,
} from "./format";

const byId = (id: string) => PRODUCTS.find((p) => p.id === id) as Product;

describe("catálogo", () => {
  it("tem 16 produtos com IDs únicos (Tourinho Inflável removido por enquanto)", () => {
    expect(PRODUCTS).toHaveLength(16);
    expect(PRODUCTS.some((p) => p.id === "tourinho-inflavel")).toBe(false);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(16);
  });

  it("não inventa faixa etária e esconde para alimentação", () => {
    for (const p of PRODUCTS) expect(p.ageRange).toBeNull();
    expect(getCardSpecs(byId("pipoca")).some((s) => s.kind === "age")).toBe(false);
    const age = getCardSpecs(byId("castelo-inflavel")).find((s) => s.kind === "age");
    expect(age?.value).toBe("Sob consulta");
  });

  it("só o Tombo Legal tem limite de peso e só o Futebol de Sabão tem paredes", () => {
    expect(PRODUCTS.filter((p) => p.maxWeightKg !== undefined).map((p) => p.id)).toEqual([
      "tombo-legal",
    ]);
    expect(PRODUCTS.filter((p) => p.wallHeightApprox !== undefined).map((p) => p.id)).toEqual([
      "futebol-de-sabao",
    ]);
  });
});

describe("formatação de medidas", () => {
  it("formata metros no padrão brasileiro", () => {
    expect(formatMeters(3.3)).toBe("3,30 m");
    expect(formatMeters(0.9)).toBe("0,90 m");
  });

  it("resume C × L × A apenas com medidas informadas", () => {
    expect(getDimensionSummary(byId("castelo-inflavel"))).toMatchObject({
      label: "C × L × A",
      value: "3,30 × 3,30 × 3,00 m",
    });
    expect(getDimensionSummary(byId("touro-mecanico"))).toMatchObject({
      label: "C × L",
      value: "4,00 × 4,00 m",
    });
    expect(getDimensionSummary(byId("cama-elastica-m"))).toMatchObject({
      label: "Diâmetro",
      value: "3,05 m",
    });
    expect(getDimensionSummary(byId("canhao-de-espuma"))).toBeNull();
    expect(getDimensionSummary(byId("pipoca"))).toBeNull();
  });

  it("futebol de sabão: paredes não viram altura total", () => {
    const specs = getDetailedSpecs(byId("futebol-de-sabao"));
    expect(specs.find((s) => s.label === "Altura")).toBeUndefined();
    expect(specs.find((s) => s.label === "Altura das paredes")?.value).toBe("aprox. 0,90 m");
  });

  it("tombo legal: 80 kg é capacidade, não peso do equipamento", () => {
    const spec = getDetailedSpecs(byId("tombo-legal")).find((s) => s.kind === "weight");
    expect(spec?.label).toBe("Capacidade máxima");
    expect(spec?.value).toBe("até 80 kg");
  });

  it("alimentação mostra a quantidade e nenhuma medida", () => {
    const specs = getCardSpecs(byId("algodao-doce"));
    expect(specs.map((s) => s.kind)).toEqual(["quantity"]);
    expect(specs[0].value).toBe("100 unidades");
  });

  it("canhão de espuma mostra medidas sob consulta", () => {
    const specs = getCardSpecs(byId("canhao-de-espuma"));
    expect(specs[0]).toMatchObject({ kind: "none", value: "Sob consulta" });
  });

  it("conta itens no singular e plural", () => {
    expect(formatItemCount(1)).toBe("1 brinquedo/equipamento");
    expect(formatItemCount(3)).toBe("3 brinquedos/equipamentos");
  });

  it("busca ignora acentos e maiúsculas", () => {
    expect(normalizeSearch("Tobogã")).toBe("toboga");
    expect(normalizeSearch("  CANHÃO ")).toBe("canhao");
  });
});
