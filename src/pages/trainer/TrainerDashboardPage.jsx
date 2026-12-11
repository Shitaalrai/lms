import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';

export  const overview = {
  courses: {
    total_courses: 6,
    published: 3,
    in_review: 1,
    draft: 1,
    rejected: 1,
    archived: 0,
  },
  students_and_enrollments: {
    total_unique_students: 1284,
    total_enrollments: 1602,
    new_enrollments_this_month: 86,
  },
  earnings: {
    total_lifetime_earnings: "184500.00",
    earnings_this_month: "42300.00",
    withdrawn_amount: "149900.00",
    available_balance: "34600.00",
    monthly_trend: [
      { month: "2026-07", label: "Jul", earnings: "18200.00" },
      { month: "2026-08", label: "Aug", earnings: "24500.00" },
      { month: "2026-09", label: "Sep", earnings: "21800.00" },
      { month: "2026-10", label: "Oct", earnings: "31200.00" },
      { month: "2026-11", label: "Nov", earnings: "36800.00" },
      { month: "2026-12", label: "Dec", earnings: "42300.00" },
    ],
  },
  reviews: {
    total_reviews: 326,
    average_rating: "4.80",
  },
};
export const topCourses = {
  count: 6,
  next: "https://lms.lunar.sanamtamang.com.np/api/courses/me/?page=2&page_size=4",
  previous: null,
  results: [
    {
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e01",
      title: "React & Next.js Bootcamp",
      slug: "react-nextjs-bootcamp",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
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
      thumbnail:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop",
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
      id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e03",
      title: "Data Analysis with Excel & SQL",
      slug: "data-analysis-excel-sql",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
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
      thumbnail:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop",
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
  ],
};
const TrainerDashboardPage = () => {
  // /api/trainer/analytics/overview/


// /api/courses/me/?page_size=4

  return (
    < >
      <DashboardSectionHeader
        title="Trainer Dashboard"
        subtitle="Your teaching performance at a glance."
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

export default TrainerDashboardPage
