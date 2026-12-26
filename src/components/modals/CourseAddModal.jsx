import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import Input from "../ui/Input";
import api from "../../api/api";

const CourseAddModal = ({ section, courseId, cancel }) => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [isPreview, setIsPreview] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const createLesson = useMutation({
    mutationFn: (payload) =>
      api.post(`/api/courses/sections/${section.id}/lessons/`, payload),
    onSuccess: () => {
      toast.success("Lesson created.");
      queryClient.invalidateQueries({
        queryKey: ["course-curriculum", courseId],
      });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      cancel();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.title?.[0] ??
          error?.response?.data?.detail ??
          "Could not create lesson.",
      ),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) {
      toast.error("Lesson title is required.");
      return;
    }
    createLesson.mutate({
      title: nextTitle,
      is_preview: isPreview,
      is_active: isActive,
    });
  };

  const isPending = createLesson.isPending;

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 ring-primary ring-2 ring-offset-1 rounded-xl border border-gray-200 p-4"
    >
      <p className="text-[14px] font-semibold">Add lesson</p>
      <p className="text-[12px] text-gray-400">
        Section {section.order} · {section.title}
      </p>

      <div className="mt-3 flex flex-col gap-3">
        <Input
          id={`lesson-title-${section.id}`}
          name="title"
          label="Lesson title"
          placeholder="Building a to-do app"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={255}
          disabled={isPending}
          autoFocus
        />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold">Free preview</p>
            <p className="text-[12px] text-gray-400">
              Anyone can watch this lesson before buying.
            </p>
          </div>
          <input
            type="checkbox"
            checked={isPreview}
            onChange={(e) => setIsPreview(e.target.checked)}
            disabled={isPending}
            className="size-4 shrink-0 cursor-pointer accent-primary"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold">Active</p>
            <p className="text-[12px] text-gray-400">
              Inactive lessons are hidden from learners.
            </p>
          </div>
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            disabled={isPending}
            className="size-4 shrink-0 cursor-pointer accent-primary"
          />
        </div>

        <div className="flex justify-end gap-3">
          <Button btnType="secondary" onClick={cancel} disabled={isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            btnType="primary"
            isLoading={isPending}
            disabled={!title.trim()}
          >
            Create lesson
          </Button>
        </div>
      </div>
    </form>
  );
};

export default CourseAddModal;
