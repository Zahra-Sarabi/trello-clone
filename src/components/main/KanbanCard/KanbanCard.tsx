"use client";

import { useState } from "react";
import type { FC } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { KanbanCardProps } from "@/types";
import { useBoardStore } from "@/store/boardStore";
import { useInlineEdit } from "@/hooks/useInlineEdit";
import { CommentsModal } from "../CommentsModal/CommentsModal";
import styles from "@/styles/main/KanbanCard.module.scss";

export const KanbanCard: FC<KanbanCardProps> = ({ card }) => {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const commentCount = useBoardStore((s) =>
    s.comments.filter((c) => c.cardId === card.id).length
  );
  const updateCardTitle = useBoardStore((s) => s.updateCardTitle);

  const cardTitleEdit = useInlineEdit({
    initialValue: card.title,
    onSave: (title) => updateCardTitle(card.id, title),
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
      {...(!cardTitleEdit.isEditing ? attributes : {})}
      {...(!cardTitleEdit.isEditing ? listeners : {})}
    >
      <div className={styles.content}>
        {cardTitleEdit.isEditing ? (
          <input
            type="text"
            className={styles.titleInput}
            {...cardTitleEdit.inputProps}
            onClick={(e) => e.stopPropagation()}
            autoFocus
            aria-label="Card title"
          />
        ) : (
          <h3
            className={styles.title}
            {...cardTitleEdit.triggerProps}
            aria-label={`Card title: ${card.title}. Click to edit.`}
          >
            {card.title}
          </h3>
        )}
        <button
          type="button"
          className={styles.comments}
          onClick={(e) => {
            e.stopPropagation();
            setCommentsOpen(true);
          }}
        >
          Comments ({commentCount})
        </button>
      </div>
      {commentsOpen && (
        <CommentsModal card={card} onClose={() => setCommentsOpen(false)} />
      )}
    </div>
  );
};
