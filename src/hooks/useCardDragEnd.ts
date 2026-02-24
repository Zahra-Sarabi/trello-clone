"use client";

import type { DragEndEvent } from "@dnd-kit/core";
import type { Card, List } from "@/types";
import { DRAG_TYPE_LIST } from "@/types";

type MoveCardFn = (cardId: string, listId: string, index: number) => void;
type MoveListFn = (fromIndex: number, toIndex: number) => void;

/**
 * Handles drag-end for both lists (horizontal) and cards (vertical/cross-list).
 * If the active item is a list, calls moveList; otherwise computes card target and calls moveCard.
 */
export function useCardDragEnd(
  lists: List[],
  cards: Card[],
  moveCard: MoveCardFn,
  moveList: MoveListFn
) {
  const listIds = lists.map((l) => l.id);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // List drag: reorder lists horizontally
    if (active.data?.current?.type === DRAG_TYPE_LIST && listIds.includes(activeId)) {
      if (!listIds.includes(overId)) return;
      const fromIndex = listIds.indexOf(activeId);
      const toIndex = listIds.indexOf(overId);
      if (fromIndex === -1 || toIndex === -1) return;
      moveList(fromIndex, toIndex);
      return;
    }

    // Card drag
    if (!cards.some((c) => c.id === activeId)) return;

    const overCard = cards.find((c) => c.id === overId);
    const overListId = overCard ? overCard.listId : overId;
    if (!lists.some((l) => l.id === overListId)) return;

    const cardsInTarget = cards.filter((c) => c.listId === overListId);
    let newIndex: number;

    if (overCard) {
      const idx = cardsInTarget.findIndex((c) => c.id === overId);
      const sameList = cards.find((c) => c.id === activeId)?.listId === overListId;
      if (sameList && cardsInTarget.findIndex((c) => c.id === activeId) < idx) {
        newIndex = idx - 1;
      } else {
        newIndex = idx;
      }
    } else {
      newIndex = cardsInTarget.length;
    }

    moveCard(activeId, overListId, newIndex);
  }

  return { handleDragEnd };
}
