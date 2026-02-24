"use client";

import { useState, useCallback, useEffect } from "react";

export interface UseInlineEditOptions {
  initialValue: string;
  onSave: (value: string) => void;
  emptyFallback?: string;
}

export interface UseInlineEditReturn {
  value: string;
  isEditing: boolean;
  startEditing: () => void;
  save: () => void;
  cancel: () => void;
  setValue: (v: string) => void;
  inputProps: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    "aria-label": string;
  };
  triggerProps: {
    onClick: (e?: React.MouseEvent) => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    role: string;
    tabIndex: number;
    "aria-label": string;
  };
}

/**
 * Reusable inline-edit state for a single string field (e.g. board/list/card title).
 * Handles save on Enter/blur, cancel on Escape, and accessibility.
 */
export function useInlineEdit({
  initialValue,
  onSave,
  emptyFallback = "",
}: UseInlineEditOptions): UseInlineEditReturn {
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!isEditing) setValue(initialValue);
  }, [initialValue, isEditing]);

  const save = useCallback(() => {
    const trimmed = value.trim();
    if (trimmed) onSave(trimmed);
    setIsEditing(false);
  }, [value, onSave]);

  const cancel = useCallback(() => {
    setValue(initialValue);
    setIsEditing(false);
  }, [initialValue]);

  const startEditing = useCallback(() => {
    setValue(initialValue);
    setIsEditing(true);
  }, [initialValue]);

  const inputProps = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValue(e.target.value),
    onBlur: save,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter") save();
      if (e.key === "Escape") cancel();
    },
    "aria-label": "Edit",
  };

  const triggerProps = {
    onClick: (e?: React.MouseEvent) => {
      e?.stopPropagation();
      startEditing();
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startEditing();
      }
    },
    role: "button",
    tabIndex: 0,
    "aria-label": `${initialValue || emptyFallback}. Click to edit.`,
  };

  return {
    value,
    isEditing,
    startEditing,
    save,
    cancel,
    setValue,
    inputProps,
    triggerProps,
  };
}
