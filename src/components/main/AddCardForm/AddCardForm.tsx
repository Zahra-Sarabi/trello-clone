"use client";

import { useState, useRef } from "react";
import type { FC } from "react";
import { useBoardStore } from "@/store/boardStore";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { AddCardFormProps } from "@/types";
import styles from "@/styles/main/AddCardForm.module.scss";

export const AddCardForm: FC<AddCardFormProps> = ({ listId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const addCard = useBoardStore((s) => s.addCard);
  const formRef = useRef<HTMLDivElement>(null);

  const closeAndReset = () => {
    setIsOpen(false);
    setTitle("");
  };

  useClickOutside(formRef, closeAndReset, isOpen);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed) {
      addCard(listId, trimmed);
      setTitle("");
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setIsOpen(true)}
      >
        + Add another card
      </button>
    );
  }

  return (
    <div ref={formRef} className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <textarea
          name="title"
          rows={3}
          placeholder="Enter a card title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.textarea}
          autoFocus
        />
        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            Create card
          </button>
          <button
            type="button"
            className={styles.cancel}
            onClick={closeAndReset}
            aria-label="Cancel"
          >
            <svg aria-hidden width="14" height="14" viewBox="0 0 352 512" fill="currentColor">
              <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};
