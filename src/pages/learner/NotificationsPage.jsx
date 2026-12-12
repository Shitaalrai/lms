import React, { useRef } from 'react'
import Button from '../../components/ui/Button'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import { FiAward, FiBell, FiBook, FiBriefcase, FiCheckCircle, FiCreditCard, FiDollarSign, FiLock, FiPlay, FiShield, FiXCircle } from 'react-icons/fi';
import { formattedDate } from '../help/helper';
import { IoNotificationsOffSharp } from 'react-icons/io5';

const NotificationsPage = () => {
  const notifications = [
    {
      id: "d1000000-0000-4000-8000-000000000001",
      title: "Payment approved",
      msg: "Your order LMS-10431 was approved. You can start learning now.",
      notification_type: "ORDER",
      audience: "USER",
      reference_id: "e1000000-0000-4000-8000-000000000001", // order id
      is_read: false,
      created_at: "2026-12-09T06:00:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000002",
      title: "Enrolled successfully",
      msg: "You are now enrolled in React & Next.js Bootcamp.",
      notification_type: "ENROLLMENT",
      audience: "USER",
      reference_id: "c1000000-0000-4000-8000-000000000001", // course id
      is_read: false,
      created_at: "2026-12-09T06:01:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000003",
      title: "Payment under review",
      msg: "We received your proof for order LMS-10482. We will verify it within 24 hours.",
      notification_type: "ORDER",
      audience: "USER",
      reference_id: "e1000000-0000-4000-8000-000000000002",
      is_read: false,
      created_at: "2026-12-08T11:30:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000004",
      title: "Payment rejected",
      msg: "Order LMS-10290: the receipt was unclear. Please upload a new proof.",
      notification_type: "ORDER",
      audience: "USER",
      reference_id: "e1000000-0000-4000-8000-000000000003",
      is_read: true,
      created_at: "2026-12-08T09:15:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000005",
      title: "New lesson published",
      msg: "“Fetching data from an API” was added to React & Next.js Bootcamp.",
      notification_type: "COURSE",
      audience: "USER",
      reference_id: "c1000000-0000-4000-8000-000000000001",
      is_read: true,
      created_at: "2026-12-07T14:00:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000006",
      title: "Live class tomorrow",
      msg: "Live Q&A: Next.js routing starts tomorrow at 7:00 PM.",
      notification_type: "COURSE",
      audience: "USER",
      reference_id: "c1000000-0000-4000-8000-000000000001",
      is_read: true,
      created_at: "2026-12-06T08:00:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000007",
      title: "Password changed",
      msg: "Your password was changed. If this wasn't you, reset it now.",
      notification_type: "AUTH",
      audience: "USER",
      reference_id: null,
      is_read: true,
      created_at: "2026-12-04T17:45:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000008",
      title: "Trainer application approved",
      msg: "Congratulations! You can now create and publish courses.",
      notification_type: "TRAINER",
      audience: "USER",
      reference_id: "f1000000-0000-4000-8000-000000000001", // trainer profile id
      is_read: true,
      created_at: "2026-12-03T10:00:00.000Z",
    },
    {
      id: "d1000000-0000-4000-8000-000000000009",
      title: "Payout sent",
      msg: "Rs. 28,000 was sent to your eSewa account.",
      notification_type: "PAYOUT",
      audience: "USER",
      reference_id: "a1000000-0000-4000-8000-000000000001", // payout id
      is_read: true,
      created_at: "2026-12-01T12:00:00.000Z",
    }
  ];
  const typeStyle = {
  ORDER:      { icon: FiCreditCard, color: "bg-[#FEF1DB] text-[#B54708]" },
  ENROLLMENT: { icon: FiBook,       color: "bg-[#E3F8EE] text-[#067647]" },
  COURSE:     { icon: FiPlay,       color: "bg-[#EEEBFF] text-[#4637B8]" },
  AUTH:       { icon: FiLock,       color: "bg-[#E3F1FF] text-[#175CD3]" },
  TRAINER:    { icon: FiAward,      color: "bg-[#EEEBFF] text-[#4637B8]" },
  PAYOUT:     { icon: FiDollarSign, color: "bg-[#E3F8EE] text-[#067647]" },
}
  return (
    <div>
      <DashboardSectionHeader
        title="Notification"
        subtitle="Updates about your courses, orders and payments."
        className="mb-4"
        action={<Button btnType='secondary'>Mark all as read</Button>}
      />
      <div className='mt-10 flex flex-col gap-4 '>
        {
          notifications.length == 0 ?
            <div className="flex  items-center justify-center  h-[12rem]">
              <div className="flex flex-col gap-1">
                <div className="flex justify-center">

                  <IoNotificationsOffSharp size={30} className="text-gray-500" />
                </div>

                <p className="text-gray-500">

                  No new notifications for the moment.
                </p>
              </div>
            </div> : <div className="  flex flex-col gap-4 justify-center "
            >

              {notifications.map((n, i) => {
                const { icon: Icon, color } = typeStyle[n.notification_type] ?? typeStyle.ORDER;

                return (
                  <div
                    key={i}
                    className={`card flex items-center  gap-4 px-5 py-4 ${n.is_read ? "bg-white" : "bg-indigo-50!"
                      } `}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}
                    >
                      <Icon className={`w-5 h-5`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                      <p className="text-sm text-gray-500 ">{n.msg}</p>
                    </div>

                    <span className="text-xs text-gray-500 whitespace-nowrap">{formattedDate(n.created_at)}</span>

                    {!n.is_read && <span className="w-2 h-2 rounded-full bg-indigo-600" />}

                  </div>

                );
              })}

            </div>
        }
      </div>
    </div>
  )
}

export default NotificationsPage
