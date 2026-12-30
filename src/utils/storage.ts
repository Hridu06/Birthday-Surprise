/** Storage can be unavailable (private browsing, blocked cookies), so failures are ignored. */
export function readStorage<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The journey still works, it just will not be remembered.
  }
}
