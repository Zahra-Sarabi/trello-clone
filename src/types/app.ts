/**
 * Types for app-level components (layout, error, loading).
 */

export interface LayoutProps {
  children: React.ReactNode;
}

export interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Loading has no props (Next.js loading.tsx convention) */
export interface LoadingProps {
  message?: string;
}
