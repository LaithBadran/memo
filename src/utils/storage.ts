// Utility for session persistence using localStorage
export function saveSession(key: string, data: any) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

export function loadSession<T>(key: string): T | null {
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  }
  return null;
}
