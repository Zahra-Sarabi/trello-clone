"use client";

import { useState, useRef, useEffect } from "react";
import type { FC } from "react";
import { useBoardStore } from "@/store/boardStore";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { AddListFormProps } from "@/types";
import styles from "@/styles/main/AddListForm.module.scss";

export const AddListForm: FC<AddListFormProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const addList = useBoardStore((s) => s.addList);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const closeAndReset = () => {
    setIsOpen(false);
    setTitle("");
  };

  useClickOutside(wrapperRef, closeAndReset, isOpen);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed) {
      addList(trimmed);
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
        + Add another list
      </button>
    );
  }

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter list title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.input}
        />
        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            Add list
          </button>
          <button
            type="button"
            className={styles.cancel}
            onClick={closeAndReset}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
