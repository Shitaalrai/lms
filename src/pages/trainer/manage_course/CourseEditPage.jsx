import React from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import DashboardSectionHeader from "../../../components/ui/DashboardSectionHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import { FiEye, FiSave } from "react-icons/fi";
import { useQuery } from "@tanstack/react-query";
import api from "../../../api/api";
import Loader from "../../../components/ui/Loader";
import { getCategories } from "../../../lib/mutationQueries/trainer";

const switchBar = [
  { title: "Basic", path: "basic" },
  { title: "Curriculum", path: "curriculum" },
  { title: "Pricing", path: "pricing" },
  { title: "Online classes", path: "online-classes" },
  { title: "Settings", path: "settings" },
];

const STATUS_BADGE = {
  draft: { type: "draft", label: "Draft" },
  in_review: { type: "pending", label: "Pending review" },
  published: { type: "published", label: "Approved" },
  rejected: { type: "rejected", label: "Rejected" },
  archived: { type: "draft", label: "Archived" },
};

const CourseEditPage = () => {
  const { courseSlug } = useParams();
  const { data: courseData, isPending } = useQuery(
    {
      queryKey: ["Single-Course-Data",courseSlug],
      queryFn: async () => {
        const res = await api.get(`/api/courses/${courseSlug}/`);
        return res.data
      }
    }
  )
  const { data: categoryList, isPending: categoryPending } = useQuery(getCategories())
  
  if (isPending || categoryPending) return <Loader label="" fullPage={true} />
  const badge = STATUS_BADGE[courseData.status] ?? STATUS_BADGE.draft;
  return (
    <div className="flex flex-col gap-6">
      <DashboardSectionHeader
        title={courseData?.title}
        action={
          <div className="flex items-center justify-between gap-3">
            <Badge badgeType={badge.type}>{badge.label}</Badge>
            <div className="flex items-center gap-2">
              <Button btnType="secondary">
                <span className="flex items-center gap-2 ">
                  <FiEye size={16} />
                  Preview
                </span>
              </Button>

              <Button btnType="primary">
                <span className="flex items-center gap-2">
                  <FiSave size={16} />
                  Save
                </span>
              </Button>
            </div>
          </div>
        }
      />

      <div className="flex items-center gap-6 border-b border-gray-200 md:gap-8">
        {switchBar.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `courseBefore pb-3! text-md font-semibold transition-colors duration-200 ${isActive
                ? "text-purple-700 before:opacity-100"
                : "text-gray-500 before:opacity-0 hover:text-purple-700"
              }`
            }
          >
            {item.title}
          </NavLink>
        ))}
      </div>

      <Outlet context={{ courseData,categoryList }} />
    </div>
  );
};

export default CourseEditPage;
