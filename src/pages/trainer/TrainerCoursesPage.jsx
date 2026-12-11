import React from 'react'
import { Link } from 'react-router-dom'
import { FiPlus } from 'react-icons/fi'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Button from '../../components/ui/Button'

const TrainerCoursesPage = () => {
  const myCoursesPage = {
  count: 6,
  next: null,
  previous: null,
  results: [
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e01",
      title: "React & Next.js Bootcamp",
      slug: "react-nextjs-bootcamp",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
      status: "published",
      difficulty_level: "intermediate",
      is_featured: true,
      category_name: "Web Development",
      category_full_path: "Development / Web Development",
      price_detail: [{ currency: "NPR", amount: "4999.00", discount_amount: "750.00", final_amount: "4249.00" }],
      average_rating: "4.90",
      total_reviews: 186,
      total_students: 612,
      total_lessons: 42,
      total_duration_seconds: 64800,
      created_at: "2026-03-14T08:20:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e02",
      title: "UI/UX Design Fundamentals",
      slug: "ui-ux-design-fundamentals",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
      status: "published",
      difficulty_level: "beginner",
      is_featured: false,
      category_name: "Design",
      category_full_path: "Design / UI/UX",
      price_detail: [{ currency: "NPR", amount: "3499.00", discount_amount: "0.00", final_amount: "3499.00" }],
      average_rating: "4.70",
      total_reviews: 98,
      total_students: 348,
      total_lessons: 28,
      total_duration_seconds: 41400,
      created_at: "2026-04-02T10:05:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e05",
      title: "Python for Absolute Beginners",
      slug: "python-for-absolute-beginners",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&auto=format&fit=crop",
      status: "published",
      difficulty_level: "beginner",
      is_featured: false,
      category_name: "Programming",
      category_full_path: "Development / Programming",
      price_detail: [{ currency: "NPR", amount: "2499.00", discount_amount: "500.00", final_amount: "1999.00" }],
      average_rating: "4.80",
      total_reviews: 74,
      total_students: 240,
      total_lessons: 36,
      total_duration_seconds: 50400,
      created_at: "2026-05-18T07:30:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e03",
      title: "Data Analysis with Excel & SQL",
      slug: "data-analysis-excel-sql",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
      status: "in_review",
      difficulty_level: "beginner",
      is_featured: false,
      category_name: "Data",
      category_full_path: "Data / Analysis",
      price_detail: [{ currency: "NPR", amount: "2999.00", discount_amount: "0.00", final_amount: "2999.00" }],
      average_rating: "0.00",
      total_reviews: 0,
      total_students: 0,
      total_lessons: 19,
      total_duration_seconds: 27000,
      created_at: "2026-10-20T06:45:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e04",
      title: "IELTS Preparation Masterclass",
      slug: "ielts-preparation-masterclass",
      thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop",
      status: "rejected",
      difficulty_level: "all",
      is_featured: false,
      category_name: "Languages",
      category_full_path: "Languages / English",
      price_detail: [{ currency: "NPR", amount: "3999.00", discount_amount: "0.00", final_amount: "3999.00" }],
      average_rating: "0.00",
      total_reviews: 0,
      total_students: 0,
      total_lessons: 3,
      total_duration_seconds: 5400,
      created_at: "2026-11-25T09:30:00Z",
    },
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e06",
      title: "Flutter Mobile App Development",
      slug: "flutter-mobile-app-development",
      thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&auto=format&fit=crop",
      status: "draft",
      difficulty_level: "intermediate",
      is_featured: false,
      category_name: "Mobile",
      category_full_path: "Development / Mobile",
      price_detail: [],
      average_rating: "0.00",
      total_reviews: 0,
      total_students: 0,
      total_lessons: 0,
      total_duration_seconds: 0,
      created_at: "2026-12-08T05:10:00Z",
    },
  ],
};
// GET /api/courses/me/
  return (
    <>
      <DashboardSectionHeader
        title="My Courses"
        subtitle="Courses you have created and their status."
        action={
          <Link to="/trainer/courses/new">
            <Button>
              <FiPlus /> New course
            </Button>
          </Link>
        }
      />
    </>
  )
}

export default TrainerCoursesPage
