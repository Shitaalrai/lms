import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { CiFlag1 } from "react-icons/ci";
import Button from "../../components/ui/Button";
import { FaPlus, FaStar } from "react-icons/fa6";
import Badge from "../../components/ui/Badge";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import Tag from "../../components/ui/Tag";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import toast from "react-hot-toast";
import Loader from "../../components/ui/Loader";

const TrainerCoursesPage = () => {
  const myCoursesPage = {
    count: 6,
    next: null,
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
        id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e05",
        title: "Python for Absolute Beginners",
        slug: "python-for-absolute-beginners",
        thumbnail:
          "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&auto=format&fit=crop",
        status: "published",
        difficulty_level: "beginner",
        is_featured: false,
        category_name: "Programming",
        category_full_path: "Development / Programming",
        price_detail: [
          {
            currency: "NPR",
            amount: "2499.00",
            discount_amount: "500.00",
            final_amount: "1999.00",
          },
        ],
        average_rating: "4.80",
        total_reviews: 74,
        total_students: 240,
        total_lessons: 36,
        total_duration_seconds: 50400,
        created_at: "2026-05-18T07:30:00Z",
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
        total_students: 0,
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
      {
        id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e06",
        title: "Flutter Mobile App Development",
        slug: "flutter-mobile-app-development",
        thumbnail:
          "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop",
        status: "draft",
        difficulty_level: "intermediate",
        is_featured: false,
        category_name: "Mobile",
        category_full_path: "Development / Mobile",
        price_detail: [],
        average_rating: "0.00",
        total_reviews: 0,
        total_students: 0,
        total_lessons: 0,
        total_duration_seconds: 0,
        created_at: "2026-12-08T05:10:00Z",
      },
    ],
  };

  const statusStyles = {
    published: { label: "Published", badge: "published" },
    in_review: { label: "In review", badge: "review" },
    draft: { label: "Draft", badge: "draft" },
    rejected: { label: "Rejected", badge: "rejected" },
    archived: { label: "Archived", badge: "draft" },
  };

  const statusBadge = {
    in_review: "review",
    published: "published",
    rejected: "rejected",
    draft: "draft",
  };
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey: ["trainer-courses"],
    queryFn: () => trainerCourses(),
  });

  const submitForReview = useMutation({
    mutationFn: (courseId) =>
      api.post(`/api/courses/${courseId}/submit-for-review/`),
    onSuccess: () => {
      toast.success("Course submitted for review.");
      queryClient.invalidateQueries({ queryKey: ["trainer-courses"] });
      queryClient.invalidateQueries({ queryKey: ["Single-Course-Data"] });
    },
    onError: (error) => {
      const data = error?.response?.data;
      const message =
        typeof data?.detail === "string"
          ? data.detail
          : typeof data === "string"
            ? data
            : "Could not submit course for review.";
      toast.error(message);
    },
  });

  const trainerCourses = async () => {
    const res = await api.get("/api/courses/me/");
    return res.data;
  };
  
  const filters = [
    "All",
    "in_review",
    "published",
    "rejected",
    "draft",
    "archived",
  ];

  const [selectedFilter, setSelectedFilter] = useState("All");
  if (isPending) return <Loader fullPage={true} label=""/>;

  const getFilteredCourses = data.results.filter((course) => {
    if (selectedFilter === "All") return true;
    return course.status === selectedFilter;
  });
  // GET /api/courses/me/
  return (
    <div className="flex flex-col gap-4">
      <DashboardSectionHeader
        title="My Courses"
        subtitle="Courses you have created and their status."
        action={
          <Link to="/trainer/courses/new">
            <Button>
              <FiPlus /> New course
            </Button>
          </Link>
        }
      />
      <div className="flex flex-col rounded-2xl border border-[#E6E8F0] bg-orange-200/70 p-4">
        <div className="flex items-center gap-2">
          <span>
            <CiFlag1 size={20} color="red" />
          </span>
          <div>
            <p className="text-red-600 text-md font-bold">
              "IELTS Preparation Masterclass" was rejected.
            </p>
            <p className="text-[14px] text-gray-700 font-semibold">
              Admin note. Please add a course thumbnail and at least 5 lessons
              before resubmitting.
            </p>
          </div>
        </div>
      </div>

      <div className=" flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <Tag
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            tagType={selectedFilter === filter ? "selected" : "chip"}
          >
            {statusStyles[filter]?.label ?? filter}
          </Tag>
        ))}
      </div>

      {/* Table  */}
      <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
        <table className="card overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className=" py-4.5 px-5 font-semibold">COURSE</th>
              <th className=" py-4.5 px-5 font-semibold">STATUS</th>
              <th className=" py-4.5 px-5 font-semibold">STUDENTS</th>
              <th className=" py-4.5 px-5 font-semibold">PRICE</th>
              <th className=" py-4.5 px-5 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="bg-white  ">
            {getFilteredCourses.length == 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-[13px] text-gray-500"> No Courses found.</td></tr>}
            {getFilteredCourses.map((info) => {
              return (
                <tr key={info.id}>
                  <td className=" py-4.5 px-5 font-semibold">
                    <div className="flex flex-col lg:flex-row gap-4">
                      <div>
                        <img
                          src={info.thumbnail || "/images/no-image.svg"}
                          alt={info.thumbnail ? info.title : "No image available"}
                          className="w-18 h-12 rounded-lg object-cover"
                        />
                      </div>
                      <div className="relative pr-5">
                        {info.is_featured && (
                          <span
                            title="Featured"
                            className="absolute top-0 right-0 text-amber-600"
                          >
                            <FaStar size={12} aria-label="Featured" />
                          </span>
                        )}
                        <p className="text-[16px] font-bold">{info.title}</p>
                        <p className="text-[12px] text-gray-400">
                          {info.total_lessons} lessons
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500 capitalize">
                    <Badge badgeType={statusBadge[info.status]}>
                      {info.status}
                    </Badge>
                  </td>
                  <td className=" py-4.5 px-5 font-semibold">
                    {info.total_students == 0 ? "_" : info.total_students}
                  </td>
                  <td className="py-4.5 px-5 whitespace-nowrap">
                    {info.price_detail?.amount != null
                      ? `Rs. ${info.price_detail.amount}`
                      : "_"}
                  </td>
                  <td className="py-4 px-5 font-semibold">
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-2">
                      {info.status !== "rejected" && (
                        <Link to={`/trainer/courses/${info.slug}`}>
                          <Button btnType="secondary">Edit</Button>
                        </Link>
                      )}

                      {info.status === "draft" && (
                        <Button
                          btnType="primary"
                          isLoading={
                            submitForReview.isPending &&
                            submitForReview.variables === info.id
                          }
                          disabled={submitForReview.isPending}
                          onClick={() => submitForReview.mutate(info.id)}
                        >
                          Submit for review
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrainerCoursesPage;
