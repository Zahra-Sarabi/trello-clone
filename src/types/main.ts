/**
 * Props for main (feature) components.
 */

import type { Card, List } from "./board";

export interface ListColumnProps {
  list: List;
}

export interface KanbanCardProps {
  card: Card;
}

export interface AddCardFormProps {
  listId: string;
}

export interface CommentsModalProps {
  card: Card;
  onClose: () => void;
}

export interface ListActionsModalProps {
  list: List;
  onClose: () => void;
}

/** Board has no required props; used for FC typing */
export interface BoardProps {
  /** Optional for future (e.g. boardId) */
  boardId?: string;
}

/** AddListForm has no required props */
export interface AddListFormProps {}
