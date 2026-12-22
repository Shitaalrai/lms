import React, { useContext, useState } from 'react'
import Avatar from './Avatar';
import Badge from './Badge';
import UpvoteButton from './UpvoteButton';
import { Link } from 'react-router-dom';
import { formattedDate } from '../../pages/help/helper';
import { FiEdit2, FiMessageSquare, FiSave, FiTrash2 } from 'react-icons/fi';
import { AuthContext } from '../../context/AuthContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../../api/api';

export const CommunityMini = ({ q }) => {
  const { id, title, tags = [], answers_count, author, created_at } = q;

  return (
    <Link
      to={`/forum/${id}`}
      className="flex gap-3 rounded-xl p-3 transition-colors duration-300 hover:bg-gray-50"
    >


      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="line-clamp-2 text-sm font-semibold leading-snug">{title}</p>



        <div className="flex items-center gap-2 text-[12px] text-gray-500">
          <div className="size-8">
            <Avatar name={author.name} />
          </div>
          <span className="truncate">{author.name}</span>
          <span>·</span>
          <span className="shrink-0">{formattedDate(created_at)}</span>

          {answers_count > 0 && (
            <span className="ml-auto flex shrink-0 items-center gap-1 font-semibold text-gray-500">
              <FiMessageSquare size={12} />
              {answers_count}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

const CommunityCard = ({ id, title, content, upvotes, tags = [], ansCount, authorName, authorId, uploaddate, avatar, isUpvoted = false }) => {
  const { user, token } = useContext(AuthContext)
  const [upvoted, setUpvoted] = useState(isUpvoted);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editContent, setEditContent] = useState(content ?? "");
  const hasContent = Boolean(content);
  const queryClient = useQueryClient();
  const voteQuestion = useMutation({
    mutationFn: () =>
      api.post(`/api/forum/questions/${id}/vote/`).then((res) => res.data),
    onSuccess: (data) => {
      setUpvoted(data?.upvoted);
      queryClient.invalidateQueries({ queryKey: ["form-questions"] });
      queryClient.invalidateQueries({ queryKey: ["forum-question", id] });
    },
    onError: (err) => {

      toast.error("Could not update vote.");
    },
  });
  const editQuestion = useMutation({
    mutationFn: (payload) => api.patch(`/api/forum/questions/${id}/`, payload).then((res) => res.data),
    onSuccess: () => {
      toast.success("Question updated.");
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ["form-questions"] });
      queryClient.invalidateQueries({ queryKey: ["forum-question", id] });
    },
    onError: (err) => {
      console.log(err, "Question");
      toast.error("Could not update question.")

    }

  });

  const handleSaveEdit = () => {
    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      toast.error("Title is required.");
      return;
    }
    if (trimmedTitle.length < 5) {
      toast.error("Title must be at least 5 characters.");
      return;
    }
    const trimmedContent = editContent.trim();
    if (hasContent && trimmedContent.length < 10) {
      toast.error("Details must be at least 10 characters.");
      return;
    }
    const titleChanged = trimmedTitle !== title;
    const contentChanged = hasContent && trimmedContent !== content;
    if (!titleChanged && !contentChanged) {
      setIsEditing(false);
      return;
    }
    const questionData = hasContent
      ? { title: trimmedTitle, content: trimmedContent }
      : { title: trimmedTitle };
    if (!editQuestion.isPending) editQuestion.mutate(questionData);
  };

  const deleteQuestion = useMutation({
    mutationFn: () => api.delete(`/api/forum/questions/${id}/`),
    onSuccess: () => {
      toast.success("Question deleted.");
      queryClient.invalidateQueries({ queryKey: ["form-questions"] });
      queryClient.invalidateQueries({ queryKey: ["forum-question", id] });
      queryClient.invalidateQueries({ queryKey: ["forum-question-answers", id] });
    },
    onError: (err) => toast.error("Could not delete question.")
  });
  return (
    <div className="card flex flex-col gap-3">
      {isEditing ? (
        <input
          autoFocus
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder='Question title'
          className="h-[42px] w-full rounded-[10px] border border-slate-200 bg-white px-3.5 text-base font-semibold text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
        />
      ) : (
        <Link to={`/forum/${id}`}>
          <span className='md:text-xl font-bold hover:text-primary transition-colors duration-300 ease-in-out'>{title}</span>
        </Link>
      )}

      {isEditing ? (
        hasContent && (
          <textarea
            rows={3}
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            placeholder='Question details'
            className="w-full resize-none rounded-[10px] border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
          />
        )
      ) : (
        content && (
          <p className="whitespace-pre-line break-words text-[15px] leading-7 text-slate-700">
            {content}
          </p>
        )
      )}

      <div className='flex gap-2 flex-wrap'>
        {
          tags.map((tag, index) => {
            return (
              <Badge badgeType="featured" key={index}>#{tag.name}</Badge>
            )
          }
          )
        }
      </div>

      <div className='flex items-center gap-2 text-gray-500 text-[10px] md:text-[14px]'>
        <div className="h-8 w-8">
          {avatar ? (
            <img
              src={avatar}
              alt="avatar-preview"
              className="min-w-full min-h-full object-contain rounded-full"

            />
          ) : (
            <div className="size-8">
              <Avatar name={authorName} />
            </div>
          )}

        </div>
        <p>
          {authorName}
          {user?.id === authorId && (
            <span className="ml-1 text-[12px] font-medium text-gray-400">
              (you)
            </span>
          )}
        </p>
        <p>{formattedDate(uploaddate)}</p>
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
              if (!voteQuestion.isPending) voteQuestion.mutate();
            }}
          />
          <span
            className={`min-w-4 text-center tabular-nums ${upvoted ? "text-primary" : ""
              }`}
          >
            {upvotes}
          </span>
        </div>

        <button type="button" className="action-pill hover:bg-slate-200">
          <FiMessageSquare size={15} />
          <span className="tabular-nums">{ansCount ?? 0}</span>
          <span className="hidden sm:inline">answers</span>
        </button>

        {/* {ansCount > 0 && (
          <Badge badgeType="published" className="!font-bold">Solved</Badge>
        )} */}

        {user?.id === authorId && (
          <div className="ml-auto flex items-center gap-2">
            {isEditing ? (
              <button
                type="button"
                title="Save"
                onClick={handleSaveEdit}
                disabled={editQuestion.isPending}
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
                  setEditTitle(title);
                  setEditContent(content ?? "");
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
              onClick={() => deleteQuestion.mutate()}
              disabled={deleteQuestion.isPending}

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

export default CommunityCard
