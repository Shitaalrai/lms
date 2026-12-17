import React from "react";
import DashboardSectionHeader from "../../../components/ui/DashboardSectionHeader";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa6";
import { Navigate, useNavigate, useOutletContext } from "react-router-dom";

const CourseBuilderPage = ({
  title = "Create a course",
  subtitle = "Start with a title and a category. You can change everything later.",
  submitLabel = "Create and continue",
  courseTitle = ""
}) => {
  const navigate = useNavigate();
  const courseCategories = [
    {
      id: "cat-01",
      parent: null,
      name: "Programming",
      slug: "programming",
      description: "Learn to code",
      is_active: true,
      children_count: "3",
      course_count: 0,
      is_leaf: false,
      full_path: "Programming",
    },
    {
      id: "cat-02",
      parent: "cat-01",
      name: "Web Development",
      slug: "web-development",
      description: "",
      is_active: true,
      children_count: "3",
      course_count: 0,
      is_leaf: false,
      full_path: "Programming > Web Development",
    },
    {
      id: "cat-03",
      parent: "cat-02",
      name: "React",
      slug: "react",
      description: "",
      is_active: true,
      children_count: "0",
      course_count: 42,
      is_leaf: true,
      full_path: "Programming > Web Development > React",
    },
    {
      id: "cat-04",
      parent: "cat-02",
      name: "Node.js",
      slug: "nodejs",
      description: "",
      is_active: true,
      children_count: "0",
      course_count: 28,
      is_leaf: true,
      full_path: "Programming > Web Development > Node.js",
    },
    {
      id: "cat-05",
      parent: "cat-02",
      name: "CSS & Tailwind",
      slug: "css-tailwind",
      description: "",
      is_active: false,
      children_count: "0",
      course_count: 0,
      is_leaf: true,
      full_path: "Programming > Web Development > CSS & Tailwind",
    },
    {
      id: "cat-06",
      parent: "cat-01",
      name: "Mobile Development",
      slug: "mobile-development",
      description: "",
      is_active: true,
      children_count: "2",
      course_count: 0,
      is_leaf: false,
      full_path: "Programming > Mobile Development",
    },
    {
      id: "cat-07",
      parent: "cat-06",
      name: "Flutter",
      slug: "flutter",
      description: "",
      is_active: true,
      children_count: "0",
      course_count: 24,
      is_leaf: true,
      full_path: "Programming > Mobile Development > Flutter",
    },
    {
      id: "cat-08",
      parent: "cat-06",
      name: "React Native",
      slug: "react-native",
      description: "",
      is_active: true,
      children_count: "0",
      course_count: 15,
      is_leaf: true,
      full_path: "Programming > Mobile Development > React Native",
    },
    {
      id: "cat-09",
      parent: "cat-01",
      name: "Data & AI",
      slug: "data-ai",
      description: "",
      is_active: true,
      children_count: "0",
      course_count: 15,
      is_leaf: true,
      full_path: "Programming > Data & AI",
    },
    {
      id: "cat-10",
      parent: null,
      name: "Design",
      slug: "design",
      description: "",
      is_active: true,
      children_count: "2",
      course_count: 0,
      is_leaf: false,
      full_path: "Design",
    }]
  return (
    <>
      <DashboardSectionHeader
        title={title}
        subtitle={subtitle}
      />
      <div className="mt-6 card flex flex-col gap-4 w-fit">
        <Input
          id="courseTitle"
          name="courseTitle"
          type="text"
          value={courseTitle}
          label={"Course title"}
          placeholder="e.g. React & Next.js Bootcamp"
        />
        <div className="flex flex-col gap-1">
          <p className="mb-1.5 block text-[13px] font-semibold text-slate-900">
            Category
          </p>
          <div className="grid grid-cols-3 md:flex gap-2.5">
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Web Development
            </Button>
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Design
            </Button>
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Data
            </Button>
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Languages
            </Button>
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Mobile
            </Button>
            <Button
              btnType="secondary"
              className="hover:bg-black! hover:text-white!"
            >
              Business
            </Button>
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
          <Button btnType="secondary" onClick={()=>{navigate(-1)}
          }>Cancel</Button>
          <Button btnType="primary">{submitLabel} <FaArrowRight /></Button>
        </div>
      </div>
    </>
  );
};

export default CourseBuilderPage;
