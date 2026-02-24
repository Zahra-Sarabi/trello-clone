import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Card, Comment, List } from "@/types";
import { DEFAULT_BOARD_TITLE, PERSIST_STORAGE_KEY } from "@/constants";
import { generateId } from "@/utils/id";

export type { Card, Comment, List };

interface BoardState {
  boardTitle: string;
  setBoardTitle: (title: string) => void;
  lists: List[];
  cards: Card[];
  addList: (title: string) => void;
  addCard: (listId: string, title: string) => void;
  updateListTitle: (listId: string, title: string) => void;
  updateCardTitle: (cardId: string, title: string) => void;
  moveCard: (cardId: string, listId: string, index: number) => void;
  moveList: (fromIndex: number, toIndex: number) => void;
  removeList: (listId: string) => void;
  removeCard: (cardId: string) => void;
  removeAllCardsInList: (listId: string) => void;
  comments: Comment[];
  addComment: (cardId: string, text: string) => void;
}

const initialLists: List[] = [
  { id: "list-1", title: "Todo" },
  { id: "list-2", title: "In Progress" },
  { id: "list-3", title: "Done" },
];

const initialCards: Card[] = [
  { id: "card-1", listId: "list-1", title: "Create interview Kanban" },
  { id: "card-2", listId: "list-1", title: "Review Drag & Drop" },
  { id: "card-3", listId: "list-2", title: "Set up Next.js project" },
];

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      boardTitle: DEFAULT_BOARD_TITLE,
      setBoardTitle: (title) =>
        set({ boardTitle: title.trim() || DEFAULT_BOARD_TITLE }),
      lists: initialLists,
      cards: initialCards,
      comments: [],

      addList: (title) =>
        set((state) => ({
          lists: [...state.lists, { id: `list-${generateId()}`, title }],
        })),

      addCard: (listId, title) =>
        set((state) => ({
          cards: [
            ...state.cards,
            { id: `card-${generateId()}`, listId, title },
          ],
        })),

      updateListTitle: (listId, title) =>
        set((state) => ({
          lists: state.lists.map((l) =>
            l.id === listId ? { ...l, title } : l
          ),
        })),

      updateCardTitle: (cardId, title) =>
        set((state) => ({
          cards: state.cards.map((c) =>
            c.id === cardId ? { ...c, title } : c
          ),
        })),

      moveCard: (cardId, listId, index) =>
        set((state) => {
          const card = state.cards.find((c) => c.id === cardId);
          if (!card) return state;
          const rest = state.cards.filter((c) => c.id !== cardId);
          const inTarget = rest.filter((c) => c.listId === listId);
          const before = inTarget.slice(0, index);
          const after = inTarget.slice(index);
          const reordered = [...before, { ...card, listId }, ...after];
          const other = rest.filter((c) => c.listId !== listId);
          return { cards: [...other, ...reordered] };
        }),

      moveList: (fromIndex, toIndex) =>
        set((state) => {
          const next = [...state.lists];
          const [removed] = next.splice(fromIndex, 1);
          next.splice(toIndex, 0, removed);
          return { lists: next };
        }),

      removeList: (listId) =>
        set((state) => {
          const removedCardIds = state.cards
            .filter((c) => c.listId === listId)
            .map((c) => c.id);
          return {
            lists: state.lists.filter((l) => l.id !== listId),
            cards: state.cards.filter((c) => c.listId !== listId),
            comments: state.comments.filter(
              (c) => !removedCardIds.includes(c.cardId)
            ),
          };
        }),

      removeCard: (cardId) =>
        set((state) => ({
          cards: state.cards.filter((c) => c.id !== cardId),
          comments: state.comments.filter((c) => c.cardId !== cardId),
        })),

      removeAllCardsInList: (listId) =>
        set((state) => {
          const removedCardIds = state.cards
            .filter((c) => c.listId === listId)
            .map((c) => c.id);
          return {
            cards: state.cards.filter((c) => c.listId !== listId),
            comments: state.comments.filter(
              (c) => !removedCardIds.includes(c.cardId)
            ),
          };
        }),

      addComment: (cardId, text) =>
        set((state) => ({
          comments: [
            ...state.comments,
            {
              id: `comment-${generateId()}`,
              cardId,
              text: text.trim(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
    }),
    {
      name: PERSIST_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        boardTitle: state.boardTitle,
        lists: state.lists,
        cards: state.cards,
        comments: state.comments,
      }),
    }
  )
);
