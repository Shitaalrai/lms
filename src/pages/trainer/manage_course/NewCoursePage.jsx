import React, { useState } from "react";
import DashboardSectionHeader from "../../../components/ui/DashboardSectionHeader";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa6";
import Tag from "../../../components/ui/Tag";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategories } from "../../../lib/mutationQueries/trainer";
import Loader from "../../../components/ui/Loader";
import toast from "react-hot-toast";
import api from "../../../api/api";
import { useNavigate } from "react-router-dom";

const NewCoursePage = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate()
  const { data: categoryList, isPending: categoryPending } = useQuery(getCategories())
  const queryClient = useQueryClient()
  const postNewCourse = useMutation({
    mutationFn: (payload) => api.post("/api/courses/", payload),
    onSuccess: () => {
      setTitle("")
      setCategory("")
      toast.success("Course created")
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] })
      navigate("/trainer/courses")
    }
  })

  if (categoryPending) return <Loader fullPage={true} label="" />
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { title, category }
    postNewCourse.mutate(payload)
  }
  return (
    <>
      <DashboardSectionHeader
        title="Create a course"
        subtitle="Start with a title and a category. You can change everything later."
      />
      <form onSubmit={handleSubmit} className="mt-6 card flex flex-col gap-4 w-fit">
        <Input
          id="title"
          name="title"
          type="text"
          label="Course title"
          placeholder="e.g. React & Next.js Bootcamp"
          onChange={(e) => setTitle(e.target.value)}
          maxLength={300}
          value={title}
        />
        <div className="flex flex-col gap-1">
          <p className="mb-1.5 block text-[13px] font-semibold text-slate-900">
            Category
          </p>
          <div className="grid grid-cols-3 md:flex gap-2.5">
            {(categoryList ?? []).map((c) => (
              <Tag
                key={c.id}
                onClick={() => setCategory(c.id)}
                tagType={
                  c.id === category ? "selected" : "chip"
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
          <Button btnType="secondary" type="button" onClick={(e) => {
            e.stopPropagation()
            navigate(-1)
          }}>Cancel</Button>
          <Button btnType="primary" type="submit" disabled={title.trim().length < 3 || !category} isLoading={postNewCourse.isPending}>
            Create and continue <FaArrowRight />
          </Button>
        </div>
      </form>
    </>
  );
};

export default NewCoursePage;
