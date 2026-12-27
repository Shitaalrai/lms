import React, { useEffect, useMemo, useState } from "react";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import Input from "../../../components/ui/Input";
import { useOutletContext } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import api from "../../../api/api";

/*
  This page shows the settings of one course:
  - Course Status (draft / pending review / approved / rejected)
  - Difficulty Level
  - Course Thumbnail
  - Course Link
  - Archive

  The course data comes from the parent page (CourseEditPage) through
  useOutletContext().
*/

const difficultyOptions = ["beginner", "intermediate", "advanced", "all"];

// Text and badge to show for each course status.
const STATUS_INFO = {
  draft: {
    label: "Draft",
    badge: "draft",
    message: "Only you can see this course. Submit it when it is ready.",
  },
  in_review: {
    label: "Pending review",
    badge: "pending",
    message: "Your course is waiting for an admin to review it.",
  },
  published: {
    label: "Approved",
    badge: "published",
    message: "Your course is approved and visible to learners.",
  },
  rejected: {
    label: "Rejected",
    badge: "rejected",
    message: "Fix the admin note below, then submit the course again.",
  },
  archived: {
    label: "Archived",
    badge: "draft",
    message: "This course is archived and hidden from learners.",
  },
};

// The API usually sends the reason as "rejection_reason".
// We also check a few other possible names just in case.
const getRejectionReason = (course) =>
  course?.rejection_reason ||
  course?.reject_reason ||
  course?.admin_note ||
  course?.reason ||
  "";

