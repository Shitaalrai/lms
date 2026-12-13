import React, { useState } from "react";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { FiEye, FiPlay, FiSave, FiUploadCloud, FiVideo } from "react-icons/fi";
import { GoLock } from "react-icons/go";
import { FaPlus } from "react-icons/fa6";
import { BsPlayBtn, BsThreeDots, BsThreeDotsVertical } from "react-icons/bs";
import { IoCheckmark } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const CourseEditPage = () => {
  const [course, setCourse] = useState({});
  const allJson = [
    {
      curriculum: {
        total_sections: 2,
        total_lessons: 6,
        sections: [
          {
            id: "section_001",
            order: 1,
            title: "Getting started",
            lessons: [
              {
                id: "lesson_001",
                title: "Welcome & overview",
                type: "video",
                duration: "03:12",
                duration_seconds: 192,
                is_free: true,
                video_url: "/uploads/videos/welcome.mp4",
                order: 1,
              },
              {
                id: "lesson_002",
                title: "Setting up your tools",
                type: "video",
                duration: "08:40",
                duration_seconds: 520,
                is_free: true,
                video_url: "/uploads/videos/setup.mp4",
                order: 2,
              },
              {
                id: "lesson_003",
                title: "Your first component",
                type: "video",
                duration: "12:05",
                duration_seconds: 725,
                is_free: false,
                video_url: "/uploads/videos/components.mp4",
                order: 3,
              },
            ],
          },
          {
            id: "section_002",
            order: 2,
            title: "React fundamentals",
            lessons: [
              {
                id: "lesson_004",
                title: "JSX in depth",
                type: "video",
                duration: "14:22",
                duration_seconds: 862,
                is_free: false,
                video_url: "/uploads/videos/jsx.mp4",
                order: 1,
              },
              {
                id: "lesson_005",
                title: "Props and state",
                type: "video",
                duration: "18:09",
                duration_seconds: 1089,
                is_free: false,
                video_url: "/uploads/videos/props-state.mp4",
                order: 2,
              },
              {
                id: "lesson_006",
                title: "Quiz: Components",
                type: "article",
                duration: null,
                duration_seconds: 0,
                is_free: false,
                video_url: null,
                order: 3,
              },
            ],
          },
        ],
      },

      readiness: {
        percentage: 70,
        can_submit: false,
        requirements: [
          {
            id: "requirement_001",
            title: "Title & description",
            completed: true,
          },
          {
            id: "requirement_002",
            title: "At least 5 lessons",
            completed: true,
          },
          {
            id: "requirement_003",
            title: "Pricing set",
            completed: true,
          },
          {
            id: "requirement_004",
            title: "Thumbnail",
            completed: false,
          },
        ],
      },

      lesson_upload: {
        supported_types: ["video", "article", "quiz"],
        upload_enabled: true,
        youtube_import_enabled: true,
      },
    },
  ];

  const switchBar = [
    {
      title: "Basic",
    },
    {
      title: "Curriculum",
    },
    { title: "Pricing" },
    { title: "Online classes" },
    { title: "Settings" },
  ];

  const STATUS_BADGE = {
    draft: { type: "pending", label: "Draft" },
    in_review: { type: "review", label: "In review" },
    published: { type: "published", label: "Published" },
    rejected: { type: "rejected", label: "Rejected" },
  };

  const badge = STATUS_BADGE[course.status] ?? STATUS_BADGE.draft;
  return (
    <div className="flex flex-col gap-6">
      <DashboardSectionHeader
        title="React & Next.js Bootcamp"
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

      <div className="flex items-center md:gap-6">
        {switchBar.map((items) => {
          return (
            <div>
              <span className="text-md text-gray-500 hover:text-purple-700 font-semibold cursor-pointer">
                {items.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* long line  */}
      <div className="w-full border h-0.1 text-gray-200"></div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center justify-between w-full">
              <h1 className="text-xl font-bold">Curriculum</h1>
              <Button btnType="primary">
                <FaPlus /> Add section
              </Button>
            </div>
          </div>
          {allJson[0].curriculum.sections.map((lists) => {
            return (
              <div key={lists.id} className="card cursor-pointer">
                <div className="flex justify-between mb-1.5">
                  <span className="text-[16px] font-semibold">
                    {lists.order}.{lists.title}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button btnType="secondary">
                      <FaPlus /> Lesson
                    </Button>
                    <Button btnType="secondary">Edit</Button>
                  </div>
                </div>
                <div className="w-full border-t text-gray-200"></div>
                {lists.lessons.map((list, index) => {
                  return (
                    <div
                      key={list.id}
                      className="flex flex-col justify-center w-full border-t border-gray-200"
                    >
                      <div className="flex p-2 justify-between ">
                        <span className="flex items-center gap-3 text-[14px] p-2 ">
                          <FiVideo size={19} color="purple" />
                          {list.title}
                        </span>
                        <div className="flex items-center gap-4">
                          {list.is_free && (
                            <Badge badgeType="published">Free preview</Badge>
                          )}
                          <Badge badgeType="draft">{list.type}</Badge>
                          <span className="text-[14px] text-gray-500 p-2">
                            {list.duration == null || 0 ? "—" : list.duration}
                          </span>
                          <span><BsThreeDots size={18} /></span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div className="border-2 border-gray-400 cursor-pointer border-dashed p-8 rounded-2xl flex justify-center items-center">
            <p className="text-sm text-gray-400 font-semibold flex gap-2 items-center">
              <FaPlus /> Add another section
            </p>
          </div>
        </div>

        {/* left side  */}
        <div className="flex flex-col gap-6 w-full lg:w-[35rem]">
          <div className=" w-full flex flex-col gap-4 card">
            <p className="text-md font-bold">Course readliness</p>

            {/* progress bar */}
            <div className="border rounded-xl border-gray-500 w-full h-2">
              <div className="bg-purple-600 rounded-xl h-full w-[70%]"></div>
            </div>
            <p className="text-sm text-gray-400">
              70% — add a thumbnail to submit.
            </p>
            {allJson[0].readiness.requirements.map((readness) => {
              return (
                <div>
                  <p className="text-md flex gap-2 items-center">
                    {readness.completed ? (
                      <IoCheckmark color="green" size={20} />
                    ) : (
                      <RxCross2 color="red" size={20} />
                    )}{" "}
                    {readness.title}
                  </p>
                </div>
              );
            })}
            <Button btnType="primary" className="w-full">
              Submit for review
            </Button>
          </div>

          <div className="card flex flex-col gap-2">
            <p className="text-md font-bold">Lesson video</p>
            <p className="text-sm text-gray-500">
              Upload a file or import from your connected Youtube channel.
            </p>
            <div className="flex flex-col gap-2 w-full">
              <Button btnType="secondary">
                <FiUploadCloud /> Upload video
              </Button>
              <Button btnType="secondary">
                <BsPlayBtn /> Import from YouTube
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseEditPage;
