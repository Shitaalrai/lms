import React, { useEffect, useMemo, useState } from "react";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { useOutletContext } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FiUploadCloud } from "react-icons/fi";
import api from "../../../api/api";

const difficultyOptions = ["beginner", "intermediate", "advanced", "all"];

const CourseSettingsPage = () => {
  const { courseData } = useOutletContext();
  const queryClient = useQueryClient();
  const courseUrl = `${window.location.origin}/courses/${courseData.slug}`;

  const [difficulty, setDifficulty] = useState(courseData?.difficulty_level || "beginner");
  const [thumbnailFile, setThumbnailFile] = useState(null);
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

  const updateDifficulty = useMutation({
    mutationFn: (difficulty_level) =>
      api.patch(`/api/courses/${courseData.slug}/`, { difficulty_level }),
    onSuccess: () => {
      toast.success("Difficulty level updated.");
      queryClient.invalidateQueries({
        queryKey: ["Single-Course-Data", courseData.slug],
      });
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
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

  const updateThumbnail = useMutation({
    mutationFn: (file) => {
      const formData = new FormData();
      formData.append("thumbnail", file);
      return api.patch(`/api/courses/${courseData.slug}/`, formData);
    },
    onSuccess: async () => {
      toast.success("Thumbnail updated.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["Single-Course-Data", courseData.slug],
        }),
        queryClient.invalidateQueries({ queryKey: ["trainer-courses"] }),
      ]);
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
      <div className="card">
        <p className="text-md font-bold border-b border-b-gray-200 pb-2">Course Status</p>
        <div className="py-3 flex justify-between">
          <div>
            <p className="text-[13px] font-bold ">Draft</p>
            <p className="text-gray-500 text-[12px] w-[13rem] md:w-auto">only you can see this course. Submit it when it is ready.</p>
          </div>
          <div>
            <Button btnType="primary">Submit for review</Button>
          </div>
        </div>

      </div>

      <div className="card">
        <p className="text-md font-bold">Difficulty Level</p>
        <p className="text-gray-500 text-[12px]">Choose who this course is suitable for.</p>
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

      <div className="card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-md font-bold">Course Thumbnail</p>
            <p className="text-gray-500 text-[12px]">Upload a cover image learners will see in the catalog.</p>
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

      <div className="card">
        <p className="text-md font-bold mb-1">Course Link</p>
        <p className="text-gray-500 text-[12px]">Learners open your course at this address. It cannot be changed.</p>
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

      <div className="card !border-red-300">
        <p className="text-md font-bold border-b border-b-gray-200 pb-2">Archive this course</p>
        <div className="py-3 flex justify-between">
          <div>
            <p className="text-[13px] font-bold ">Archive course</p>
            <p className="text-gray-500 text-[12px]">The course is hidden from learners and from search. You can brint it back at any time.</p>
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
