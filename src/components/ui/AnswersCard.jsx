import React, { useContext, useState } from 'react'
import { FiEdit2, FiSave, FiTrash2 } from "react-icons/fi";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Avatar from './Avatar';
import UpvoteButton from './UpvoteButton';
import { formattedDate } from '../../pages/help/helper';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/api';

const AnswersCard = ({ id, name, avatar, authorId, questionAuthorId, content, created_at, upvotes_count, isUpvoted = false }) => {
  const { user, token } = useContext(AuthContext)
  const isOwn = user?.id === authorId
  const isQuestionAuthor = authorId === questionAuthorId
  const [upvoted, setUpvoted] = useState(isUpvoted);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(content);
  const queryClient = useQueryClient();

  const voteAnswer = useMutation({
    mutationFn: () =>
      api.post(`/api/forum/answers/${id}/vote/`).then((res) => res.data),
    onSuccess: (data) => {
      setUpvoted(Boolean(data?.upvoted));
      queryClient.invalidateQueries({ queryKey: ["forum-question-answers"] });
    },
    onError: (err) => {
      console.log(err);
      toast.error("Could not update vote.");
    },
  });

  const editAnswer = useMutation({
    mutationFn: (updatedContent) =>
      api
        .patch(`/api/forum/answers/${id}/`, { content: updatedContent })
        .then((res) => res.data),
    onSuccess: () => {
      toast.success("Answer updated.");
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ["forum-question-answers"] });
    },
    onError: (err) => {
      console.log(err, "answer");
      toast.error("Could not update answer.")

    }
  });

  const handleSaveEdit = () => {
    const trimmed = editContent.trim();
    if (trimmed.length < 3) {
      toast.error("Answer must be at least 3 characters.");
      return;
    }
    if (trimmed === content) {
      setIsEditing(false);
      return;
    }
    if (!editAnswer.isPending) editAnswer.mutate(trimmed);
  };

  const deleteAnswer = useMutation({
    mutationFn: () => api.delete(`/api/forum/answers/${id}/`),
    onSuccess: () => {
      toast.success("Answer deleted.");
      queryClient.invalidateQueries({ queryKey: ["forum-question-answers"] });
      queryClient.invalidateQueries({ queryKey: ["forum-question"] });
      queryClient.invalidateQueries({ queryKey: ["form-questions"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? "Could not delete answer.",
      ),
  });

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="size-8 shrink-0">
          {avatar ? (
            <img
              src={avatar}
              alt={name || "avatar"}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <Avatar name={name} />
          )}
        </div>
        <div className='flex flex-col gap-2 flex-1 min-w-0'>
          <div className='flex justify-between items-center gap-4'>
            <span className='font-bold truncate'>
              {name}
              {isOwn ? (
                <span className="ml-1 text-[12px] font-medium text-gray-400">
                  (you)
                </span>
              ) : (
                isQuestionAuthor && (
                  <span className="ml-1 text-[12px] font-medium text-gray-400">
                    (OC)
                  </span>
                )
              )}
            </span>
            <div className='text-[12px] text-gray-500 shrink-0'>
              <p>{formattedDate(created_at)}</p>
            </div>
          </div>
          {isEditing ? (
            <textarea
              autoFocus
              rows={3}
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full resize-none rounded-[10px] border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
            />
          ) : (
            <div className='whitespace-pre-line break-words font-normal text-slate-700'>
              {content}
            </div>
          )}
        </div>
      </div>

      <div className='flex flex-wrap items-center gap-2'>
        <div className="action-pill hover:bg-slate-200">
          <UpvoteButton
            active={upvoted}
            onClick={() => {
              if (!user) {
                toast.error("Please log in to upvote.");
                return;
              }
              if (!voteAnswer.isPending) voteAnswer.mutate();
            }}
          />
          <span
            className={`min-w-4 text-center tabular-nums ${upvoted ? "text-primary" : ""
              }`}
          >
            {upvotes_count}
          </span>
        </div>

        {user?.id === authorId && (
          <div className="ml-auto flex items-center gap-2">
            {isEditing ? (
              <button
                type="button"
                title="Save"
                onClick={handleSaveEdit}
                disabled={editAnswer.isPending}
                className="action-pill cursor-pointer hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-55"
              >
                <FiSave size={15} />
                <span>Save</span>
              </button>
            ) : (
              <button
                type="button"
                title="Edit"
                onClick={() => {
                  setEditContent(content);
                  setIsEditing(true);
                }}
                className="action-pill cursor-pointer hover:bg-slate-200"
              >
                <FiEdit2 size={15} />
                <span>Edit</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => deleteAnswer.mutate()}
              disabled={deleteAnswer.isPending}
              className="action-pill btn-reject cursor-pointer disabled:cursor-not-allowed disabled:opacity-55"
            >
              <FiTrash2 size={15} />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnswersCard
