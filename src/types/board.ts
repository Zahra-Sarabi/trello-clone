/**
 * Domain types for the Kanban board.
 * Single source of truth for Card, List, Comment and related types.
 */

export interface Card {
  id: string;
  listId: string;
  title: string;
}

export interface Comment {
  id: string;
  cardId: string;
  text: string;
  createdAt: string;
}

export interface List {
  id: string;
  title: string;
}

/** Drag data type for dnd-kit to distinguish list vs card drags */
export const DRAG_TYPE_LIST = "list" as const;
export type DragDataType = typeof DRAG_TYPE_LIST;

export interface ListDragData {
  type: typeof DRAG_TYPE_LIST;
}
