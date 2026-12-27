import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { CiFlag1 } from "react-icons/ci";
import Button from "../../components/ui/Button";
import { FaStar } from "react-icons/fa6";
import Badge from "../../components/ui/Badge";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import Tag from "../../components/ui/Tag";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../../api/api";
import toast from "react-hot-toast";
import Loader from "../../components/ui/Loader";

/*
  This page lists all courses created by the logged-in trainer.
  It also shows a warning banner for each course that an admin rejected.
*/

// Text and badge to show for each course status.
const STATUS_INFO = {
  draft: { label: "Draft", badge: "draft" },
  in_review: { label: "Pending review", badge: "pending" },
  published: { label: "Approved", badge: "published" },
  rejected: { label: "Rejected", badge: "rejected" },
  archived: { label: "Archived", badge: "draft" },
};

const FILTERS = [
  "All",
  "in_review",
  "published",
  "rejected",
  "draft",
  "archived",
];

const TrainerCoursesPage = () => {
  const queryClient = useQueryClient();
  const [selectedFilter, setSelectedFilter] = useState("All");

  // GET /api/courses/me/
  const { data, isPending } = useQuery({
    queryKey: ["trainer-courses"],
    queryFn: async () => {
      const res = await api.get("/api/courses/me/");
      return res.data;
    },
  });

  // POST /api/courses/{courseId}/submit-for-review/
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

  if (isPending) return <Loader fullPage={true} label="" />;

  const courses = data?.results ?? [];

  // Only courses with status "rejected" show the warning banner.
  const rejectedCourses = courses.filter(
    (course) => course.status === "rejected",
  );

  const filteredCourses = courses.filter((course) => {
    if (selectedFilter === "All") return true;
    return course.status === selectedFilter;
  });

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

      {/* Rejected courses warning. The list API does not include the reason,
          so we point the trainer to the settings page where it is shown. */}
      {rejectedCourses.length > 0 && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E8F0] bg-orange-200/70 p-4">
          {rejectedCourses.map((course) => (
            <div key={course.id} className="flex items-start gap-2">
              <span className="mt-0.5 shrink-0">
                <CiFlag1 size={20} color="red" />
              </span>
              <div>
                <p className="text-md font-bold text-red-600">
                  &ldquo;{course.title}&rdquo; was rejected.
                </p>
                <p className="text-[14px] font-semibold text-gray-700">
                  Visit the{" "}
                  <Link
                    to={`/trainer/courses/${course.slug}/settings`}
                    className="text-red-600 underline"
                  >
                    course settings
                  </Link>{" "}
                  to see the admin's rejection reason.
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Status filters */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => (
          <Tag
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            tagType={selectedFilter === filter ? "selected" : "chip"}
          >
            {STATUS_INFO[filter]?.label ?? filter}
          </Tag>
        ))}
      </div>

      {/* Courses table */}
      <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
        <table className="card overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[14px] uppercase tracking-wider text-gray-500">
              <th className="py-4.5 px-5 font-semibold">COURSE</th>
              <th className="py-4.5 px-5 font-semibold">STATUS</th>
              <th className="py-4.5 px-5 font-semibold">STUDENTS</th>
              <th className="py-4.5 px-5 font-semibold">PRICE</th>
              <th className="py-4.5 px-5 font-semibold"></th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filteredCourses.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-[13px] text-gray-500"
                >
                  No Courses found.
                </td>
              </tr>
            )}

            {filteredCourses.map((course) => {
              const statusInfo = STATUS_INFO[course.status] ?? {
                label: course.status,
                badge: "draft",
              };
              const canSubmitForReview =
                course.status === "draft" || course.status === "rejected";

              return (
                <tr key={course.id}>
                  <td className="py-4.5 px-5 font-semibold">
                    <div className="flex flex-col lg:flex-row gap-4">
                      <div>
                        <img
                          src={course.thumbnail || "/images/no-image.svg"}
                          alt={
                            course.thumbnail
                              ? course.title
                              : "No image available"
                          }
                          className="w-18 h-12 rounded-lg object-cover"
                        />
                      </div>
                      <div className="relative pr-5">
                        {course.is_featured && (
                          <span
                            title="Featured"
                            className="absolute top-0 right-0 text-amber-600"
                          >
                            <FaStar size={12} aria-label="Featured" />
                          </span>
                        )}
                        <p className="text-[16px] font-bold">{course.title}</p>
                        <p className="text-[12px] text-gray-400">
                          {course.total_lessons} lessons
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4.5 px-5 text-gray-500 capitalize">
                    <Badge badgeType={statusInfo.badge}>
                      {statusInfo.label}
                    </Badge>
                  </td>

                  <td className="py-4.5 px-5 font-semibold">
                    {course.total_students === 0 ? "_" : course.total_students}
                  </td>

                  <td className="py-4.5 px-5 whitespace-nowrap">
                    {course.price_detail?.amount != null
                      ? `Rs. ${course.price_detail.amount}`
                      : "_"}
                  </td>

                  <td className="py-4 px-5 font-semibold">
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-2">
                      <Link to={`/trainer/courses/${course.slug}`}>
                        <Button btnType="secondary">Edit</Button>
                      </Link>

                      {canSubmitForReview && (
                        <Button
                          btnType="primary"
                          isLoading={
                            submitForReview.isPending &&
                            submitForReview.variables === course.id
                          }
                          disabled={submitForReview.isPending}
                          onClick={() => submitForReview.mutate(course.id)}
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
