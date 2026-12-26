import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import api from "../../api/api";

const getArticleHtml = (articleContent) => {
  if (!articleContent) return "";
  if (typeof articleContent === "string") return articleContent;
  return articleContent.content ?? "";
};

const EditArticleModal = ({ lesson, courseId, onClose }) => {
  const queryClient = useQueryClient();
  const initialContent = getArticleHtml(lesson?.article_content);
  const hasArticle = Boolean(initialContent);
  const [articleContent, setArticleContent] = useState(initialContent);

  const saveArticle = useMutation({
    mutationFn: (content) =>
      api.put(`/api/courses/lessons/${lesson.id}/article/`, { content }),
    onSuccess: () => {
      toast.success("Article saved.");
      queryClient.invalidateQueries({
        queryKey: ["course-curriculum", courseId],
      });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.content?.[0] ??
          error?.response?.data?.detail ??
          "Could not save article.",
      ),
  });

  const isPending = saveArticle.isPending;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!articleContent.trim()) {
      toast.error("Article content is required.");
      return;
    }
    saveArticle.mutate(articleContent);
  };

  return (
    <Modal
      className="max-w-2xl"
      title={hasArticle ? "Edit article" : "Add article"}
      subtitle="This content is shown when students open the lesson."
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <div>
          <label
            htmlFor={`lesson-article-${lesson.id}`}
            className="mb-1.5 block text-[13px] font-semibold text-slate-900"
          >
            Article content
          </label>
          <textarea
            id={`lesson-article-${lesson.id}`}
            name="article_content"
            value={articleContent}
            onChange={(e) => setArticleContent(e.target.value)}
            rows={14}
            placeholder="<p>Write your lesson content here...</p>"
            disabled={isPending}
            className="w-full resize-y rounded-[10px] border border-slate-200 bg-white p-3 font-mono text-[13px] leading-relaxed text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)] disabled:opacity-60"
            autoFocus
          />
          <p className="mt-1.5 text-[12px] text-gray-400">
            Supports HTML tags like &lt;p&gt;, &lt;h2&gt;, &lt;ul&gt;,
            &lt;li&gt;, and &lt;a&gt;.
          </p>
        </div>
        <div className="flex justify-end gap-3">
          <Button btnType="secondary" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            btnType="primary"
            isLoading={isPending}
            disabled={!articleContent.trim()}
          >
            Save article
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditArticleModal;
