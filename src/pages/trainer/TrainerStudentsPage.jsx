import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import { overview } from './TrainerDashboardPage'
import { LuUsers } from "react-icons/lu";
import { LuBook } from "react-icons/lu";
import { HiMiniArrowTrendingUp } from "react-icons/hi2";
import { topCourses } from './TrainerDashboardPage';
import { IoIosStar } from "react-icons/io";
import RatingCard from '../../components/ui/RatingCard';
import { formatMoney, formatNum } from '../help/helper';
import StatsCard from '../../components/ui/StatsCard';




const TrainerStudentsPage = () => {
  const studentData = overview.students_and_enrollments;
  const courseData = topCourses
  // GET /api/courses/me/?status=published

  // overview bata studenst stats aauxa
  // topCourses bata students by list
  const cards = [
    { label: " Unique Students", value: formatNum(studentData.total_unique_students), icon: LuUsers },
    { label: " Total enrollments", value: formatNum(studentData.total_enrollments), icon: LuBook },
    { label: " New this month", value: formatNum(studentData.new_enrollments_this_month), icon: HiMiniArrowTrendingUp },
  ];
  return (
    <>
      <DashboardSectionHeader
        title="Students"
        subtitle="How many learners are taking your courses."
      />
      <div className="grid grid-cols-1 gap-y-4 md:grid-cols-3 mt-4 gap-x-4 ">
        {cards.map(({ id, label, value, icon }) => (
          <StatsCard key={id} label={label} value={value} icon={icon} />
        ))}

      </div>

      <div className="card mt-4 flex flex-col">
        <div className="flex justify-between">
          <span className="font-bold text-[15px] text-gray-800">
            Student by course
          </span>
        </div>

        <table className="overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[11px] uppercase tracking-wider text-gray-400">
              <th className="py-3 font-semibold">Course</th>
              <th className="py-3 font-semibold">Enrolled</th>
              <th className="py-3 font-semibold text-center">Avg. Rating</th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {courseData.results.map((courseData) => {
              return (
                <tr key={courseData.id} className="border-b border-gray-100">
                  <td className="py-4.5 text-[13px] font-semibold text-gray-800">
                    {courseData.title}
                  </td>

                  <td className="py-4.5 px-5 text-[13px] font-medium text-gray-600">
                    {courseData.total_students}
                  </td>

                  <td className="py-4.5 px-5 text-gray-600 text-[13px]">
                    <div className="flex justify-center items-center gap-1.5">
                      <RatingCard rating={courseData.average_rating} />
                      <span className="font-semibold text-gray-700">
                        ({courseData.average_rating})
                      </span>
                    </div>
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
