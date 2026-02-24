/**
 * Generates a short unique id for list/card/comment entities.
 * Used by boardStore when creating new items.
 */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}
