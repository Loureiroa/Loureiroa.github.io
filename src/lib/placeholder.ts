// Content values written as "{{PREENCHER: ...}}" are placeholders.
// In development they are shown highlighted so they are easy to spot.
// In production they are hidden, and the build prints a warning for each one.

const PLACEHOLDER = /^\{\{PREENCHER/;
const warned = new Set<string>();

export function isPlaceholder(value: string | undefined): boolean {
  return typeof value === 'string' && PLACEHOLDER.test(value);
}

/**
 * Returns the value when it is real content, or undefined for an unfilled
 * placeholder in a production build. In development the placeholder is kept.
 */
export function filled(value: string | undefined): string | undefined {
  if (!value) return undefined;
  if (!isPlaceholder(value)) return value;
  if (import.meta.env.DEV) return value;
  if (!warned.has(value)) {
    warned.add(value);
    console.warn(`[content] Placeholder not filled, hidden from the page: ${value}`);
  }
  return undefined;
}
