import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import { overview } from './TrainerDashboardPage'
import { LuUsers } from "react-icons/lu";
import { LuBook } from "react-icons/lu";
import { HiMiniArrowTrendingUp } from "react-icons/hi2";
import { topCourses } from './TrainerDashboardPage';
import { IoIosStar } from "react-icons/io";
import RatingCard from '../../components/ui/RatingCard';




const TrainerStudentsPage = () => {
  const studentData = overview.students_and_enrollments;
  const courseData = topCourses
  // GET /api/courses/me/?status=published

  // overview bata studenst stats aauxa
  // topCourses bata students by list
  return (
    <>
      <DashboardSectionHeader
        title="Students"
        subtitle="How many learners are taking your courses."
      />
      <div className="grid grid-cols-1 gap-y-4 md:grid-cols-3 mt-4 gap-x-4">
        <div className="card flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-[15px] text-gray-500 font-semibold">
              Unique Students
            </span>
            <div className="h-[34px] w-[34px] flex justify-center items-center rounded-lg bg-primary/10 text-primary">
              <LuUsers size={20} />
            </div>
          </div>
          <div className="text-3xl font-semibold mb-5">
            {studentData.total_unique_students}
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-[15px] text-gray-500 font-semibold">
              Total enrollments
            </span>
            <div className="h-[34px] w-[34px] flex justify-center items-center rounded-lg bg-primary/10 text-primary">
              <LuBook size={20} />
            </div>
          </div>
          <div className="text-3xl font-semibold mb-5">
            {studentData.total_enrollments}
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="flex justify-between items-center">
            <span className="text-[15px] text-gray-500 font-semibold">
              New this month
            </span>
            <div className="h-[34px] w-[34px] flex justify-center items-center rounded-lg bg-primary/10 text-primary">
              <HiMiniArrowTrendingUp size={20} />
            </div>
          </div>
          <div className="text-3xl font-semibold mb-5">
            {studentData.new_enrollments_this_month}
          </div>
        </div>
      </div>

      <div className="card mt-4 flex flex-col">
        <div className="flex justify-between">
          <span className="font-bold text-[16px]">Student by course</span>
          <span className="text-[12px] text-gray-500">Average progress</span>
        </div>
        <table className=" overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className="py-2  font-semibold">Course</th>
              <th className="py-2  font-semibold">Enrolled</th>
              <th className="py-2 font-semibold flex justify-center">AVG.Rating</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {courseData.results.map((courseData) => {
              return (
                <tr key={courseData.id} className="border-b border-b-gray-300 font-bold">
                  <td className=" py-4.5 ">
                    {courseData.title}
                  </td>
                  <td className=" py-4.5 px-5 ">
                    {courseData.total_students}
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500 flex justify-center items-center gap-1">
                    <RatingCard rating={courseData.average_rating} />
                    {courseData.average_rating}
                  
                    
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default TrainerStudentsPage
