"use client";

import { useState, useEffect } from "react";

/**
 * Returns true only after the component has mounted.
 * Use to avoid hydration mismatch when rendering client-only content (e.g. from localStorage).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
