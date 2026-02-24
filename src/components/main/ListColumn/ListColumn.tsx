"use client";

import { useMemo, useState } from "react";
import type { FC } from "react";
import { useDroppable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { DRAG_TYPE_LIST } from "@/types";
import type { ListColumnProps } from "@/types";
import { useBoardStore } from "@/store/boardStore";
import { useInlineEdit } from "@/hooks/useInlineEdit";
import { KanbanCard } from "../KanbanCard/KanbanCard";
import { AddCardForm } from "../AddCardForm/AddCardForm";
import { ListActionsModal } from "../ListActionsModal/ListActionsModal";
import styles from "@/styles/main/ListColumn.module.scss";

export const ListColumn: FC<ListColumnProps> = ({ list }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const allCards = useBoardStore((s) => s.cards);
  const updateListTitle = useBoardStore((s) => s.updateListTitle);

  const cards = useMemo(
    () => allCards.filter((c) => c.listId === list.id),
    [allCards, list.id]
  );
  const cardIds = useMemo(() => cards.map((c) => c.id), [cards]);

  const listTitleEdit = useInlineEdit({
    initialValue: list.title,
    onSave: (title) => updateListTitle(list.id, title),
  });

  const { setNodeRef, isOver } = useDroppable({ id: list.id });
  const {
    attributes,
    listeners,
    setNodeRef: setSortableRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: list.id,
    data: { type: DRAG_TYPE_LIST },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  function setRefs(el: HTMLDivElement | null) {
    setNodeRef(el);
    setSortableRef(el);
  }

  return (
    <div
      ref={setRefs}
      style={style}
      className={`${styles.column} ${isOver ? styles.dragOver : ""} ${isDragging ? styles.dragging : ""}`}
    >
      <div className={styles.header}>
        <span
          className={styles.grip}
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder list"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="9" cy="6" r="1.5" />
            <circle cx="15" cy="6" r="1.5" />
            <circle cx="9" cy="12" r="1.5" />
            <circle cx="15" cy="12" r="1.5" />
            <circle cx="9" cy="18" r="1.5" />
            <circle cx="15" cy="18" r="1.5" />
          </svg>
        </span>
        {listTitleEdit.isEditing ? (
          <input
            type="text"
            className={styles.titleInput}
            {...listTitleEdit.inputProps}
            aria-label="List name"
          />
        ) : (
          <h2
            className={styles.title}
            {...listTitleEdit.triggerProps}
            aria-label={`List name: ${list.title}. Click to edit.`}
          >
            {list.title}
          </h2>
        )}
        <button
          type="button"
          className={styles.menu}
          aria-label="List menu"
          onClick={(e) => {
            e.stopPropagation();
            setModalOpen(true);
          }}
        >
          <svg aria-hidden width="16" height="16" viewBox="0 0 512 512" fill="currentColor">
            <path d="M328 256c0 39.8-32.2 72-72 72s-72-32.2-72-72 32.2-72 72-72 72 32.2 72 72zm104-72c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72zm-352 0c-39.8 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.2-72-72-72z" />
          </svg>
        </button>
      </div>
      {modalOpen && (
        <ListActionsModal list={list} onClose={() => setModalOpen(false)} />
      )}
      <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
        <div className={styles.cards}>
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </div>
      </SortableContext>
      <AddCardForm listId={list.id} />
    </div>
  );
};
