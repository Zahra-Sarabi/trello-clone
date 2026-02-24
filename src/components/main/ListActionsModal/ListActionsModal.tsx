"use client";

import type { FC } from "react";
import { useBoardStore } from "@/store/boardStore";
import type { ListActionsModalProps } from "@/types";
import { Modal } from "@/components/shared";
import styles from "@/styles/main/ListActionsModal.module.scss";

export const ListActionsModal: FC<ListActionsModalProps> = ({ list, onClose }) => {
  const removeList = useBoardStore((s) => s.removeList);
  const removeAllCardsInList = useBoardStore((s) => s.removeAllCardsInList);

  const handleDeleteList = () => {
    removeList(list.id);
    onClose();
  };

  const handleDeleteAllCards = () => {
    removeAllCardsInList(list.id);
    onClose();
  };

  return (
    <Modal title="List Actions" onClose={onClose} ariaLabelledBy="list-actions-title">
      <div className={styles.inner}>
        <ul className={styles.list}>
          <li>
            <button
              type="button"
              className={styles.action}
              onClick={handleDeleteList}
            >
              Delete List
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.action}
              onClick={handleDeleteAllCards}
            >
              Delete All Cards
            </button>
          </li>
        </ul>
      </div>
    </Modal>
  );
};
