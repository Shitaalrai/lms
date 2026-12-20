import React, { useState } from "react";
import Section from "../../components/ui/Section";
import Button from "../../components/ui/Button";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { useQuery } from "@tanstack/react-query";
import { enrollments, learnercourseData } from "../../lib/mutationQueries/learner";
import Loader from "../../components/ui/Loader";

export const MyCoursesCard = ({
  thumbnail,
  title,
  trainer_name,
  progress,
  next,
  row = false,
}) => {
  const isCompleted = progress === "100%";

  if (row) {
    return (
      <div className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-[#E6E8F0] bg-white p-4 transition-all duration-200 hover:shadow-lg">
        {/* thumbnail */}
        <div className="h-[72px] w-[120px] shrink-0 overflow-hidden rounded-xl">
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* title, next lesson, progress */}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="truncate text-sm font-bold text-slate-900">{title}</h3>
          <span className="truncate text-xs text-gray-500">
            {next ? `Next: ${next}` : `by ${trainer_name}`}
          </span>
          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: progress }}
              />
            </div>
            <span className="w-9 shrink-0 text-right text-xs font-semibold text-slate-900">
              {progress}
            </span>
          </div>
        </div>

        {/* button */}
        <Button btnType="primary" className="shrink-0">
          {isCompleted ? "Certificate" : "Resume"}
        </Button>
      </div>
    );
  }

  return (
    <div className="courseCard group flex w-full flex-col overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-[10rem] shrink-0 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="mt-1 max-w-[30ch] truncate text-base font-bold text-slate-900">
          {title}
        </h3>
        <span className="text-[12px] font-semibold text-gray-500">
          by {trainer_name}
        </span>
        <div className="h-2 w-full rounded-2xl bg-gray-300">
          <div
            className="h-full rounded-2xl bg-primary"
            style={{ width: progress }}
          />
        </div>
        <span className="text-[12px] font-semibold text-gray-500">
          {progress} complete
        </span>
        <Button className="w-full" btnType="primary">
          {isCompleted ? "View Certificate" : "Continue"}
        </Button>
      </div>
    </div>
  );
};

const MyCoursesPage = () => {
  const { data: courseData, isPending } = useQuery(enrollments());
  const [progress, setProgress] = useState("inProgress");
  const getFilteredCourses = (cType) => {
    return courseData?.results?.filter((course) => {
      const value = parseInt(course.progress);

      if (cType === "completed") return value === 100;
      if (cType === "inProgress") return value > 0 && value < 100;
      if (cType === "notStarted") return value === 0;

      return true;
    });
  };

  const courseAmt = (cType) => getFilteredCourses(cType).length;

  const filteredCourses = getFilteredCourses(progress);
  if (isPending) return <Loader fullPage={true} label="" />;
  return (
    <>
      <DashboardSectionHeader
        title="My courses"
        subtitle="Courses you are enrolled in."
        className="mb-4"
      />
      <div className="flex gap-10 border-b border-gray-300   font-bold text-gray-500 text-[16px]">
        <span
          className={`${progress === "inProgress" ? "before:scale-x-100 text-primary " : "before:scale-x-0"}  hover:cursor-pointer courseBefore`}
          onClick={() => setProgress("inProgress")}
        >
          In progress ({courseAmt("inProgress")})
        </span>
        <span
          className={`${progress === "completed" ? "before:scale-x-100 text-primary " : "before:scale-x-0"} hover:cursor-pointer courseBefore`}
          onClick={() => setProgress("completed")}
        >
          Completed ({courseAmt("completed")})
        </span>
        <span
          className={`${progress === "notStarted" ? "before:scale-x-100 text-primary " : "before:scale-x-0"} hover:cursor-pointer courseBefore`}
          onClick={() => setProgress("notStarted")}
        >
          Not started ({courseAmt("notStarted")})
        </span>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-6">
        {filteredCourses.map((course, index) => {
          return (
            <MyCoursesCard
              key={course.id}
              {...course.course}
              progress={course.progress}
            />
          );
        })}
      </div>
    </>
  );
};

export default MyCoursesPage;
