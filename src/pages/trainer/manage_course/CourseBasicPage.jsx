import React, { useState } from "react";
import DashboardSectionHeader from "../../../components/ui/DashboardSectionHeader";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate, useOutletContext } from "react-router-dom";
import Tag from "../../../components/ui/Tag";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import api from "../../../api/api";

const CourseBasicPage = () => {
  const { courseData, categoryList } = useOutletContext();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: courseData?.title ?? "",
    selectedCategory: courseData?.category?.id ?? "",
  });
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
        category_id: formData.selectedCategory,
      },
    });
  };

  return (
    <>
      <DashboardSectionHeader
        title="Edit course"
        subtitle="Update the course title and category. Your changes are saved with this course."
      />
      <div className="mt-6 card flex flex-col gap-4 w-fit">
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
          <p className="text-gray-500 text-[13px] font-semibold w-full md:w-[40rem]">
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
