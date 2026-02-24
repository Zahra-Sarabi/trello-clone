import type { FC } from "react";
import type { LoadingProps } from "@/types";
import styles from "@/styles/app/loading.module.scss";

const DEFAULT_LOADING_MESSAGE = "Loading board…";

export const Loading: FC<LoadingProps> = (props) => {
  const message = props?.message ?? DEFAULT_LOADING_MESSAGE;
  return (
    <div className={styles.wrap}>
      <div className={styles.spinner} aria-hidden />
      <p className={styles.text}>{message}</p>
    </div>
  );
};
