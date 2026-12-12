import React from 'react'
import Button from '../../components/ui/Button'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import StatsCard from '../../components/ui/StatsCard'
import { FaBookOpen, FaClipboardList, FaGraduationCap, FaPercent, FaStar, FaUsers, FaWallet } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'
import { FiAward, FiBook, FiCreditCard, FiDollarSign, FiLock, FiPlay } from 'react-icons/fi'
import { formatMoney, formatNum, formattedDate } from '../help/helper'

const OverviewHelper = ({ title, subtitle, children }) => {
  return (
    <div className="card flex flex-col">
      <div className='flex items-start justify-between gap-3'>
        <h2 className={`text-[15px]  font-semibold  tracking-wide`}>
          {title}
        </h2>
        {subtitle && <span className='text-[12px] text-gray-400'>{subtitle}</span>}
      </div>
      {children}
    </div>
  )
}
const AdminOverviewPage = () => {
  const adminOverview = {
    users: { total_users: 12480, new_users_this_month: 342 },
    trainers: { total_trainers: 148, active_trainers: 146, suspended_trainers: 2 },
    courses: { total_courses: 236, published: 172, in_review: 4, draft: 41, rejected: 12, archived: 7 },
    categories: [
      { category_id: 1, category_name: "Web Development", category_slug: "web-development", course_count: 54 },
      { category_id: 2, category_name: "Design", category_slug: "design", course_count: 38 },
      { category_id: 3, category_name: "Data", category_slug: "data", course_count: 31 },
      { category_id: 4, category_name: "Languages", category_slug: "languages", course_count: 27 },
      { category_id: 5, category_name: "Mobile", category_slug: "mobile", course_count: 22 },
    ],
    enrollments: { total_enrollments: 18902, active_enrollments: 16240, new_enrollments_this_month: 1204 },
    revenue: {
      total_platform_revenue: "4820000.00",
      total_trainer_earnings: "27300000.00",
      revenue_this_month: "612000.00",
    },
    reviews: { total_reviews: 5120, average_platform_rating: "4.70" },
    orders: {
      total_orders: 1718,
      pending_payment_orders: 21,
      payment_under_review_orders: 7,
      pending_payment_submissions: 7,
      completed_orders: 1602,
      cancelled_orders: 88,
    },
  };
  const latestActivity = {
    count: 12,
    next: "https://lms.lunar.sanamtamang.com.np/api/admin/notifications/?page=2&page_size=4",
    previous: null,
    results: [
      { id: "an1", title: "Payment proof submitted", msg: "Order LMS-10431 needs review.", notification_type: "ORDER", audience: "ADMIN", reference_id: "o-0001", is_read: false, created_at: "2026-12-12T07:55:00Z" },
      { id: "an2", title: "Course submitted", msg: "Data Analysis with Excel & SQL.", notification_type: "COURSE", audience: "ADMIN", reference_id: "d3a1c1f0-5b7e-4a52-9c11-0a1b2c3d4e03", is_read: false, created_at: "2026-12-12T05:40:00Z" },
      { id: "an3", title: "New trainer application", msg: "Rohan Thapa.", notification_type: "TRAINER", audience: "ADMIN", reference_id: "9c2f6a40-7d1e-4b8a-a1d2-0a1b2c3d4e02", is_read: true, created_at: "2026-12-10T10:00:00Z" },
      { id: "an4", title: "Payout recorded", msg: "Rs. 28,000 to Sita Gurung.", notification_type: "PAYOUT", audience: "ADMIN", reference_id: "PAY-101", is_read: true, created_at: "2026-12-01T09:00:00Z" },
    ],
  };
  const cards = [
    { label: "Total revenue", value: formatMoney(adminOverview.revenue.total_platform_revenue), icon: FaWallet },
    { label: "Total users", value: formatNum(adminOverview.users.total_users), icon: FaUsers },
    { label: "Published courses", value: formatNum(adminOverview.courses.published), icon: FaBookOpen },
    { label: "Enrollments", value: formatNum(adminOverview.enrollments.total_enrollments), icon: FaGraduationCap },
    { label: "Trainers", value: "142", icon: FaChalkboardTeacher },
    { label: "Orders under review", value: "7", icon: FaClipboardList },
    { label: "Avg. course rating", value: "4.7", icon: FaStar },
    { label: "Platform commission", value: formatMoney(String(Number(adminOverview.revenue.total_platform_revenue)*0.15)), icon: FaPercent },
  ];

  const revenueSplit = [
    {
      label: "Platform commission",
      color: "text-primary-dark",
      value: formatMoney(adminOverview.revenue.revenue_this_month)
    },
    {
      label: "Trainers earned",
      color: "text-green-700",
      value: formatMoney(adminOverview.revenue.total_trainer_earnings),
    },
    {
      label: "Total revenue",
      color: "",
      value: formatMoney(String(Number(adminOverview.revenue.total_platform_revenue)*0.15)),

    },
  ]
  const ordersByStatus = [
    { label: "Completed", value: adminOverview.orders.completed_orders, bg: "bg-green-500" },
    { label: "Pending payment", value: adminOverview.orders.pending_payment_orders, bg: "bg-slate-400" },
    { label: "Payment under review", value: adminOverview.orders.payment_under_review_orders, bg: "bg-blue-500" },
    { label: "Cancelled", value: adminOverview.orders.cancelled_orders, bg: "bg-red-500" },
  ];

  const topCategories = adminOverview.categories;

  const needsAttention = [
    {
      label: "Payment proofs to review",
      detail: `${adminOverview.orders.pending_payment_submissions} orders under review`,
      action: "Open",
      bg: "bg-amber-500",
    },
    {
      label: "Courses waiting for approval",
      detail: `${adminOverview.courses.in_review} courses in review`,
      action: "Open",
      bg: "bg-blue-500",
    },
    {
      label: "Orders awaiting payment",
      detail: `${adminOverview.orders.pending_payment_orders} orders pending payment`,
      action: "View",
      bg: "bg-slate-400",
    },
    {
      label: "Suspended trainers",
      detail: `${adminOverview.trainers.suspended_trainers} trainers suspended`,
      action: "View",
      bg: "bg-red-500",
    },
  ];

  const enrollmentTrainers = [
    {
      label: "Active enrollments",
      value: formatNum(adminOverview.enrollments.active_enrollments),
      color: "text-primary-dark",
    },
    {
      label: "New this month",
      value: formatNum(adminOverview.enrollments.new_enrollments_this_month),
      color: "text-green-600",
    },
    {
      label: "Active trainers",
      value: formatNum(adminOverview.trainers.active_trainers),
      color: "text-primary-dark",
    },
    {
      label: "Suspended",
      value: formatNum(adminOverview.trainers.suspended_trainers),
      color: "text-red-500",
    },
  ];

  const typeStyle = {
    ORDER: { icon: FiCreditCard, color: "bg-[#FEF1DB] text-[#B54708]" },
    ENROLLMENT: { icon: FiBook, color: "bg-[#E3F8EE] text-[#067647]" },
    COURSE: { icon: FiPlay, color: "bg-[#EEEBFF] text-[#4637B8]" },
    AUTH: { icon: FiLock, color: "bg-[#E3F1FF] text-[#175CD3]" },
    TRAINER: { icon: FiAward, color: "bg-[#EEEBFF] text-[#4637B8]" },
    PAYOUT: { icon: FiDollarSign, color: "bg-[#E3F8EE] text-[#067647]" },
  };
  return (
    <>
      <DashboardSectionHeader
        title="Platform Overview"
        subtitle={`Welcome back, admin. Here is how Lunar LMS is doing.`}
      />
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 py-6'>
        {
          cards.map(({ label, value, icon }) => (
            <StatsCard key={label} label={label} value={value} icon={icon} />
          ))
        }
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 grid-rows-2 gap-x-3 gap-y-2 '>
        {/* revenue split */}
        <OverviewHelper title={"Revenue split"} subtitle={"all time"}>
          <div className='mt-4 flex flex-wrap gap-4'>

            {
              revenueSplit.map(({label,color,value}) => (
                <div key={label} className='bg-blue-50/80 grow rounded-lg p-3'>
                  <span className='text-gray-600'>
                    {label}
                  </span>
                  <p className={`${color} font-bold text-[24px]`}>
                    {value}
                  </p>
                </div>
              ))
            }
          </div>
        </OverviewHelper>

        {/* orders by status */}
        <OverviewHelper title={"Orders by status"} subtitle={`${formatNum(adminOverview.orders.total_orders)} total`}>
          <div className='mt-4 divide-y divide-slate-100'>
            {
              ordersByStatus.map(({ label, value, bg }) => (
                <div key={label} className='flex items-center justify-between py-3'>
                  <span className='flex items-center gap-2.5 text-[13px] text-gray-600'>
                    <span className={`h-2 w-2 rounded-full ${bg}`} />
                    {label}
                  </span>
                  <span className='text-[14px] font-bold'>{formatNum(value)}</span>
                </div>
              ))
            }
          </div>
        </OverviewHelper>

        {/* top categories */}
        <OverviewHelper title={"Top categories"} subtitle='by course count'>
          <div className='mt-3 divide-y divide-slate-100'>
            {
              topCategories.map(({ category_id, category_name, course_count }, index) => (
                <div key={category_id} className='flex items-center justify-between py-2.5'>
                  <div className='flex items-center gap-3'>
                    <span className={`h-7 w-7 rounded-full flex items-center justify-center text-[12px] font-bold ${index === 0 ? 'bg-primary text-white' : 'bg-primary-tint text-primary'}`}>
                      {index + 1}
                    </span>
                    <span className='text-[13px] font-semibold text-slate-700'>{category_name}</span>
                  </div>
                  <span className='text-[12px] text-gray-400'>{course_count} courses</span>
                </div>
              ))
            }
          </div>
        </OverviewHelper>

        {/* needs your attention */}
        <OverviewHelper title={"Needs your attention"} subtitle='live counts'>
          <div className='mt-3 divide-y divide-slate-100'>
            {
              needsAttention.map(({ label, detail, action, bg }) => (
                <div key={label} className='flex items-center justify-between gap-3 py-3'>
                  <div className='flex items-start gap-2.5'>
                    <span className={`mt-1.5 h-2 w-2 rounded-full ${bg}`} />
                    <div>
                      <p className='text-[13px] font-semibold'>{label}</p>
                      <p className='text-[12px] text-gray-400'>{detail}</p>
                    </div>
                  </div>
                  <Button btnType='secondary' className='h-8 px-3 text-[12px]'>
                    {action}
                  </Button>
                </div>
              ))
            }
          </div>
        </OverviewHelper>

        {/* enrollments and trainers */}
        <OverviewHelper title={"Enrollments and trainers"} subtitle='live'>
          <div className='mt-4 grid grid-cols-2 gap-3'>
            {
              enrollmentTrainers.map(({ label, value, color }) => (
                <div key={label} className='bg-blue-50/80 rounded-lg p-3'>
                  <span className='text-[12px] text-gray-600'>{label}</span>
                  <p className={`${color} font-bold text-[24px]`}>{value}</p>
                </div>
              ))
            }
          </div>
        </OverviewHelper>

        {/* latest activity */}
        <OverviewHelper title={"Latest activity"} subtitle='notifications'>
          <div className='mt-3 divide-y divide-slate-100'>
            {
              latestActivity.results.map(({ id, title, msg, notification_type, created_at }) => {
                const { icon: Icon, color } = typeStyle[notification_type] ?? typeStyle.ORDER;
                return (
                  <div key={id} className='flex items-start justify-between gap-3 py-3'>
                    <div className='flex items-start gap-3'>
                      <span className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center ${color}`}>
                        <Icon className='w-5 h-5' />
                      </span>
                      <div>
                        <p className='text-[13px] font-semibold'>{title}</p>
                        <p className='text-[12px] text-gray-400'>{msg}</p>
                      </div>
                    </div>
                    <span className='whitespace-nowrap text-[11px] text-gray-400'>{formattedDate(created_at)}</span>
                  </div>
                );
              })
            }
          </div>
        </OverviewHelper>
      </div>
    </>
  )
}

export default AdminOverviewPage
