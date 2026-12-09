import React from "react";
import Section from "../../components/ui/Section";
import { CiChat1, CiStar } from "react-icons/ci";
import { FaCheck, FaRegStar, FaStar } from "react-icons/fa6";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import { formatDistanceToNowStrict } from "date-fns";
import { FiPlay, FiUsers } from "react-icons/fi";
import { TbBrandDatabricks } from "react-icons/tb";
import Button from "../../components/ui/Button";
import { LuPlay } from "react-icons/lu";
import { IoVideocamOutline } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import { MdOutlineChatBubbleOutline } from "react-icons/md";
import { BiLock } from "react-icons/bi";
import { GoLock } from "react-icons/go";
import Loader from "../../components/ui/Loader";

const CourseDetailPage = () => {
  const course = 
    {
      id: "course_001",
      title: "React & Next.js Bootcamp",
      subtitle:
        "Build production-ready web apps from scratch with the most in-demand JavaScript stack.",
      slug: "react-nextjs-bootcamp",
      description:
        "Learn React and Next.js by building production-ready applications with authentication, API integration, reusable components, and deployment.",

      category: {
        id: "cat_001",
        name: "Programming",
        subcategory: "Web Development",
      },

      thumbnail: "/uploads/courses/react-nextjs.jpg",
      preview_video: "https://example.com/course-preview.mp4",

      level: "Intermediate",
      language: "English",

      rating: 4.8,
      total_reviews: 1240,
      total_students: 3420,

      price: {
        currency: "NPR",
        current_price: 4999,
        original_price: 7999,
        discount_percentage: 37,
      },

      instructor: {
        id: "trainer_001",
        name: "Sita Gurung",
        initials: "SG",
        profile_image: "/uploads/trainers/sita.jpg",
        designation: "Senior Frontend Engineer",
        experience: "8 years experience",
        rating: 4.8,
        total_students: 6100,
        total_courses: 7,
        bio: "Senior Frontend Engineer specializing in React and Next.js.",
      },

      learning_outcomes: [
        "Build full-stack apps with Next.js",
        "Fetch and cache data from REST APIs",
        "Authenticate users with JWT",
        "Deploy to production with CI/CD",
        "Write reusable, tested components",
        "Optimise performance and SEO",
      ],

      curriculum: {
        total_sections: 3,
        total_lessons: 48,
        total_duration: "14h 20m",
        sections: [
          {
            id: "section_001",
            title: "Getting started",
            order: 1,
            lessons: [
              {
                Icon: FiPlay,
                id: "lesson_001",
                title: "Welcome & course overview",
                duration: "03:12",
                is_free: true,
                video_url: "https://example.com/video1.mp4",
              },
              {
                Icon: FiPlay,
                id: "lesson_002",
                title: "Setting up your tools",
                duration: "08:40",
                is_free: true,
                video_url: "https://example.com/video2.mp4",
              },
              {
                Icon: GoLock,
                id: "lesson_003",
                title: "Your first component",
                duration: "12:05",
                is_free: false,
                video_url: null,
              },
            ],
          },
          {
            id: "section_002",
            title: "React fundamentals",
            order: 2,
            lessons: [
              {
                Icon: GoLock,
                id: "lesson_004",
                title: "JSX in depth",
                duration: "14:22",
                is_free: false,
                video_url: null,
              },
              {
                Icon: GoLock,
                id: "lesson_005",
                title: "Props and state",
                duration: "18:09",
                is_free: false,
                video_url: null,
              },
              {
                Icon: GoLock,
                id: "lesson_006",
                title: "Handling events",
                duration: "11:48",
                is_free: false,
                video_url: null,
              },
            ],
          },
          {
            id: "section_003",
            title: "Building real apps",
            order: 3,
            lessons: [
              {
                Icon: GoLock,
                id: "lesson_007",
                title: "Routing with Next.js",
                duration: "21:30",
                is_free: false,
                video_url: null,
              },
              {
                Icon: GoLock,
                id: "lesson_008",
                title: "Fetching data from an API",
                duration: "19:15",
                is_free: false,
                video_url: null,
              },
            ],
          },
        ],
      },

      reviews: [
        {
          id: "review_001",
          student: {
            id: "student_001",
            name: "Kiran Basnet",
            initials: "KB",
            profile_image: null,
          },
          rating: 5,
          comment:
            "Clear explanations and real projects. I got my first freelance gig after finishing.",
          created_at: "2026-11-24T10:00:00Z",
        },
        {
          id: "review_002",
          student: {
            id: "student_002",
            name: "Pooja Khadka",
            initials: "PK",
            profile_image: null,
          },
          rating: 4,
          comment:
            "Great content. Wish there were more exercises in the last section.",
          created_at: "2026-11-08T10:00:00Z",
        },
      ],

      features: [
        {
          Icon: IoVideocamOutline,
          id: 1,
          title: "48 lessons",
          description: "14h 20m of video",
        },
        {
          Icon: IoMdTime,
          id: 2,
          title: "Lifetime access",
        },
        {
          Icon: LiaCertificateSolid,
          id: 3,
          title: "Certificate of completion",
        },
        {
          Icon: MdOutlineChatBubbleOutline,
          id: 4,
          title: "Q&A discussion with the trainer",
        },
      ],

      enrollment: {
        is_enrolled: false,
        enrollment_count: 3420,
        enrollment_available: true,
      },

      created_at: "2026-10-01T10:00:00Z",
      updated_at: "2026-11-20T10:00:00Z",
    }
  
  // /api/courses/{course_slug}/ get course , gives course id , trainer details , video , category,thumbnail, description blaa blaa
  // use the id from that to fetch /api/courses/${course.id}/reviews/ and  /api/courses/${course.id}/curriculums/

  return (
    <>
   
            <Section className="bg-black flex flex-col gap-2">
              <div className="py-10">
                <div className="flex gap-2">
                  <p className="text-sm text-gray-300">{course.category.id}</p>
                  <p className="text-sm text-gray-300">
                    / {course.category.name}
                  </p>
                  <p className="text-sm text-gray-300">
                    / {course.category.subcategory}
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <h1 className="text-2xl md:text-4xl text-white font-bold">
                    {course.title}
                  </h1>
                  <p className="text-sm text-gray-300">
                    {course.subtitle}
                  </p>
                  <div className="flex gap-4 items-center">
                    <div className="flex gap-1">
                      <span className="flex items-center gap-1 font-semibold text-white">
                        <FaStar color="yellow" /> {course.rating}
                      </span>
                      <span className="text-sm text-gray-300">
                        ({course.total_reviews}) reviews
                      </span>
                    </div>
                    <div>
                      <span className="flex items-center gap-1 text-white">
                        {course.total_students} Students
                      </span>
                    </div>
                    <div>
                      <Badge
                        badgeType="review"
                        className="text-purple-700! cursor-pointer"
                      >
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8">
                      <Avatar name={course.instructor.name} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-300">
                        Created by{" "}
                        <span className="text-orange-400 font-semibold">
                          {" "}
                          {course.instructor.name}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* middle-left part */}
            <Section className="flex flex-col md:flex-row gap-8 mt-6">
              <div className="flex flex-col gap-4 w-full md:w-[75%]">
                <div className="flex gap-2.5 md:flex-row items-center md:gap-6">
                  <span className="text-sm text-gray-800 hover:text-purple-700 font-semibold cursor-pointer">
                    Overview
                  </span>
                  <span className="text-sm text-gray-800 hover:text-purple-700 font-semibold cursor-pointer">
                    Curriculum
                  </span>
                  <span className="text-sm text-gray-800 hover:text-purple-700 font-semibold cursor-pointer">
                    Reviews({course.total_reviews})
                  </span>
                  <span className="text-sm text-gray-800 hover:text-purple-700 font-semibold cursor-pointer">
                    Q&A Discussions
                  </span>
                  {/* <span className="text-sm text-gray-800 hover:text-purple-700 font-semibold cursor-pointer">
                    Live classes
                  </span> */}
                </div>
                {/* long line  */}
                <div className="w-full border h-0.1 text-gray-300"></div>
                {/* what you learn part */}
                <div className="card flex flex-col gap-2">
                  <div>
                    <h1 className="text-lg font-bold">What you'll learn</h1>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.learning_outcomes.map((outcome) => (
                      <div className="flex items-start gap-2">
                        <FaCheck
                          color="emerald"
                          className="text-green-500 mt-1 shrink-0"
                        />
                        <p className="text-gray-700 text-sm">{outcome}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Curriculum  part */}
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h1 className="text-xl font-bold">Curriculum</h1>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">
                        {course.curriculum.total_sections} sections
                      </span>
                      <span className="text-sm text-gray-500">
                        · {course.curriculum.total_lessons} lessons shown
                      </span>
                    </div>
                  </div>
                  <div className=""></div>
                  {course.curriculum.sections.map((lists) => {
                    return (
                      <div key={lists.id} className="card">
                        <div className="flex justify-between">
                          <span className="text-[16px] font-semibold">
                            {lists.order}.{lists.title}
                          </span>
                          <span className="text-[14px] text-gray-500 p-2">
                            {lists.lessons.length} lessons
                          </span>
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
                                  {
                                    <list.Icon
                                      size={19}
                                      color={list.is_free ? "purple" : "gray"}
                                    />
                                  }
                                  {list.title}
                                </span>
                                <div className="flex items-center gap-2">
                                  {list.is_free && (
                                    <Badge badgeType="published">
                                      Free preview
                                    </Badge>
                                  )}
                                  <span className="text-[14px] text-gray-500 p-2">
                                    {list.duration}
                                  </span>
                                </div>
                              </div>
                              
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>{" "}

                {/* student review part */}
                <div className="flex flex-col gap-4">
                  <div>
                    <h1 className="text-xl font-bold">Student reviews</h1>
                  </div>
                  <div className="card flex flex-col gap-6">
                    {course.reviews.map((review) => {
                      return (
                        <div className=" flex justify-between">
                          <div className="flex gap-4">
                            <div className="h-10 w-10">
                              <Avatar name={review.student.name} />
                            </div>
                            <div className="flex flex-col gap-1">
                              <p className="text-md font-semibold">
                                {review.student.name}
                              </p>
                              <span className="flex gap-2 items-center font-bold">
                                <FaStar color="yellow" /> {review.rating}
                              </span>
                              <p className="text-sm text-justify w-[14rem] md:w-full text-gray-500">
                                {review.comment}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">
                              {formatDistanceToNowStrict(
                                new Date(review.created_at),
                                { addSuffix: true },
                              )}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* trainer detail part */}
                <div className="card mb-8">
                  <div className="flex gap-6">
                    <div className="h-16 w-16">
                      <Avatar name={course.instructor.name} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h1 className="text-lg font-bold">
                        {course.instructor.name}
                      </h1>
                      <span className="text-sm text-gray-600">
                        {course.instructor.designation} ·{" "}
                        {course.instructor.experience}
                      </span>
                      <div className="flex gap-2.5 text-[12px] md:text-[14px] md:flex-row md:gap-4">
                        <span className="flex gap-2 items-center">
                          <FaRegStar size={16} /> {course.instructor.rating}{" "}
                          rating
                        </span>
                        <span className="flex gap-2 items-center">
                          <FiUsers size={16} />{" "}
                          {course.instructor.total_students} students
                        </span>
                        <span className="flex gap-2 items-center">
                          <TbBrandDatabricks size={16} />{" "}
                          {course.instructor.total_courses} courses
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* middle-right side  */}
              <div>
                <div className="card flex flex-col gap-2">
                  <div>
                    <iframe
                      className="w-full md:w-[20rem] h-[15rem] rounded-xl"
                      src={course.preview_video}
                      title="Course Preview"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex gap-1 items-center">
                    <span className="text-xl font-extrabold text-slate-900">
                      {course.price.currency}. {course.price.current_price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {course.price.original_price}
                    </span>
                    <Badge badgeType="rejected">
                      {course.price.discount_percentage}% off
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button btnType="primary">Enroll now</Button>
                    <Button btnType="secondary">
                      <LuPlay /> Watch free preview
                    </Button>
                  </div>
                  <div className="w-full border h-0.1 text-gray-300"></div>

                  {course.features.map((feature) => {
                    return (
                      <div className="flex items-center gap-4">
                        <div>
                          <span>{<feature.Icon size={24} />}</span>
                        </div>
                        <div className="flex gap-2">
                          <p className="text-md text-gray-800">
                            {feature.title}
                          </p>
                          <p className="text-md text-gray-800">
                             {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Section>
          </>
        );
};

export default CourseDetailPage;
