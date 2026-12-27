import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import api from "../../api/api";

const RejectCourseModal = ({ course, onClose }) => {
  const queryClient = useQueryClient();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const rejectCourse = useMutation({
    mutationFn: ({ id, reason }) =>
      api.post(`/api/admin/courses/${id}/reject/`, { reason }),
    onSuccess: () => {
      toast.success("Course rejected.");
      queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      queryClient.invalidateQueries({ queryKey: ["admin-overview"] });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? "Could not reject course.",
      ),
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = reason.trim();
    if (!trimmed) {
      setError("Give a rejection reason.");
      return;
    }

    rejectCourse.mutate({ id: course.id, reason: trimmed });
  };

  const isPending = rejectCourse.isPending;

  return (
    <Modal
      title="Reject course"
      subtitle={`${course.title} will be rejected. Tell the trainer what to fix.`}
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div>
          <label
            htmlFor="rejection-reason"
            className="mb-1.5 block text-[13px] font-semibold text-slate-900"
          >
            Rejection reason
          </label>
          <textarea
            id="rejection-reason"
            name="reason"
            rows={3}
            maxLength={1000}
            placeholder="e.g. Add a thumbnail and at least 5 lessons."
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              if (error) setError("");
            }}
            disabled={isPending}
            className={`w-full rounded-[10px] border bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 ${
              error ? "border-red-400" : "border-slate-200"
            }`}
          />
          {error && <p className="mt-1 text-[12px] text-red-500">{error}</p>}
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <Button btnType="secondary" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button type="submit" btnType="reject" isLoading={isPending}>
            Reject course
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default RejectCourseModal;
