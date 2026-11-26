/**
 * Estado do carrinho de orçamento.
 * Guarda APENAS os IDs dos produtos no localStorage (nenhum dado pessoal).
 */

export const CART_STORAGE_KEY = "play-brinquedos:orcamento:ids:v1";

type Listener = () => void;

const EMPTY: readonly string[] = Object.freeze([]);

let ids: readonly string[] = EMPTY;
let loaded = false;
let validIds: ReadonlySet<string> | null = null;
const listeners = new Set<Listener>();

/** Remove duplicados e IDs que não existem mais no catálogo. */
export function sanitizeIds(value: unknown, valid: ReadonlySet<string> | null): string[] {
  if (!Array.isArray(value)) return [];
  const result: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    if (valid && !valid.has(item)) continue;
    if (!result.includes(item)) result.push(item);
  }
  return result;
}

function readStorage(): readonly string[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return EMPTY;
    return sanitizeIds(JSON.parse(raw), validIds);
  } catch {
    return EMPTY;
  }
}

function writeStorage(next: readonly string[]) {
  try {
    if (next.length === 0) window.localStorage.removeItem(CART_STORAGE_KEY);
    else window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Modo privado / armazenamento cheio: o carrinho segue funcionando em memória.
  }
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  ids = readStorage();
}

function emit() {
  listeners.forEach((l) => l());
}

function setIds(next: readonly string[]) {
  ids = next.length === 0 ? EMPTY : next;
  writeStorage(ids);
  emit();
}

function onStorage(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY) return;
  ids = readStorage();
  emit();
}

export const cartStore = {
  configure(valid: ReadonlySet<string>) {
    validIds = valid;
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): readonly string[] {
    ensureLoaded();
    return ids;
  },
  getServerSnapshot(): readonly string[] {
    return EMPTY;
  },
  add(id: string) {
    ensureLoaded();
    if (ids.includes(id)) return; // nunca duplica
    setIds([...ids, id]);
  },
  remove(id: string) {
    ensureLoaded();
    if (!ids.includes(id)) return;
    setIds(ids.filter((x) => x !== id));
  },
  toggle(id: string) {
    ensureLoaded();
    if (ids.includes(id)) cartStore.remove(id);
    else cartStore.add(id);
  },
};
