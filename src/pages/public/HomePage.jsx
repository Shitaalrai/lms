import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaCode, FaUser } from "react-icons/fa6";
import { IoChatboxOutline, IoMoonOutline } from "react-icons/io5";
import Section from "../../components/ui/Section.jsx";
import { CiMobile3, CiSearch } from "react-icons/ci";
import { MdOutlineBarChart, MdOutlineCheck } from "react-icons/md";
import { TbBrandDatabricks, TbCategory } from "react-icons/tb";
import { BsCurrencyDollar } from "react-icons/bs";
import CourseCards from "../../components/CourseCards.jsx";

const HomePage = () => {
  const Courses = 
    [
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa2",
        title: "Full Stack Web Development with MERN",
        subtitle:
          "Build modern full-stack applications using MongoDB, Express, React and Node.js",
        slug: "full-stack-web-development-mern",
        category_name: "Web Development",
        category_full_path:
          "Development > Web Development > Full Stack Development",
        price_detail: {
          currency: "NPR",
          amount: "8000.00",
          discount_amount: "2000.00",
          final_amount: "6000.00",
        },
        trainer_name: "Amit Verma",
        trainer_username: "amitverma",
        thumbnail:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        difficulty_level: "intermediate",
        average_rating: "4.9",
        total_reviews: 512,
        total_students: 3200,
        total_lessons: 92,
        total_duration_seconds: 54000,
        is_featured: true,
        is_video_free: true,
        video: "https://example.com/videos/mern-introduction.mp4",
      },
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa3",
        title: "Python Programming for Beginners",
        subtitle:
          "Learn Python programming from scratch through hands-on exercises",
        slug: "python-programming-for-beginners",
        category_name: "Programming",
        category_full_path: "Development > Programming > Python",
        price_detail: {
          currency: "NPR",
          amount: "3500.00",
          discount_amount: "500.00",
          final_amount: "3000.00",
        },
        trainer_name: "Sneha Patel",
        trainer_username: "snehapatel",
        thumbnail:
          "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
        difficulty_level: "beginner",
        average_rating: "4.7",
        total_reviews: 328,
        total_students: 2450,
        total_lessons: 48,
        total_duration_seconds: 21600,
        is_featured: false,
        is_video_free: true,
        video: "https://example.com/videos/python-introduction.mp4",
      },
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa4",
        title: "UI UX Design Masterclass",
        subtitle: "Learn user interface and user experience design using Figma",
        slug: "ui-ux-design-masterclass",
        category_name: "UI UX Design",
        category_full_path: "Design > UI UX Design > Product Design",
        price_detail: {
          currency: "NPR",
          amount: "4500.00",
          discount_amount: "1000.00",
          final_amount: "3500.00",
        },
        trainer_name: "Priya Singh",
        trainer_username: "priyasingh",
        thumbnail:
          "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800",
        difficulty_level: "beginner",
        average_rating: "4.6",
        total_reviews: 189,
        total_students: 1200,
        total_lessons: 54,
        total_duration_seconds: 25200,
        is_featured: true,
        is_video_free: false,
        video: "https://example.com/videos/uiux-introduction.mp4",
      },
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa5",
        title: "Advanced JavaScript Concepts",
        subtitle:
          "Understand closures, promises, async programming and modern JavaScript",
        slug: "advanced-javascript-concepts",
        category_name: "Programming",
        category_full_path: "Development > Programming > JavaScript",
        price_detail: {
          currency: "NPR",
          amount: "4000.00",
          discount_amount: "500.00",
          final_amount: "3500.00",
        },
        trainer_name: "Arjun Thapa",
        trainer_username: "arjunthapa",
        thumbnail:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        difficulty_level: "advanced",
        average_rating: "4.9",
        total_reviews: 410,
        total_students: 2100,
        total_lessons: 42,
        total_duration_seconds: 18000,
        is_featured: false,
        is_video_free: true,
        video: "https://example.com/videos/javascript-introduction.mp4",
      },
    ];

  const stats = [
    { value: "25,000+", label: "Active learners" },
    { value: "320+", label: "Courses" },
    { value: "140", label: "Verified trainers" },
    { value: "4.7", label: "Average rating" },
  ];

  const category = [
    {
      title: "Programming",
      courses: "128 Courses",
      icon: FaCode,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Design",
      courses: "74 Courses",
      icon: TbCategory,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Business",
      courses: "96 Courses",
      icon: BsCurrencyDollar,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      title: "Data & AI",
      courses: "52 Courses",
      icon: MdOutlineBarChart,
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600",
    },
    {
      title: "Language",
      courses: "61 Courses",
      icon: IoChatboxOutline,
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600",
    },
    {
      title: "Mobile Dev",
      courses: "39 Courses",
      icon: CiMobile3,
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
    },
  ];

  const trending = [
    { title: "Next.js" },
    { title: "Python" },
    { title: "Figma" },
    { title: "SQL" },
    { title: "ILETS" },
    { title: "Flutter" },
    { title: "Digital Marketing" },
    { title: "Excel" },
  ];

  return (
    <>
      <Section className=" h-[350px] flex items-center">
        <div className="flex flex-col justify-center gap-4 ">
          <div>
            <h2 className="text-5xl font-bold ">Learn skills that</h2>
            <h2 className="text-5xl font-bold ">
              move your career{" "}
              <span className="text-primary relative">
                forward.
                <img
                  src="/images/Curve.png"
                  alt=""
                  className="absolute -bottom-[55%] left-0 w-full"
                />
              </span>
            </h2>
          </div>
          <div className="flex flex-col gap-2 text-gray-600">
            <p className="text-md w-[25rem]">
              Join 25,000+ learners taking practical courses from verified
              Nepali trainers. Pay easily with eSewa, Khalti or bank transfer.
            </p>
          </div>
          <div className="flex gap-2 text-gray-800">
            <span className="text-[12px]  flex items-center gap-1">
              <MdOutlineCheck size={15} /> 320+ courses
            </span>
            <span className="text-[12px]  flex items-center gap-1">
              <MdOutlineCheck size={15} /> 140 trainer
            </span>
            <span className="text-[12px]  flex items-center gap-1">
              <MdOutlineCheck size={15} /> Certificates
            </span>
          </div>
        </div>
        <div className="w-[35rem] h-[35rem] ml-auto">
          <img
            src="/images/heroSection.png"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </Section>

      <Section
        title={"Browse top categories"}
        linkLabel={"All categories"}
        linkTo="/courses"
      >
        <div className="grid grid-cols-6 gap-4">
          {category.map((catagories, i) => {
            return (
              <div
                key={i}
                className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-5  "
              >
                <div
                  className={`${catagories.iconBg} mb-4 flex h-11 w-11 items-center justify-center rounded-xl`}
                >
                  <catagories.icon size={23} className={catagories.iconColor} />
                </div>

                <h3 className="text-[16px] font-semibold text-slate-800 transition-colors group-hover:text-purple-700">
                  {catagories.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {catagories.courses}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* card section part  */}
      <Section
        title={"Featured Courses"}
        subtitle={"Hand-picked by our team"}
        linkLabel={"View all"}
        linkTo="/courses"
      >
        <div className="grid grid-cols-4 gap-4 justify-center">
          {Courses.map((course, i) => {
            return (
              <CourseCards
                thumbnail={course.thumbnail}
                is_featured={course.is_featured}
                category_name={course.category_name}
                title={course.title}
                trainer_name={course.trainer_name}
                average_rating={course.average_rating}
                total_reviews={course.total_reviews}
                total_lessons={course.total_lessons}
                difficulty_level={course.difficulty_level}
                currency={course.price_detail.currency}
                amount={course.price_detail.amount}
              />
            );
          })}
        </div>
      </Section>

      {/* trending insight part */}
      <Section
        title={
          <span className="flex gap-2 items-center">
            <FaArrowTrendUp size={20} /> Trending searches this week
          </span>
        }
        className="mx-15 my-8 card"
        subtitle={"What learner in Nepal are looking for right now"}
        linkLabel={"See insights"}
        linkTo="/trending"
      >
        <div>
          <div className="flex gap-2">
            {trending.map((trend, i) => {
              return (
                <Tag>
                  <FaArrowTrendUp size={15} /> {trend.title}
                </Tag>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Status part */}
      <div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-6 mx-15 my-10">
          {stats.map((item) => (
            <div
              key={item.value}
              className="flex flex-col gap-3 justify-center items-center border border-[#E6E8F0] bg-white px-4 py-6 rounded-xl"
            >
              <h2 className="text-4xl font-bold text-primary">{item.value}</h2>
              <p className="text-sm font-semibold text-gray-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* last section  */}
      <div className=" flex justify-between mx-15 my-8 items-center rounded-2xl border border-[#E6E8F0] bg-black p-8 h-[8rem]">
        <div>
          <h1 className="text-2xl text-white font-bold">
            {" "}
            Share what you know. Earn while you teach.
          </h1>
          <p className="text-gray-400 text-[14px]">
            Apply as a trainer, publish your course and get paid directly to
            eSewa, Khalti or your bank.
          </p>
        </div>
        <div>
          <Button btnType="accent">Become a tainer</Button>
        </div>
      </div>
    </>
  );
};

export default HomePage;
