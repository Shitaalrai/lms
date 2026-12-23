import React, { useState } from "react";
import DashboardSectionHeader from "../../../components/ui/DashboardSectionHeader";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate, useOutletContext } from "react-router-dom";
import Tag from "../../../components/ui/Tag";
import TagInput from "../../../components/ui/TagInput";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../../api/api";

const CourseBasicPage = () => {
  const { courseData, categoryList } = useOutletContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: courseData?.title ?? "",
    subtitle: courseData?.subtitle ?? "",
    description: courseData?.description ?? "",
    selectedCategory: courseData?.category?.id ?? "",
  });
  const [tags, setTags] = useState(courseData?.tags?.map((tag) => tag.name) ?? []);
  const queryClient = useQueryClient();

  const changeCategory = (cId) => {
    setFormData((prev) => ({ ...prev, selectedCategory: cId }));
  };

  const updateCourse = useMutation({
    mutationFn: ({ slug, data }) => api.patch(`/api/courses/${slug}/`, data),
    onSuccess: () => {
      toast.success("Course updated");
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      queryClient.invalidateQueries({
        queryKey: ["Single-Course-Data", courseData?.slug],
      });
    },
  });

  const submitChanges = () => {
    updateCourse.mutate({
      slug: courseData?.slug,
      data: {
        title: formData.title,
        subtitle: formData.subtitle,
        description: formData.description,
        category_id: formData.selectedCategory,
        tags: tags.map((name) => ({ name })),
      },
    });
  };

  return (
    <>
      <DashboardSectionHeader
        title="Edit course"
        subtitle="Update the course details and category. Your changes are saved with this course."
      />
      <div className="mt-6 card flex flex-col gap-4 w-full max-w-2xl">
        <Input
          id="courseTitle"
          name="courseTitle"
          type="text"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
          label="Course title"
          placeholder="e.g. React & Next.js Bootcamp"
          maxLength={300}
        />
        <Input
          id="courseSubtitle"
          name="courseSubtitle"
          type="text"
          value={formData.subtitle}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, subtitle: e.target.value }))
          }
          label="Subtitle"
          placeholder="A short tagline for your course"
          maxLength={400}
        />
        <div>
          <label
            htmlFor="courseDescription"
            className="mb-1.5 block text-[13px] font-semibold text-slate-900"
          >
            Description
          </label>
          <textarea
            id="courseDescription"
            name="courseDescription"
            rows={5}
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Describe what learners will learn and what the course covers."
            className="w-full resize-y rounded-[10px] border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] placeholder:text-slate-500 focus:border-slate-400 focus:ring-4 focus:ring-slate-200/60 focus:shadow-[0_0_12px_rgba(148,163,184,0.35)]"
          />
        </div>
        <TagInput
          id="courseTags"
          name="courseTags"
          label="Tags"
          value={tags}
          onChange={setTags}
          placeholder="Type a tag and press Enter"
        />
        <div className="flex flex-col gap-1">
          <p className="mb-1.5 block text-[13px] font-semibold text-slate-900">
            Category
          </p>
          <div className="grid grid-cols-3 md:flex gap-2.5">
            {(categoryList ?? []).map((c) => (
              <Tag
                key={c.id}
                onClick={() => changeCategory(c.id)}
                tagType={
                  c.id === formData.selectedCategory ? "selected" : "chip"
                }
              >
                {c.name}
              </Tag>
            ))}
          </div>
        </div>
        <div className="card bg-gray-100!">
          <p className="text-gray-500 text-[13px] font-semibold">
            After this you can add the description, price, thumbnail, sections
            and lessons. Your course stays a draft until you submit it for
            review.
          </p>
        </div>
        <div className="flex justify-between items-center">
          <Button
            btnType="secondary"
            onClick={() => {
              navigate(-1);
            }}
          >
            Cancel
          </Button>
          <Button
            btnType="primary"
            onClick={submitChanges}
            isLoading={updateCourse.isPending}
          >
            Update changes <FaArrowRight />
          </Button>
        </div>
      </div>
    </>
  );
};

export default CourseBasicPage;
