/**
 * Format an ISO date string for display (e.g. in comments).
 * Returns the original string if parsing fails.
 */
export function formatCommentDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "numeric",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}
