import React from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import { FiPlus, FiUsers } from "react-icons/fi";
import { LuDollarSign } from "react-icons/lu";
import { SiDatabricks } from "react-icons/si";
import { FaRegStar, FaStar } from "react-icons/fa6";
import StatsCard from "../../components/ui/StatsCard";
import Badge from "../../components/ui/Badge";
import { formatMoney, formatNum } from "../help/helper";
import { useQueries, useQuery } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";
import { trainerOverview } from "../../lib/mutationQueries/trainer";
import { OverviewHelper } from "../admin/AdminOverviewPage";


export const topCourses = {
  count: 6,
  next: "https://lms.lunar.sanamtamang.com.np/api/courses/me/?page=2&page_size=4",
  previous: null,
  results: [
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e01",
      title: "React & Next.js Bootcamp",
      slug: "react-nextjs-bootcamp",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
      status: "published",
      difficulty_level: "intermediate",
      is_featured: true,
      category_name: "Web Development",
      category_full_path: "Development / Web Development",
      price_detail: [
        {
          currency: "NPR",
          amount: "4999.00",
          discount_amount: "750.00",
          final_amount: "4249.00",
        },
      ],
      average_rating: "4.90",
      total_reviews: 186,
      total_students: 612,
      total_lessons: 42,
      total_duration_seconds: 64800,
      created_at: "2026-03-14T08:20:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e02",
      title: "UI/UX Design Fundamentals",
      slug: "ui-ux-design-fundamentals",
      thumbnail:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
      status: "published",
      difficulty_level: "beginner",
      is_featured: false,
      category_name: "Design",
      category_full_path: "Design / UI/UX",
      price_detail: [
        {
          currency: "NPR",
          amount: "3499.00",
          discount_amount: "0.00",
          final_amount: "3499.00",
        },
      ],
      average_rating: "4.70",
      total_reviews: 98,
      total_students: 348,
      total_lessons: 28,
      total_duration_seconds: 41400,
      created_at: "2026-04-02T10:05:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e03",
      title: "Data Analysis with Excel & SQL",
      slug: "data-analysis-excel-sql",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
      status: "in_review",
      difficulty_level: "beginner",
      is_featured: false,
      category_name: "Data",
      category_full_path: "Data / Analysis",
      price_detail: [
        {
          currency: "NPR",
          amount: "2999.00",
          discount_amount: "0.00",
          final_amount: "2999.00",
        },
      ],
      average_rating: "0.00",
      total_reviews: 0,
      total_students: 20,
      total_lessons: 19,
      total_duration_seconds: 27000,
      created_at: "2026-10-20T06:45:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e04",
      title: "IELTS Preparation Masterclass",
      slug: "ielts-preparation-masterclass",
      thumbnail:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop",
      status: "rejected",
      difficulty_level: "all",
      is_featured: false,
      category_name: "Languages",
      category_full_path: "Languages / English",
      price_detail: [
        {
          currency: "NPR",
          amount: "3999.00",
          discount_amount: "0.00",
          final_amount: "3999.00",
        },
      ],
      average_rating: "0.00",
      total_reviews: 0,
      total_students: 0,
      total_lessons: 3,
      total_duration_seconds: 5400,
      created_at: "2026-11-25T09:30:00Z",
    },
  ],
};
const TrainerDashboardPage = () => {
  const [{ data: overView, isPending: overViewPending }, { data: topCourse }] =
    useQueries({
      queries: [
        trainerOverview(),
        {
          queryKey: ["overView_topCourses"],
          queryFn: async () => {
            const res = await api.get("/api/courses/me/", {
              params: {
                status: "published",
                ordering: "-total_students",
                page_size: 6,
              },
            });
            return res.data;
          },
        },
      ],
    });
  if (overViewPending) return <Loader fullPage={true} label="" />;

  const cards = [
    {
      label: "Total earnings",
      value: formatMoney(overView.earnings.total_lifetime_earnings),
      icon: LuDollarSign,
    },
    {
      label: "Students",
      value: formatNum(overView.students_and_enrollments.total_enrollments),
      icon: FiUsers,
    },
    {
      label: "Published courses",
      value: overView.courses.published,
      icon: SiDatabricks,
    },
    {
      label: "Avg. rating",
      value: overView.reviews.average_rating,
      icon: FaRegStar,
    },
  ];
  // /api/trainer/analytics/overview/

  // /api/courses/me/?page_size=4

  const myCourses = [
    {
      label: "Published",
      value: overView?.courses?.published ,
      bg: "bg-green-500",
    },
    {
      label: "In review",
      value: overView?.courses?.in_review ?? 0,
      bg: "bg-blue-500",
    },
    {
      label: "Draft",
      value: overView?.courses?.draft ?? 0,
      bg: "bg-slate-400",
    },
    {
      label: "Rejected",
      value: overView?.courses?.rejected ?? 0,
      bg: "bg-red-500",
    },
    {
      label: "Archived",
      value: overView?.courses?.archived ?? 0,
      bg: "bg-slate-400",
    },
  ];

  const revenue = [
    {
      label: "Lifetime earned",
      color: "text-purple-700",
      value: formatMoney(overView?.earnings?.total_lifetime_earnings ?? 0),
    },
    {
      label: "Withdrawn",
      color: "",
      value: formatMoney(overView?.earnings?.withdrawn_amount ?? 0),
    },
    {
      label: "New this month",
      color: "text-green-700",
      value: formatMoney(overView?.earnings?.earnings_this_month ?? 0),
    },
    {
      label: "Available Balance",
      color: "",
      value: formatMoney(overView?.earnings?.available_balance ?? 0),
    },
  ];

  const students = [
    {
      label: "Unique student",
      color: "text-purple-700",
      value: formatNum(
        overView?.students_and_enrollments?.total_unique_students ?? 0,
      ),
    },
    {
      label: "In Enrollments",
      color: "",
      value: formatNum(
        overView?.students_and_enrollments?.total_enrollments ?? 0,
      ),
    },
    {
      label: "New this month",
      color: "text-green-700",
      value: formatNum(
        overView?.students_and_enrollments?.new_enrollments_this_month ?? 0,
      ),
    },
    {
      label: "Reviews",
      color: "",
      value: formatNum(overView?.reviews?.total_reviews ?? 0),
    },
  ];
  return (
    <>
      <DashboardSectionHeader
        title="Trainer Dashboard"
        subtitle="Your teaching performance at a glance."
        action={
          <Link to="/trainer/courses/new">
            <Button>
              <FiPlus /> New course
            </Button>
          </Link>
        }
      />
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4">
          {cards.map(({ id, label, value, icon }) => (
            <StatsCard key={id} label={label} value={value} icon={icon} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-2 mb-4 ">
          {/* Courses  */}
          <OverviewHelper
            title={"Your courses"}
            subtitle={overView.courses.total_courses + " total"}
          >
            <div className="mt-4 divide-y divide-slate-100">
              {myCourses.map(({ label, value, bg }) => (
                <div
                  key={label}
                  className="flex items-center justify-between py-3"
                >
                  <span className="flex items-center gap-2.5 text-[13px] text-gray-600">
                    <span className={`h-2 w-2 rounded-full ${bg}`} />
                    {label}
                  </span>
                  <span className="text-[14px] font-bold">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </OverviewHelper>

          {/* studnets */}
          <OverviewHelper title={"Students"} subtitle={"all courses"}>
            <div className="mt-4 flex flex-wrap gap-4">
              {students.map(({ label, color, value }) => (
                <div key={label} className="bg-blue-50/80 grow rounded-lg p-3">
                  <span className="text-gray-600">{label}</span>
                  <p className={`${color} font-bold text-[24px]`}>{value}</p>
                </div>
              ))}
            </div>
          </OverviewHelper>

          {/* revenue splits */}
          <OverviewHelper title={"Revenue split"} subtitle="Rs.">
            <div className="mt-4 flex flex-wrap gap-4">
              {revenue.map(({ label, color, value }) => (
                <div key={label} className="bg-blue-50/80 grow rounded-lg p-3">
                  <span className="text-gray-600">{label}</span>
                  <p className={`${color} font-bold text-[24px]`}>{value}</p>
                </div>
              ))}
            </div>
          </OverviewHelper>
        </div>

        <div className=" card w-full text-[12px] overflow-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
          <p className="text-[18px] font-bold ">Top performing courses</p>
          <table className="overflow-hidden w-full text-left">
            <thead className="border-b border-gray-200">
              <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
                <th className=" py-4.5 px-5 font-semibold">COURSE</th>
                <th className=" py-4.5 px-5 font-semibold">STUDENTS</th>
                <th className=" py-4.5 px-5 font-semibold">RATING</th>
                <th className=" py-4.5 px-5 font-semibold">EARNINGS</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {topCourse?.results?.map((info) => {
                return (
                  <tr>
                    <td className="py-4.5 px-5 font-semibold">
                      <div className="flex flex-col lg:flex-row gap-4">
                        <img
                          src={info.thumbnail}
                          alt="picture"
                          className="w-18 h-12 rounded-lg"
                        />
                        <div>
                          <p className="text-[16px] font-bold">{info.title}</p>
                          <p className="text-[12px] text-gray-400">
                            {info.total_lessons} lessons
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className=" py-4.5 px-5  text-gray-500 capitalize">
                      {info.total_students == 0 ? "_" : info.total_students}
                    </td>
                    <td className=" py-4.5 px-5 font-semibold">
                      <span className="flex items-center gap-1">
                        <FaStar color="orange" /> {info.average_rating}
                      </span>
                    </td>
                    <td className=" py-4.5 px-5 ">
                      {formatMoney(info.price_detail?.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TrainerDashboardPage;
