import React, { useState } from "react";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import CourseAddModal from "../../../components/modals/CourseAddModal";
import { FaPlus } from "react-icons/fa6";
import { BsPlayBtn, BsThreeDots } from "react-icons/bs";
import { FiUploadCloud, FiVideo } from "react-icons/fi";
import { IoCheckmark } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const curriculum = {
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
      lessons: [],
    },
  ],
};

const readiness = {
  percentage: 70,
  can_submit: false,
  requirements: [
    { id: "requirement_001", title: "Title & description", completed: true },
    { id: "requirement_002", title: "At least 5 lessons", completed: true },
    { id: "requirement_003", title: "Pricing set", completed: true },
    { id: "requirement_004", title: "Thumbnail", completed: false },
  ],
};

const NewSection = ({ section = 0, cancel }) => (
  <div className="card  ring-primary ring-2 ring-offset-1 ">
    <div className="flex justify-between mb-1.5">
      <span className="text-[16px] font-semibold">New section</span>
      <span className="text-[14px] font-semibold text-gray-400">
        section {section}
      </span>
    </div>
    <div className="mt-4 flex flex-col gap-3">
      <Input id={"new-section"} label={"Section title"} />
      <span className="text-[12px] text-gray-400">
        Group related lessons, for example "Getting started" or "React
        fundamentals".
      </span>
    </div>
    <div className="mt-2 flex  gap-4 justify-end ">
      <Button btnType="secondary" onClick={cancel}>
        Cancel
      </Button>
      <Button>Add section</Button>
    </div>
  </div>
);

const CourseSection = ({ s }) => {
  const haveLessons = Array.isArray(s?.lessons) && s.lessons.length > 0;
  const [addLesson, setAddLesson] = useState(false);

  return (
    <div key={s.id} className="card cursor-pointer">
      <div className="flex justify-between mb-1.5">
        <span className="text-[16px] font-semibold">
          {s.order}.{s.title}
        </span>
        <div className="flex items-center gap-2">
          <Button btnType="secondary" onClick={() => setAddLesson(!addLesson)}>
            <FaPlus /> Lesson
          </Button>
        </div>
      </div>
      <div className="w-full border-t text-gray-200"></div>
      {haveLessons ? (
        s.lessons.map((list) => {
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
                    {!list.duration ? "—" : list.duration}
                  </span>

                  <span>
                    <BsThreeDots size={18} />
                  </span>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-gray-400 text-sm p-4 text-center">
          No lessons added yet.
        </p>
      )}

      {addLesson && (
        <CourseAddModal section={s} cancel={() => setAddLesson(false)} />
      )}
    </div>
  );
};

const CourseCurriculumPage = () => {
  const [addSection, setAddSection] = useState(false);
  const handleAddSection = () => setAddSection((prev) => !prev);

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center justify-between w-full">
            <h1 className="text-xl font-bold">Curriculum</h1>
            {addSection ? (
              <Button btnType="secondary" onClick={handleAddSection}>
                Cancel
              </Button>
            ) : (
              <Button btnType="primary" onClick={handleAddSection}>
                <FaPlus /> Add section
              </Button>
            )}
          </div>
        </div>

        {curriculum.sections.map((c) => (
          <CourseSection key={c.id} s={c} />
        ))}

        {addSection ? (
          <NewSection
            section={curriculum.sections.length + 1}
            cancel={handleAddSection}
          />
        ) : (
          <button
            onClick={handleAddSection}
            className="border-2 border-gray-400 cursor-pointer border-dashed p-8 rounded-2xl flex justify-center items-center"
          >
            <p className="text-sm text-gray-400 font-semibold flex gap-2 items-center">
              <FaPlus /> Add another section
            </p>
          </button>
        )}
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
            {readiness.percentage}% — add a thumbnail to submit.
          </p>
          {readiness.requirements.map((readness) => {
            return (
              <div key={readness.id}>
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
  );
};

export default CourseCurriculumPage;
