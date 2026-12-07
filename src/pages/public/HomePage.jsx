import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { FaUser } from "react-icons/fa6";
import { IoChatboxOutline, IoMoonOutline } from "react-icons/io5";
import Section from "../../components/ui/Section.jsx";
import { CiMobile3, CiSearch } from "react-icons/ci";
import { MdOutlineBarChart, MdOutlineCheck } from "react-icons/md";
import { TbBrandDatabricks, TbCategory } from "react-icons/tb";
import { BsCurrencyDollar } from "react-icons/bs";
import CourseCards from "../../components/CourseCards.jsx";

const HomePage = () => {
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
                <h1 className="text-[17px] font-semibold ">{catagories.title}</h1>
                <p className="text-[14px] text-gray-500">{catagories.courses}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* card section part  */}
      <Section title={"Featured Courses"} subtitle={"Hand-picked by our team"}>
        <div className="grid grid-cols-5 gap-4">
        <CourseCards />
        </div>
      </Section>
    </>
  );
};

export default HomePage;
