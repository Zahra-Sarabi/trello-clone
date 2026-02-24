"use client";

import { useEffect } from "react";
import type { FC } from "react";
import type { ErrorProps } from "@/types";
import styles from "@/styles/app/error.module.scss";

const DEFAULT_ERROR_MESSAGE =
  "یک خطای غیرمنتظره در اپلیکیشن رخ داده است.";

export const ErrorFallback: FC<ErrorProps> = ({ error, reset }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message = error.message || DEFAULT_ERROR_MESSAGE;

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>خطایی رخ داد</h2>
      <p className={styles.message}>{message}</p>
      <button type="button" className={styles.retry} onClick={reset}>
        تلاش مجدد
      </button>
    </div>
  );
};
