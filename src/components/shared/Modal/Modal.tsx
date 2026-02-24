"use client";

import type { FC } from "react";
import type { ModalProps } from "@/types";
import styles from "@/styles/shared/Modal.module.scss";

const DEFAULT_CLOSE_LABEL = "Close";

export const Modal: FC<ModalProps> = ({
  title,
  ariaLabelledBy,
  onClose,
  children,
}) => {
  const titleId = ariaLabelledBy ?? (title ? "modal-title" : undefined);

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden />
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className={styles.header}>
          {title ? (
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
          ) : (
            <span id={titleId} className={styles.title} aria-hidden />
          )}
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label={DEFAULT_CLOSE_LABEL}
          >
            ×
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </>
  );
};
