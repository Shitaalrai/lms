import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { FaArrowTrendUp, FaUser } from "react-icons/fa6";
import { FaCode, FaUser } from "react-icons/fa6";
import { IoChatboxOutline, IoMoonOutline } from "react-icons/io5";
import Section from "../../components/ui/Section.jsx";
import { CiMobile3, CiSearch } from "react-icons/ci";
import { MdOutlineBarChart, MdOutlineCheck } from "react-icons/md";
import { TbBrandDatabricks, TbCategory } from "react-icons/tb";
import { BsCurrencyDollar } from "react-icons/bs";
import CourseCards from "../../components/CourseCards.jsx";

const HomePage = () => {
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
              move your career <span className="text-primary relative">forward.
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
          <CourseCards />
        </div>
      </Section>

      {/* trending insight part */}
      <Section
        title={
          <span className="flex gap-2 items-center">
            <FaArrowTrendUp size={20} /> Trending searches this week
          </span>
        }
        subtitle={"What learner in Nepal are looking for right now"}
        className="mx-15 my-8 card"
        linkLabel={"See insights"}
        linkTo="/trending"
      >
        <div className="flex gap-2">
          {trending.map((trend, i) => {
            return (
              <span className="inline-flex gap-4 text-[14px] cursor-pointer font-semibold items-center rounded-xl border py-1 px-3 border-[#E6E8F0] bg-white">
                <FaArrowTrendUp size={15} /> {trend.title}
              </span>
            );
          })}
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
      <div className="mx-15 mb-15 flex justify-between items-center rounded-2xl border border-[#E6E8F0] bg-black p-8 h-[8rem]">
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
