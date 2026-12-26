import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import api from "../../api/api";

const EditDocumentModal = ({ lesson, courseId, onClose }) => {
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const existingUrl =
    typeof lesson?.document === "string"
      ? lesson.document
      : lesson?.document?.file;

  const uploadDocument = useMutation({
    mutationFn: (nextFile) => {
      const formData = new FormData();
      formData.append("file", nextFile);
      return api.put(`/api/courses/lessons/${lesson.id}/document/`, formData);
    },
    onSuccess: () => {
      toast.success("Document uploaded.");
      queryClient.invalidateQueries({
        queryKey: ["course-curriculum", courseId],
      });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      onClose();
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.file?.[0] ??
          error?.response?.data?.detail ??
          "Could not upload document.",
      ),
  });

  const isPending = uploadDocument.isPending;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Choose a document to upload.");
      return;
    }
    uploadDocument.mutate(file);
  };

  return (
    <Modal
      className="max-w-xl"
      title="Upload new document"
      subtitle="Students can open and view this document from the lesson."
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        {existingUrl && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[13px] text-slate-600">
            <p className="font-semibold text-slate-900">Current document</p>
            <a
              href={existingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block break-all text-primary hover:underline"
            >
              {existingUrl}
            </a>
          </div>
        )}

        <div>
          <input
            id={`lesson-document-${lesson.id}`}
            type="file"
            className="hidden"
            disabled={isPending}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          <label
            htmlFor={`lesson-document-${lesson.id}`}
            className={`btn btn-secondary inline-flex cursor-pointer items-center gap-2 ${
              isPending ? "pointer-events-none opacity-55" : ""
            }`}
          >
            <FiUploadCloud size={18} /> {file ? "Change file" : "Choose file"}
          </label>
          <p className="mt-2 text-[12px] text-gray-500">
            {file
              ? file.name
              : "No file chosen. PDF files preview best in the lesson viewer."}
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
            disabled={!file}
          >
            Upload document
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditDocumentModal;
