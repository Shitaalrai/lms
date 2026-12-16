import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Tag from '../../components/ui/Tag'
import { formatNum, monthFormattedDate } from '../help/helper'
import { useQuery } from '@tanstack/react-query'
import { adminOrdersQuery } from '../../lib/mutationQueries/Admin'
import Loader from '../../components/ui/Loader'

const statusStyles = {
  PAYMENT_UNDER_REVIEW: { label: 'Under review', badge: 'review' },
  PENDING_PAYMENT: { label: 'Pending payment', badge: 'pending' },
  COMPLETED: { label: 'Completed', badge: 'published' },
  CANCELLED: { label: 'Cancelled', badge: 'rejected' },
}

const orders = [
  {
    id: "o-0001",
    order_number: "LMS-10431",
    student_name: "Aarav Sharma",
    student_email: "aarav@example.com",
    course_title: "React & Next.js Bootcamp",
    status: "PAYMENT_UNDER_REVIEW",
    course_price_snapshot: "4249.00",
    payment_submission: { id: "ps-01", review_status: "pending", created_at: "2026-12-09T10:20:00Z" },
    created_at: "2026-12-09T10:15:00Z",
  },
  {
    id: "o-0002",
    order_number: "LMS-10430",
    student_name: "Pooja Khadka",
    student_email: "pooja@example.com",
    course_title: "UI/UX Design Fundamentals",
    status: "PENDING_PAYMENT",
    course_price_snapshot: "3499.00",
    payment_submission: null,
    created_at: "2026-12-09T09:00:00Z",
  },
  {
    id: "o-0003",
    order_number: "LMS-10425",
    student_name: "Roshan Maharjan",
    student_email: "roshan@example.com",
    course_title: "Python for Absolute Beginners",
    status: "COMPLETED",
    course_price_snapshot: "1999.00",
    payment_submission: { id: "ps-02", review_status: "approved", created_at: "2026-12-07T08:40:00Z" },
    created_at: "2026-12-07T08:30:00Z",
  },
  {
    id: "o-0004",
    order_number: "LMS-10419",
    student_name: "Nisha Tamang",
    student_email: "nisha@example.com",
    course_title: "Data Analysis with Excel & SQL",
    status: "CANCELLED",
    course_price_snapshot: "2999.00",
    payment_submission: { id: "ps-03", review_status: "rejected", created_at: "2026-12-05T12:00:00Z" },
    created_at: "2026-12-05T11:45:00Z",
  },
]

const filters = [
  'All',
  'PAYMENT_UNDER_REVIEW',
  'PENDING_PAYMENT',
  'COMPLETED',
  'CANCELLED',
]

const AdminOrdersPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const { data, isPending } = useQuery(adminOrdersQuery())
  const orders  = data?.results ?? []

  if (isPending) {
    return <Loader label='' fullPage={true} />
  }
  const getFilteredOrders = orders.filter((order) => {
    if (selectedFilter === 'All') return true
    return order.status === selectedFilter
  })

  return (
    <>
      <DashboardSectionHeader
        title="Orders & Payment Verification"
        subtitle="Verify manual payments and release course access."
      />

      <div className='mt-6 flex flex-wrap items-center gap-2'>
        {filters.map((filter) => (
          <Tag
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            tagType={selectedFilter === filter ? 'selected' : 'chip'}
          >
            {statusStyles[filter]?.label ?? filter}
          </Tag>
        ))}
      </div>

      <div className='card mt-4 overflow-hidden p-0'>
        <div className='w-full overflow-x-auto'>
          <table className='w-full min-w-[960px] text-left text-[14px]'>
            <thead className='border-b border-gray-200 bg-white'>
              <tr className='text-[14px] uppercase tracking-wider text-gray-500'>
                <th className='px-5 py-4.5 font-semibold'>Order</th>
                <th className='px-5 py-4.5 font-semibold'>Student</th>
                <th className='px-5 py-4.5 font-semibold'>Course</th>
                <th className='px-5 py-4.5 font-semibold'>Amount</th>
                <th className='px-5 py-4.5 font-semibold'>Status</th>
                <th className='px-5 py-4.5' />
              </tr>
            </thead>

            <tbody className='bg-white'>
              {getFilteredOrders.map((order) => {
                const status = statusStyles[order.status] ?? {
                  label: order.status,
                  badge: 'draft',
                }
                const isPendingPayment =
                  order.status === 'PAYMENT_UNDER_REVIEW'

                return (
                  <tr
                    key={order.id}
                    className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60'
                  >
                    <td className='px-5 py-4.5 whitespace-nowrap'>
                      <p className='font-semibold'>#{order.order_number}</p>
                      <p className='text-[12px] text-gray-400'>
                        {monthFormattedDate(order.created_at)}
                      </p>
                    </td>

                    <td className='px-5 py-4.5 whitespace-nowrap'>
                      <div className='flex items-center gap-3'>
                        <span className='h-9 w-9 shrink-0 overflow-hidden rounded-full'>
                          <Avatar name={order.student_name} />
                        </span>
                        <div className='leading-tight'>
                          <p className='font-semibold'>{order.student_name}</p>
                          <p className='text-[12px] text-gray-400'>
                            {order.student_email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className='px-5 py-4.5 max-w-[220px]'>
                      {order.course_title}
                    </td>

                    <td className='px-5 py-4.5 font-semibold whitespace-nowrap'>
                      Rs. {formatNum(Number(order.course_price_snapshot))}
                    </td>

                    <td className='px-5 py-4.5'>
                      <Badge badgeType={status.badge}>{status.label}</Badge>
                    </td>

                    <td className='px-5 py-4.5'>
                      <div className='flex items-center justify-end gap-2'>
                        <Button
                          btnType='secondary'
                          className='h-8 px-3 text-[12px]'
                        >
                          View
                        </Button>
                        {isPendingPayment && (
                          <>
                            <Button
                              btnType='approve'
                              className='h-8 px-3 text-[12px]'
                            >
                              Approve
                            </Button>
                            <Button
                              btnType='reject'
                              className='h-8 px-3 text-[12px]'
                            >
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {getFilteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className='px-5 py-10 text-center text-[13px] text-gray-500'
                  >
                    No orders match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default AdminOrdersPage
