import React from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { FaArrowRight } from "react-icons/fa6";

const CourseBuilderPage = () => {
  return (
    <>
      <DashboardSectionHeader
        title="Create a course"
        subtitle="Start with a title and a category. You can change everything later."
      />
      <div className="mt-6 card flex flex-col gap-4 w-fit">
        <Input
          id="courseTitle"
          name="courseTitle"
          type="text"
          label={"Course title"}
          placeholder="React & Next.js Bootcamp"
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
          <Button btnType="secondary">Cancel</Button>
          <Button btnType="primary">Create and continue <FaArrowRight /></Button>
        </div>
      </div>
    </>
  );
};

export default CourseBuilderPage;
