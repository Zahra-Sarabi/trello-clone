"use client";

import type { FC } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import { useBoardStore } from "@/store/boardStore";
import { useCardDragEnd } from "@/hooks/useCardDragEnd";
import { useMounted } from "@/hooks/useMounted";
import { useInlineEdit } from "@/hooks/useInlineEdit";
import { DEFAULT_BOARD_TITLE } from "@/constants";
import type { BoardProps } from "@/types";
import { ListColumn, AddListForm } from "@/components/main";
import styles from "@/styles/main/Board.module.scss";

const DND_ACTIVATION_DISTANCE = 8;

const BoardContent: FC = () => {
  const lists = useBoardStore((s) => s.lists);
  const cards = useBoardStore((s) => s.cards);
  const moveCard = useBoardStore((s) => s.moveCard);
  const moveList = useBoardStore((s) => s.moveList);
  const boardTitle = useBoardStore((s) => s.boardTitle);
  const setBoardTitle = useBoardStore((s) => s.setBoardTitle);

  const { handleDragEnd } = useCardDragEnd(lists, cards, moveCard, moveList);
  const listIds = lists.map((l) => l.id);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: DND_ACTIVATION_DISTANCE } }),
    useSensor(KeyboardSensor)
  );

  const boardTitleEdit = useInlineEdit({
    initialValue: boardTitle,
    onSave: setBoardTitle,
    emptyFallback: DEFAULT_BOARD_TITLE,
  });

  return (
    <div className={styles.boardWrap}>
      <div className={styles.header}>
        {boardTitleEdit.isEditing ? (
          <input
            type="text"
            className={styles.boardTitleInput}
            {...boardTitleEdit.inputProps}
            aria-label="Board name"
          />
        ) : (
          <h1
            className={styles.boardTitle}
            {...boardTitleEdit.triggerProps}
          >
            {boardTitle}
          </h1>
        )}
      </div>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className={styles.lists}>
          <SortableContext
            items={listIds}
            strategy={horizontalListSortingStrategy}
          >
            {lists.map((list) => (
              <ListColumn key={list.id} list={list} />
            ))}
          </SortableContext>
          <AddListForm />
        </div>
      </DndContext>
    </div>
  );
};

const BoardLoadingFallback: FC = () => (
  <div className={styles.boardWrap}>
    <div className={styles.header}>
      <h1 className={styles.boardTitle}>{DEFAULT_BOARD_TITLE}</h1>
    </div>
    <div className={styles.lists}>
      <div className={styles.loading}>Loading…</div>
    </div>
  </div>
);

export const Board: FC<BoardProps> = () => {
  const mounted = useMounted();
  if (!mounted) return <BoardLoadingFallback />;
  return <BoardContent />;
};
