"use client";

import { useState, useMemo } from "react";
import type { FC } from "react";
import { useBoardStore } from "@/store/boardStore";
import { formatCommentDate } from "@/utils/date";
import type { CommentsModalProps } from "@/types";
import { Modal } from "@/components/shared";
import styles from "@/styles/main/CommentsModal.module.scss";

export const CommentsModal: FC<CommentsModalProps> = ({ card, onClose }) => {
  const [text, setText] = useState("");
  const allComments = useBoardStore((s) => s.comments);
  const comments = useMemo(
    () => allComments.filter((c) => c.cardId === card.id),
    [allComments, card.id]
  );
  const addComment = useBoardStore((s) => s.addComment);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed) {
      addComment(card.id, trimmed);
      setText("");
    }
  };

  const title = `Comments for "${card.title}"`;

  return (
    <Modal title={title} onClose={onClose} ariaLabelledBy="comments-modal-title">
      <ul className={styles.list}>
        {comments.length === 0 ? (
          <li className={styles.empty}>No comments yet.</li>
        ) : (
          comments.map((comment) => (
            <li key={comment.id} className={styles.item}>
              <div className={styles.meta}>
                You · {formatCommentDate(comment.createdAt)}
              </div>
              <div className={styles.text}>{comment.text}</div>
            </li>
          ))
        )}
      </ul>
      <form className={styles.form} onSubmit={handleSubmit}>
        <textarea
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={styles.textarea}
          rows={3}
        />
        <button type="submit" className={styles.submit}>
          Add Comment
        </button>
      </form>
    </Modal>
  );
};
