const PREFIX = "resolvdeck.";
const listeners = new Set<() => void>();
const snapshots = new Map<string, { raw: string | null; value: unknown }>();

function emit() {
  snapshots.clear();
  for (const listener of listeners) listener();
}

export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function readSession<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = sessionStorage.getItem(PREFIX + key);
    const cached = snapshots.get(key);
    if (cached && cached.raw === raw) return cached.value as T;
    const value = raw ? (JSON.parse(raw) as T) : fallback;
    snapshots.set(key, { raw, value });
    return value;
  } catch {
    return fallback;
  }
}

export function writeSession<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(PREFIX + key, JSON.stringify(value));
  emit();
}

export function clearSession(key: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(PREFIX + key);
  emit();
}

export function clearAllResolvDeckSession(): void {
  if (typeof window === "undefined") return;
  const keys = Object.keys(sessionStorage).filter((key) => key.startsWith(PREFIX));
  for (const key of keys) sessionStorage.removeItem(key);
  emit();
}
