export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Máscara de telefone brasileiro com DDD.
 * "81999998888" → "(81) 99999-8888"
 * "8133334444"  → "(81) 3333-4444"
 */
export function formatPhoneBR(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `(${ddd}) ${rest}`;
  if (digits.length <= 10) return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
}

/**
 * Valida telefone brasileiro com DDD:
 * - celular: DDD + 9 + 8 dígitos (11 dígitos)
 * - fixo: DDD + 8 dígitos iniciando de 2 a 8 (10 dígitos)
 */
export function isValidPhoneBR(value: string): boolean {
  const digits = onlyDigits(value);
  return /^[1-9]{2}(?:9\d{8}|[2-8]\d{7})$/.test(digits);
}
