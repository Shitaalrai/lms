import React, { useState } from "react";
import Badge from "./ui/Badge";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import { FaStar } from "react-icons/fa6";

function CourseCards() {
  const [Courses] = [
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
    ],
  ];
  return (
    <>
      {Courses.map((course, i) => {
        return (
          <div className="courseCard w-[21rem] cursor-pointer">
            <div className="relative h-[15rem]">
              <img
                src={course.thumbnail}
                alt=""
                className="w-full rounded-t-xl h-full object-cover"
              />
              {course.is_featured && <Badge badgeType="featured" className="absolute top-5 right-5">  Featured
              </Badge> }
            </div>
            <div className="flex flex-col gap-2 px-4 py-2">
              <div>
                <span className="text-purple-600 text-sm font-semibold">{course.category_name}</span>
              </div>
              <div>
                <p className="text-[18px] font-bold">{course.title}</p>
              </div>
              <div className="flex gap-2 items-center">
                <div className="h-8 w-8">
                  <Avatar name={course.trainer_name} />
                </div>
                <span className="text-[14px] text-gray-400">
                  {course.trainer_name}
                </span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <div className="flex items-center">
                <span className="flex gap-2  text-gray-400"><FaStar size={20} color="yellow" /><span className="text-black font-bold">{course.average_rating}</span></span>
                <span className=" text-gray-400">({course.total_reviews})</span>
                </div>
                <div className="flex gap-2">
                  <span className=" text-gray-400">
                    {course.total_lessons} lessons
                  </span>
                  <span className="text-gray-400">
                    · {course.difficulty_level}
                  </span>
                </div>
              </div>
              <div className="h-0.1 w-full border text-gray-300"></div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">{course.price_detail.currency} {course.price_detail.amount}</span>
                <Button btnType="secondary">View</Button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default CourseCards;
