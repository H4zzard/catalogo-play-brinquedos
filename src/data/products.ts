/**
 * Catálogo da Play Brinquedos.
 *
 * Regras de manutenção:
 * - Todas as medidas estão em METROS. Informe apenas o que foi confirmado.
 * - Campos ausentes NÃO são exibidos (nada de medidas inventadas).
 * - `ageRange`: deixe `null` enquanto a faixa etária não estiver confirmada.
 *   O site exibirá "Faixa etária: sob consulta". Quando confirmar, preencha,
 *   por exemplo: ageRange: "3 a 10 anos".
 * - Foto: salve o original em imagens/ e rode `npm run imagens`, que gera
 *   public/produtos/<id>-400.webp e <id>-800.webp. Se a foto não existir,
 *   o card mostra um placeholder neutro indicando o arquivo pendente.
 * - Não há preços em nenhum lugar do projeto, por decisão comercial.
 */

export type CategoryId =
  | "inflaveis"
  | "tobogas"
  | "camas-elasticas"
  | "piscinas-de-bolinhas"
  | "jogos-interativos"
  | "equipamentos-de-diversao"
  | "alimentacao";

export interface Category {
  id: CategoryId;
  label: string;
}

/** Ordem em que as categorias aparecem nos filtros. */
export const CATEGORIES: readonly Category[] = [
  { id: "inflaveis", label: "Infláveis" },
  { id: "tobogas", label: "Tobogãs" },
  { id: "camas-elasticas", label: "Camas elásticas" },
  { id: "piscinas-de-bolinhas", label: "Piscinas de bolinhas" },
  { id: "jogos-interativos", label: "Jogos interativos" },
  { id: "equipamentos-de-diversao", label: "Equipamentos de diversão" },
  { id: "alimentacao", label: "Alimentação" },
];

export interface ProductDimensions {
  /** Comprimento, em metros. */
  length?: number;
  /** Largura, em metros. */
  width?: number;
  /** Altura total, em metros. */
  height?: number;
  /** Diâmetro, em metros (camas elásticas). */
  diameter?: number;
}

export interface Product {
  /** Identificador estável. É o único dado salvo no navegador (carrinho). */
  id: string;
  name: string;
  category: CategoryId;
  dimensions?: ProductDimensions;
  /** Altura aproximada das paredes laterais (não é a altura total). */
  wallHeightApprox?: number;
  /** Limite de peso suportado pelo equipamento, em kg (não é o peso do equipamento). */
  maxWeightKg?: number;
  /** Quantidade informada (equipamentos de alimentação). */
  quantityUnits?: number;
  /** Faixa etária confirmada. `null` = "sob consulta". */
  ageRange: string | null;
  /** Equipamentos de alimentação não exibem faixa etária. */
  showAgeRange: boolean;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: "algodao-doce",
    name: "Algodão Doce",
    category: "alimentacao",
    quantityUnits: 100,
    ageRange: null,
    showAgeRange: false,
  },
  {
    id: "cama-elastica-m",
    name: "Cama Elástica M",
    category: "camas-elasticas",
    dimensions: { diameter: 3.05 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "cama-elastica-p",
    name: "Cama Elástica P",
    category: "camas-elasticas",
    dimensions: { diameter: 2.44 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "canhao-de-espuma",
    name: "Canhão de Espuma",
    category: "equipamentos-de-diversao",
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "castelo-inflavel",
    name: "Castelo Inflável",
    category: "inflaveis",
    dimensions: { length: 3.3, width: 3.3, height: 3.0 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "futebol-de-sabao",
    name: "Futebol de Sabão",
    category: "inflaveis",
    dimensions: { length: 8.0, width: 4.0 },
    wallHeightApprox: 0.9,
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "mult-park-panda",
    name: "Mult Park Panda",
    category: "inflaveis",
    dimensions: { length: 5.5, width: 5.5, height: 3.0 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "mult-park-selva",
    name: "Mult Park Selva",
    category: "inflaveis",
    dimensions: { length: 4.0, width: 4.0, height: 2.5 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "pipoca",
    name: "Pipoca",
    category: "alimentacao",
    quantityUnits: 100,
    ageRange: null,
    showAgeRange: false,
  },
  {
    id: "piscina-de-bolinhas-leao-inflavel",
    name: "Piscina de Bolinhas — Leão Inflável",
    category: "piscinas-de-bolinhas",
    dimensions: { length: 2.0, width: 2.0 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "piscina-de-bolinhas-tradicional",
    name: "Piscina de Bolinhas — Tradicional",
    category: "piscinas-de-bolinhas",
    dimensions: { length: 1.5, width: 1.5 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "piscina-de-bolinhas-tartaruga-inflavel",
    name: "Piscina de Bolinhas — Tartaruga Inflável",
    category: "piscinas-de-bolinhas",
    dimensions: { length: 2.0, width: 2.0 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "toboga-premium",
    name: "Tobogã Premium",
    category: "tobogas",
    dimensions: { length: 5.2, width: 2.8, height: 4.2 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "toboga-tigre",
    name: "Tobogã Tigre",
    category: "tobogas",
    dimensions: { length: 7.5, width: 4.2, height: 5.5 },
    ageRange: null,
    showAgeRange: true,
  },
  {
    id: "tombo-legal",
    name: "Tombo Legal",
    category: "jogos-interativos",
    dimensions: { length: 2.2, width: 1.7, height: 1.8 },
    maxWeightKg: 80,
    ageRange: null,
    showAgeRange: true,
  },
  // Tourinho Inflável: removido temporariamente do catálogo (aguardando foto).
  // Para reativar, descomente o bloco abaixo e rode `npm run imagens`.
  // {
  //   id: "tourinho-inflavel",
  //   name: "Tourinho Inflável",
  //   category: "inflaveis",
  //   dimensions: { length: 2.8, width: 2.8, height: 2.4 },
  //   ageRange: null,
  //   showAgeRange: true,
  // },
  {
    id: "touro-mecanico",
    name: "Touro Mecânico",
    category: "jogos-interativos",
    dimensions: { length: 4.0, width: 4.0 },
    ageRange: null,
    showAgeRange: true,
  },
];

export const PRODUCT_IDS: ReadonlySet<string> = new Set(PRODUCTS.map((p) => p.id));

export function getCategoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? "";
}

/** Fotos otimizadas do produto (geradas por `npm run imagens`). */
export function getProductImage(id: string) {
  const small = `/produtos/${id}-400.webp`;
  const large = `/produtos/${id}-800.webp`;
  return { small, large, srcSet: `${small} 400w, ${large} 800w` };
}
