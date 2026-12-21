import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import api from "../../api/api";

const SuspendTrainerModal = ({ trainer, onClose }) => {
  const queryClient = useQueryClient();
  const unsuspend = trainer?.is_suspended;
  const action = unsuspend ? "Unsuspend" : "Suspend";
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const toggleSuspend = useMutation({
    mutationFn: ({ id, is_suspended, reason }) => {
      const apiUrl = is_suspended
        ? `/api/admin/trainers/profiles/${id}/unsuspend/`
        : `/api/admin/trainers/profiles/${id}/suspend/`;

      return api.post(apiUrl, { reason });
    },
    onSuccess: () => {
      toast.success(unsuspend ? "Unsuspended" : "Suspended");
      queryClient.invalidateQueries({ queryKey: ["admin-trainers"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.detail ?? "Could not update trainer status.",
      ),
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = reason.trim();
    if (!unsuspend && !trimmed) {
      setError("Give a reason.");
      return;
    }

    toggleSuspend.mutate({
      id: trainer.id,
      is_suspended: unsuspend,
      reason: trimmed,
    });
  };

  const isPending = toggleSuspend.isPending;

  return (
    <Modal
      title={`${action} trainer`}
      subtitle={`${trainer?.user?.name} will ${
        unsuspend
          ? "regain access to their trainer account"
          : "lose access to their trainer account"
      }.`}
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div>
          <label
            htmlFor="suspend-reason"
            className="mb-1.5 block text-[13px] font-semibold text-slate-900"
          >
            {unsuspend ? "Reason (optional)" : "Reason"}
          </label>
          <textarea
            id="suspend-reason"
            name="reason"
            rows={3}
            placeholder={
              unsuspend ? "e.g. Appeal accepted" : "e.g. Policy violation"
            }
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
          <Button
            type="submit"
            btnType={unsuspend ? "primary" : "reject"}
            isLoading={isPending}
          >
            {action} trainer
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default SuspendTrainerModal;
