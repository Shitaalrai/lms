import React from "react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import DashboardSectionHeader from "../../components/ui/DashboardSectionHeader";
import { formatMoney, formattedDate } from "../help/helper";
import { useQuery } from "@tanstack/react-query";
import api from "../../api/api";
import Loader from "../../components/ui/Loader";

export const DateFormat = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const MyOrdersPage = () => {
  const ordersJson = [
    {
      id: "a1b2c3d4-1111-4222-8333-123456789001",
      order_number: "ORD-2026-001",
      course: {
        id: "c1d2e3f4-1111-4222-8333-123456789001",
        title: "Complete React.js Development",
        slug: "complete-react-js-development",
        thumbnail:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
        status: "published",
        difficulty_level: "beginner",
        is_featured: true,
        category_name: "Web Development",
        category_full_path: "Development / Web Development / Frontend",
        price_detail: {
          currency: "NPR",
          amount: "5000",
          discount_amount: "1000",
          final_amount: "4000",
        },
        average_rating: "4.80",
        total_reviews: 245,
        total_students: 1250,
        total_lessons: 45,
        total_duration_seconds: 36000,
        created_at: "2026-10-15T08:30:00.000Z",
      },
      status: "PENDING_PAYMENT",
      course_price_snapshot: "4000.00",
      payment_submission: {
        id: "p1d2e3f4-1111-4222-8333-123456789001",
        proof_image: "https://example.com/payments/payment-001.jpg",
        payment_method: "pm1d2e3f4-1111-4222-8333-123456789001",
        review_status: "pending",
        student_payment_note: "Payment completed through eSewa.",
        rejection_reason: "",
        created_at: "2026-12-01T10:30:00.000Z",
      },
      created_at: "2026-12-01T10:00:00.000Z",
      completed_at: null,
      cancelled_at: null,
      is_expired: false,
    },
    {
      id: "a1b2c3d4-2222-4222-8333-123456789002",
      order_number: "ORD-2026-002",
      course: {
        id: "c1d2e3f4-2222-4222-8333-123456789002",
        title: "Full Stack Web Development",
        slug: "full-stack-web-development",
        thumbnail:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        status: "published",
        difficulty_level: "intermediate",
        is_featured: true,
        category_name: "Programming",
        category_full_path: "Development / Programming / Full Stack",
        price_detail: {
          currency: "NPR",
          amount: "12000",
          discount_amount: "2000",
          final_amount: "10000",
        },
        average_rating: "4.90",
        total_reviews: 380,
        total_students: 2100,
        total_lessons: 85,
        total_duration_seconds: 72000,
        created_at: "2026-09-20T09:00:00.000Z",
      },
      status: "COMPLETED",
      course_price_snapshot: "10000.00",
      payment_submission: {
        id: "p1d2e3f4-2222-4222-8333-123456789002",
        proof_image: "https://example.com/payments/payment-002.jpg",
        payment_method: "pm1d2e3f4-2222-4222-8333-123456789002",
        review_status: "approved",
        student_payment_note: "Paid successfully via Khalti.",
        rejection_reason: "",
        created_at: "2026-11-25T11:00:00.000Z",
      },
      created_at: "2026-11-25T10:30:00.000Z",
      completed_at: "2026-11-25T12:00:00.000Z",
      cancelled_at: null,
      is_expired: false,
    },
    {
      id: "a1b2c3d4-3333-4222-8333-123456789003",
      order_number: "ORD-2026-003",
      course: {
        id: "c1d2e3f4-3333-4222-8333-123456789003",
        title: "UI/UX Design Masterclass",
        slug: "ui-ux-design-masterclass",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
        status: "published",
        difficulty_level: "beginner",
        is_featured: false,
        category_name: "Design",
        category_full_path: "Design / UI UX Design",
        price_detail: {
          currency: "NPR",
          amount: "6000",
          discount_amount: "500",
          final_amount: "5500",
        },
        average_rating: "4.60",
        total_reviews: 180,
        total_students: 950,
        total_lessons: 32,
        total_duration_seconds: 28800,
        created_at: "2026-10-05T07:00:00.000Z",
      },
      status: "CANCELLED",
      course_price_snapshot: "5500.00",
      payment_submission: {
        id: "p1d2e3f4-3333-4222-8333-123456789003",
        proof_image: "https://example.com/payments/payment-003.jpg",
        payment_method: "pm1d2e3f4-3333-4222-8333-123456789003",
        review_status: "rejected",
        student_payment_note: "Uploaded payment screenshot.",
        rejection_reason: "The uploaded payment screenshot is unclear.",
        created_at: "2026-11-20T08:00:00.000Z",
      },
      created_at: "2026-11-20T07:30:00.000Z",
      completed_at: null,
      cancelled_at: "2026-11-21T09:00:00.000Z",
      is_expired: false,
    },
    {
      id: "a1b2c3d4-4444-4222-8333-123456789004",
      order_number: "ORD-2026-004",
      course: {
        id: "c1d2e3f4-4444-4222-8333-123456789004",
        title: "Python Programming for Beginners",
        slug: "python-programming-for-beginners",
        thumbnail:
          "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
        status: "published",
        difficulty_level: "beginner",
        is_featured: false,
        category_name: "Programming",
        category_full_path: "Development / Programming / Python",
        price_detail: {
          currency: "NPR",
          amount: "3500",
          discount_amount: "500",
          final_amount: "3000",
        },
        average_rating: "4.70",
        total_reviews: 320,
        total_students: 1800,
        total_lessons: 50,
        total_duration_seconds: 43200,
        created_at: "2026-09-10T06:00:00.000Z",
      },
      status: "PENDING_PAYMENT",
      course_price_snapshot: "3000.00",
      payment_submission: {
        id: "p1d2e3f4-4444-4222-8333-123456789004",
        proof_image: "https://example.com/payments/payment-004.jpg",
        payment_method: "pm1d2e3f4-4444-4222-8333-123456789004",
        review_status: "pending",
        student_payment_note: "Transferred through mobile banking.",
        rejection_reason: "",
        created_at: "2026-12-05T13:00:00.000Z",
      },
      created_at: "2026-12-05T12:30:00.000Z",
      completed_at: null,
      cancelled_at: null,
      is_expired: false,
    },
    {
      id: "a1b2c3d4-5555-4222-8333-123456789005",
      order_number: "ORD-2026-005",
      course: {
        id: "c1d2e3f4-5555-4222-8333-123456789005",
        title: "Advanced JavaScript and TypeScript",
        slug: "advanced-javascript-typescript",
        thumbnail:
          "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
        status: "published",
        difficulty_level: "advanced",
        is_featured: true,
        category_name: "Web Development",
        category_full_path: "Development / Web Development / JavaScript",
        price_detail: {
          currency: "NPR",
          amount: "8000",
          discount_amount: "1000",
          final_amount: "7000",
        },
        average_rating: "4.85",
        total_reviews: 290,
        total_students: 1450,
        total_lessons: 60,
        total_duration_seconds: 54000,
        created_at: "2026-08-15T10:00:00.000Z",
      },
      status: "EXPIRED",
      course_price_snapshot: "7000.00",
      payment_submission: {
        id: "p1d2e3f4-5555-4222-8333-123456789005",
        proof_image: "",
        payment_method: "pm1d2e3f4-5555-4222-8333-123456789005",
        review_status: "pending",
        student_payment_note: "",
        rejection_reason: "",
        created_at: "2026-12-02T10:00:00.000Z",
      },
      created_at: "2026-12-02T09:00:00.000Z",
      completed_at: null,
      cancelled_at: null,
      is_expired: true,
    },
  ];

  const {data,isPending} = useQuery({
    queryKey: ["Learner_orders"],
    queryFn: async () => {
      const res = await api.get("/api/orders/me/?page_size=100");
      return res.data;
    },
  });
  

  const statusBadge = {
    PENDING_PAYMENT: "pending",
    COMPLETED: "published",
    CANCELLED: "rejected",
    EXPIRED: "draft",
  };
if(isPending) return <Loader fullPage={true} label=""/>
  return (
    <div className="flex flex-col gap-4">
      <DashboardSectionHeader
        title="My Orders"
        subtitle="Track your payments and enrollments."
      />

      {/* Table  */}
      <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar">
        <table className="card overflow-hidden w-full text-left">
          <thead className="border-b border-gray-200">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className=" py-4.5 px-5 font-semibold">ORDER</th>
              <th className=" py-4.5 px-5 font-semibold">COURSE</th>
              <th className=" py-4.5 px-5 font-semibold">AMOUNT</th>
              <th className=" py-4.5 px-5 font-semibold">STATUS</th>
              <th className=" py-4.5 px-5 font-semibold">DATE</th>
              <th className=" py-4.5 px-5 font-semibold"></th>
            </tr>
          </thead>
           {data?.results?.length === 0 ? (
              <tr><td colSpan={5} className="px-5 py-10 text-center text-[13px] text-gray-500"> No Orders found.</td></tr>
            ) : (
          <tbody className="bg-white">
            {data?.results?.map((order) => {
              return (
                <tr key={order.id}>
                  <td className=" py-4.5 px-5 font-semibold">
                   {order.order_number}
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500">
                    {order.course.title}
                  </td>
                  <td className=" py-4.5 px-5 font-semibold">
                    {formatMoney(order.course.price_detail.amount)}
                  </td>
                  <td className=" py-4.5 px-5 ">
                    <Badge badgeType={statusBadge[order.status]}>
                      {order.course.status}
                    </Badge>
                  </td>
                  <td className=" py-4.5 px-5  text-gray-500">
                    {DateFormat(order.created_at)}
                  </td>
                  <td className="flex justify-center items-center  gap-2 py-4.5 px-5 font-semibold">
                    {order.status == "PENDING_PAYMENT" ? (
                      <Button btnType="primary">Upload proof</Button>
                    ) : (
                      <Button btnType="secondary">View</Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>)}
        </table>
      </div>
    </div>
  );
};

export default MyOrdersPage;
