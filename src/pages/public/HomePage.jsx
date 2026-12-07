import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { FaArrowTrendUp, FaUser } from "react-icons/fa6";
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
      icon: TbBrandDatabricks,
      iconBg: "bg-purple-200",
    },
    {
      title: "Design",
      courses: "74 Courses",
      icon: TbCategory,
      iconBg: "bg-blue-200",
    },
    {
      title: "Business",
      courses: "96 Courses",
      icon: BsCurrencyDollar,
      iconBg: "bg-orange-200",
    },
    {
      title: "Data & AI",
      courses: "52 Courses",
      icon: MdOutlineBarChart,
      iconBg: "bg-pink-200",
    },
    {
      title: "Language",
      courses: "61 Courses",
      icon: IoChatboxOutline,
      iconBg: "bg-blue-200",
    },
    {
      title: "Mobile Dev",
      courses: "39 Courses",
      icon: CiMobile3,
      iconBg: "bg-pink-200",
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
      <Section className="bg-linear-to-bl from-fuchsia-600 relative overflow-hidden to-purple-700 h-[350px] flex">
        <div className="flex flex-col justify-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-white">Learn skills that</h1>
            <h1 className="text-4xl font-bold text-white">
              move your career <span className="text-yellow-500">forward</span>.
            </h1>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-md w-[35rem] text-white">
              Join 25,000+ learners taking practical courses from verified
              Nepali trainers. Pay easily with eSewa, Khalti or bank transfer.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-[12px] text-white flex items-center gap-1">
              <MdOutlineCheck size={15} color="white" /> 320+ courses
            </span>
            <span className="text-[12px] text-white flex items-center gap-1">
              <MdOutlineCheck size={15} color="white" /> 140 trainer
            </span>
            <span className="text-[12px] text-white flex items-center gap-1">
              <MdOutlineCheck size={15} color="white" /> Certificates
            </span>
          </div>
        </div>

        <div className="w-[20rem] h-[20rem] absolute top-[-20%] right-[-5%] bg-white/20 rounded-full"></div>
        <div className="w-[20rem] h-[20rem] absolute bottom-[-65%] right-[-5%] bg-white/20 rounded-full"></div>
        <div className="w-[20rem] h-[20rem] absolute bottom-[-55%] right-[16%] bg-white/20 rounded-full"></div>
      </Section>

      <Section
        title={"Browse top categories"}
        linkLabel={"All categories"}
        linkTo="/courses"
      >
        <div className="grid grid-cols-6 gap-4">
          {category.map((catagories, i) => {
            return (
              <div className="card flex flex-col gap-0.5">
                <catagories.icon
                  size={35}
                  color="purple"
                  className={`${catagories.iconBg} rounded-lg p-2`}
                />
                <h1 className="text-[17px] font-semibold ">
                  {catagories.title}
                </h1>
                <p className="text-[14px] text-gray-500">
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
