import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Button from "../../components/ui/Button.jsx";
import Input from "../../components/ui/Input.jsx";
import Tag from "../../components/ui/Tag.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Avatar from "../../components/ui/Avatar.jsx";
import { FaCode, FaUser } from "react-icons/fa6";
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
      <Section title={"Featured Courses"} subtitle={"Hand-picked by our team"}>
        <div className="grid grid-cols-5 gap-4">
          <CourseCards />
        </div>
      </Section>
    </>
  );
};

export default HomePage;
