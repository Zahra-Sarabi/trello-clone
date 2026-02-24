/**
 * Props and types for shared components (used in multiple places).
 */

import type { ReactNode } from "react";

export interface ModalProps {
  /** Optional title shown in modal header */
  title?: string;
  /** Id for the title element (for aria-labelledby) */
  ariaLabelledBy?: string;
  /** Called when user requests close (backdrop click or close button) */
  onClose: () => void;
  /** Modal body content */
  children: ReactNode;
}

export interface CloseButtonProps {
  onClose: () => void;
  /** Accessible label */
  ariaLabel?: string;
  /** Optional class name from parent */
  className?: string;
}
