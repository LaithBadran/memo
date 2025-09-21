// Keyboard shortcut manager
export function registerShortcuts(shortcuts: Record<string, string>, handlers: Record<string, () => void>) {
  function handler(e: KeyboardEvent) {
    for (const [action, key] of Object.entries(shortcuts)) {
      if (e.key.toLowerCase() === key.toLowerCase() && handlers[action]) {
        handlers[action]!();
        e.preventDefault();
      }
    }
  }
  window.addEventListener('keydown', handler);
  return () => window.removeEventListener('keydown', handler);
}
