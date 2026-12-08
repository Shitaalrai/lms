import React, { useState } from "react";
import Badge from "./ui/Badge";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import { FaStar } from "react-icons/fa6";
import { Link } from "react-router-dom";

function CourseCards({ course }) {
  const { thumbnail, is_featured, category_name, title, trainer_name,
    average_rating, total_reviews, total_lessons, difficulty_level,trainer_username,id,
    price_detail: { currency, amount } } = course;
  return (
    <>
      
<Link to={`/courses/${id}`}>
  <div className="courseCard group flex w-full max-w-[21rem] flex-col overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
  
    <div className="relative h-[10rem] shrink-0 overflow-hidden">
      <img
        src={thumbnail}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
  
      {is_featured && (
        <Badge
          badgeType="featured"
          className="absolute right-3 top-3"
        >
          Featured
        </Badge>
      )}
    </div>
  
    <div className="flex flex-1 flex-col p-4">
  
      <p className="text-[11px] font-semibold uppercase tracking-wide text-primary-dark">
        {category_name}
      </p>
  
      <h3 className="mt-1 truncate max-w-[30ch] text-base font-bold  text-slate-900">
        {title}
      </h3>
  
      {/* Trainer */}
  
        <Link to={`/trainers/${trainer_username}`}>
      <div className="mt-3 flex items-center gap-2">
        <div className="size-8 shrink-0 overflow-hidden rounded-full">
          <Avatar name={trainer_name} />
        </div>
  
          <span className="truncate text-sm text-slate-500">
            {trainer_name}
          </span>
      </div>
        </Link>
  
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex shrink-0 items-center gap-1.5 text-sm">
          <FaStar className="text-yellow-400" size={15} />
  
          <span className="font-semibold text-slate-800">
            {average_rating}
          </span>
  
          <span className="text-slate-400">
            ({total_reviews})
          </span>
        </div>
  
        <div className="flex min-w-0 items-center gap-1 text-xs text-slate-500">
          <span className="whitespace-nowrap">
            {total_lessons} lessons
          </span>
          <span>·</span>
          <span className="truncate">
            {difficulty_level}
          </span>
        </div>
      </div>
  
      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-lg font-bold text-slate-900">
          {currency} {amount}
        </span>
  
        <Button btnType="secondary">
          View
        </Button>
      </div>
  
    </div>
  </div>
</Link>

    </>
  );
}

export default CourseCards;
