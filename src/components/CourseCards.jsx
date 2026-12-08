import React, { useState } from "react";
import Badge from "./ui/Badge";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import { FaStar } from "react-icons/fa6";

function CourseCards(
 { thumbnail,
  is_featured,
  category_name,
  title,
  trainer_name,
  average_rating,
  total_reviews,
  total_lessons,
  difficulty_level,
  currency,
  amount}
) {
  return (
    <>
      <div className="courseCard w-[21rem] cursor-pointer">
        <div className="relative h-[15rem]">
          <img
            src={thumbnail}
            alt=""
            className="w-full rounded-t-xl h-full object-cover"
          />
          {is_featured && (
            <Badge badgeType="featured" className="absolute top-5 right-5">
              {" "}
              Featured
            </Badge>
          )}
        </div>
        <div className="flex flex-col gap-2 px-4 py-2">
          <div>
            <span className="text-purple-600 text-sm font-semibold">
              {category_name}
            </span>
          </div>
          <div>
            <p className="text-[18px] font-bold">{title}</p>
          </div>
          <div className="flex gap-2 items-center">
            <div className="h-8 w-8">
              <Avatar name={trainer_name} />
            </div>
            <span className="text-[14px] text-gray-400">{trainer_name}</span>
          </div>
          <div className="flex justify-between items-center text-[14px]">
            <div className="flex items-center">
              <span className="flex gap-2  text-gray-400">
                <FaStar size={20} color="yellow" />
                <span className="text-black font-bold">{average_rating}</span>
              </span>
              <span className=" text-gray-400">({total_reviews})</span>
            </div>
            <div className="flex gap-2">
              <span className=" text-gray-400">{total_lessons} lessons</span>
              <span className="text-gray-400">· {difficulty_level}</span>
            </div>
          </div>
          <div className="h-0.1 w-full border text-gray-300"></div>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold">
              {currency} {amount}
            </span>
            <Button btnType="secondary">View</Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CourseCards;
