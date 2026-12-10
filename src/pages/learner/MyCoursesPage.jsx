import React, { useState } from 'react'
import Section from '../../components/ui/Section'
import Button from '../../components/ui/Button'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'

export const MyCoursesCard = ({ thumbnail, title, trainer_name, progress, next, row = false }) => {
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
              <div className="h-full rounded-full bg-primary" style={{ width: progress }} />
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
        <h3 className="mt-1 max-w-[30ch] truncate text-base font-bold text-slate-900">{title}</h3>
        <span className="text-[12px] font-semibold text-gray-500">by {trainer_name}</span>
        <div className="h-2 w-full rounded-2xl bg-gray-300">
          <div className="h-full rounded-2xl bg-primary" style={{ width: progress }} />
        </div>
        <span className="text-[12px] font-semibold text-gray-500">{progress} complete</span>
        <Button className="w-full" btnType="primary">
          {isCompleted ? "View Certificate" : "Continue"}
        </Button>
      </div>
    </div>
  );
};



const MyCoursesPage = () => {
  const courseData = [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "course": {
        "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "title": "Complete React.js Development",
        "slug": "complete-react-js-development",
        "trainer_name": "John Smith",
        "thumbnail": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
        "difficulty_level": "beginner"
      },
      "progress": "75%",
      "created_at": "2026-12-09T06:22:34.871Z"
    },
    {
      "id": "4ab96f75-6828-4673-c4fd-3d074a77bgb7",
      "course": {
        "id": "4ab96f75-6828-4673-c4fd-3d074a77bgb7",
        "title": "Advanced Node.js and Express",
        "slug": "advanced-node-js-express",
        "trainer_name": "Michael Brown",
        "thumbnail": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
        "difficulty_level": "advanced"
      },
      "progress": "45%",
      "created_at": "2026-12-08T10:15:20.000Z"
    },
    {
      "id": "5bc07a86-7939-4784-d5ge-4e185h88chc8",
      "course": {
        "id": "5bc07a86-7939-4784-d5ge-4e185h88chc8",
        "title": "Python Programming Fundamentals",
        "slug": "python-programming-fundamentals",
        "trainer_name": "Sarah Wilson",
        "thumbnail": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
        "difficulty_level": "beginner"
      },
      "progress": "100%",
      "created_at": "2026-12-07T08:30:00.000Z"
    },
    {
      "id": "6cd18b97-804a-4895-e6hf-5f296i99did9",
      "course": {
        "id": "6cd18b97-804a-4895-e6hf-5f296i99did9",
        "title": "Full Stack Web Development with MERN",
        "slug": "full-stack-web-development-mern",
        "trainer_name": "David Miller",
        "thumbnail": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
        "difficulty_level": "intermediate"
      },
      "progress": "20%",
      "created_at": "2026-12-06T14:45:10.000Z"
    },
    {
      "id": "7de29ca8-915b-4906-f7ig-6g307j00eje0",
      "course": {
        "id": "7de29ca8-915b-4906-f7ig-6g307j00eje0",
        "title": "UI/UX Design Essentials",
        "slug": "ui-ux-design-essentials",
        "trainer_name": "Emily Johnson",
        "thumbnail": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
        "difficulty_level": "intermediate"
      },
      "progress": "60%",
      "created_at": "2026-12-05T09:12:45.000Z"
    }
  ]
  const [progress, setProgress] = useState("inProgress");
  const getFilteredCourses = (cType) => {
    return courseData.filter((course) => {
      const value = parseInt(course.progress);

      if (cType === "completed") return value === 100;
      if (cType === "inProgress") return value > 0 && value < 100;
      if (cType === "notStarted") return value === 0;

      return true;
    });
  };

  const courseAmt = (cType) => getFilteredCourses(cType).length;

  const filteredCourses = getFilteredCourses(progress);
  return (
    <>
      <DashboardSectionHeader
        title="My courses"
        subtitle="Courses you are enrolled in."
        className="mb-4"
       
      />
      <div className='flex gap-10 border-b border-gray-300   font-bold text-gray-500 text-[16px]'>
        <span className={`${progress === "inProgress" ? "before:scale-x-100 text-primary " : "before:scale-x-0"}  hover:cursor-pointer courseBefore`} onClick={() => setProgress("inProgress")} >In progress ({courseAmt("inProgress")})</span>
        <span className={`${progress === "completed" ? "before:scale-x-100 text-primary " : "before:scale-x-0"} hover:cursor-pointer courseBefore`} onClick={() => setProgress("completed")}>Completed ({courseAmt("completed")})</span>
        <span className={`${progress === "notStarted" ? "before:scale-x-100 text-primary " : "before:scale-x-0"} hover:cursor-pointer courseBefore`} onClick={() => setProgress("notStarted")}>Not started ({courseAmt("notStarted")})</span>
      </div>
      <div className='mt-8 grid grid-cols-3 gap-x-4 gap-y-6'>
        {
          filteredCourses.map((course, index) => {
            return (
              <MyCoursesCard
              key={course.id}
                {...course.course}
                progress={course.progress}
              />
            )
          })
        }
      </div>
    </>

  )
}

export default MyCoursesPage