const CourseSettingsPage = () => {
  const { courseData } = useOutletContext();
  const queryClient = useQueryClient();
  const courseUrl = `${window.location.origin}/courses/${courseData.slug}`;

  const [difficulty, setDifficulty] = useState(
    courseData?.difficulty_level || "beginner",
  );
  const [thumbnailFile, setThumbnailFile] = useState(null);

  // Local preview of the image the user picked before uploading it.
  const previewUrl = useMemo(
    () => (thumbnailFile ? URL.createObjectURL(thumbnailFile) : null),
    [thumbnailFile],
  );

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const thumbnailPreview =
    previewUrl || courseData?.thumbnail || "/images/no-image.svg";

  // Reload the course after any change, so the page shows fresh data.
  const refreshCourse = () => {
    queryClient.invalidateQueries({
      queryKey: ["Single-Course-Data", courseData.slug],
    });
    queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
  };

  // ---- Course status ----

  const status = courseData?.status || "draft";
  const statusInfo = STATUS_INFO[status] ?? STATUS_INFO.draft;
  const rejectionReason = getRejectionReason(courseData);

  // Draft and rejected courses can be sent for review.
  const canSubmitForReview = status === "draft" || status === "rejected";

  const submitForReview = useMutation({
    mutationFn: () =>
      api.post(`/api/courses/${courseData.id}/submit-for-review/`),
    onSuccess: () => {
      toast.success("Course submitted for review.");
      refreshCourse();
    },
    onError: (error) => {
      const data = error?.response?.data;
      const message =
        typeof data?.detail === "string"
          ? data.detail
          : typeof data === "string"
            ? data
            : "Could not submit course for review.";
      toast.error(message);
    },
  });

  // ---- Difficulty level ----

  const updateDifficulty = useMutation({
    mutationFn: (difficulty_level) =>
      api.patch(`/api/courses/${courseData.slug}/`, { difficulty_level }),
    onSuccess: () => {
      toast.success("Difficulty level updated.");
      refreshCourse();
    },
    onError: (error) => {
      setDifficulty(courseData?.difficulty_level || "beginner");
      toast.error(
        error?.response?.data?.detail ?? "Could not update difficulty level.",
      );
    },
  });

  const handleDifficultyChange = (e) => {
    const value = e.target.value;
    setDifficulty(value);
    updateDifficulty.mutate(value);
  };

  // ---- Thumbnail ----

  const updateThumbnail = useMutation({
    mutationFn: (file) => {
      const formData = new FormData();
      formData.append("thumbnail", file);
      return api.patch(`/api/courses/${courseData.slug}/`, formData);
    },
    onSuccess: () => {
      toast.success("Thumbnail updated.");
      refreshCourse();
      setThumbnailFile(null);
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.thumbnail?.[0] ??
          error?.response?.data?.detail ??
          "Could not update thumbnail.",
      ),
  });

  return (
    <div className="flex flex-col gap-4">
      {/* Course Status */}
      <div className="card">
        <p className="text-md font-bold border-b border-b-gray-200 pb-2">
          Course Status
        </p>

        <div className="py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {canSubmitForReview && (
              <p className="text-[13px] font-bold">{statusInfo.label}</p>
            )}
            <p className="text-gray-500 text-[12px] w-[13rem] md:w-auto">
              {statusInfo.message}
            </p>

            {/* Show the admin's reason when the course was rejected. */}
            {status === "rejected" && (
              <p className="mt-2 text-[12px] font-semibold text-red-600">
                Admin note:{" "}
                {rejectionReason || "No reason was provided by the admin."}
              </p>
            )}
          </div>

          {/* Right corner: Submit button, or the status badge when no button is needed. */}
          <div className="sm:shrink-0">
            {canSubmitForReview ? (
              <Button
                btnType="primary"
                isLoading={submitForReview.isPending}
                onClick={() => submitForReview.mutate()}
              >
                Submit for review
              </Button>
            ) : (
              <Badge badgeType={statusInfo.badge}>{statusInfo.label}</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Difficulty Level */}
      <div className="card">
        <p className="text-md font-bold">Difficulty Level</p>
        <p className="text-gray-500 text-[12px]">
          Choose who this course is suitable for.
        </p>
        <div className="pt-3">
          <select
            id="difficulty_level"
            name="difficulty_level"
            value={difficulty}
            onChange={handleDifficultyChange}
            disabled={updateDifficulty.isPending}
            className="h-[42px] w-full rounded-[10px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {difficultyOptions.map((level) => (
              <option key={level} value={level}>
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Course Thumbnail */}
      <div className="card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-md font-bold">Course Thumbnail</p>
            <p className="text-gray-500 text-[12px]">
              Upload a cover image learners will see in the catalog.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:justify-end">
            <label
              htmlFor="course-thumbnail"
              className="btn btn-secondary cursor-pointer"
            >
              <FiUploadCloud size={18} />
              {thumbnailFile ? "Change image" : "Choose image"}
            </label>
            <Button
              btnType="primary"
              disabled={!thumbnailFile}
              isLoading={updateThumbnail.isPending}
              onClick={() => updateThumbnail.mutate(thumbnailFile)}
            >
              Update thumbnail
            </Button>
          </div>
        </div>

        <input
          id="course-thumbnail"
          type="file"
          accept="image/*"
          className="hidden"
          onClick={(e) => {
            e.target.value = "";
          }}
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            if (file && !file.type.startsWith("image/")) {
              toast.error("Please choose an image file.");
              return;
            }
            setThumbnailFile(file);
          }}
        />

        <div className="mt-4">
          <div className="aspect-video w-full max-w-md overflow-hidden rounded-xl bg-slate-50">
            <img
              src={thumbnailPreview}
              alt="Course thumbnail preview"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Course Link */}
      <div className="card">
        <p className="text-md font-bold mb-1">Course Link</p>
        <p className="text-gray-500 text-[12px]">
          Learners open your course at this address. It cannot be changed.
        </p>
        <div className="py-3 flex gap-2">
          <div className="w-[95%]">
            <Input value={courseUrl} readOnly />
          </div>
          <div>
            <a href={courseUrl} target="_blank" rel="noopener noreferrer">
              <Button btnType="secondary">View</Button>
            </a>
          </div>
        </div>
      </div>

      {/* Archive */}
      <div className="card !border-red-300">
        <p className="text-md font-bold border-b border-b-gray-200 pb-2">
          Archive this course
        </p>
        <div className="py-3 flex justify-between">
          <div>
            <p className="text-[13px] font-bold">Archive course</p>
            <p className="text-gray-500 text-[12px]">
              The course is hidden from learners and from search. You can bring
              it back at any time.
            </p>
          </div>
          <div>
            <Button btnType="reject">Archive</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSettingsPage;
