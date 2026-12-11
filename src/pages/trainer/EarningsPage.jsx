import React from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'

const EarningsPage = () => {
  const cards = [
    { label: "Available balance", value: "34,600" },
    { label: "Total earned", value: " 184,500" },
    { label: "Paid out", value: "149,900" },
    { label: "This month", value: "15%" },
  ];
  const payouts = {
    count: 3,
    next: null,
    previous: null,
    results: [
      { id: "p1", amount: "28000.00", reference_id: "PAY-101", remarks: "December payout via eSewa", receipt: "", trainer_name: "Sita Gurung", trainer_email: "sita@example.com", created_at: "2026-12-01T09:00:00Z" },
      { id: "p2", amount: "21500.00", reference_id: "PAY-087", remarks: "November payout, Nabil Bank", receipt: "", trainer_name: "Sita Gurung", trainer_email: "sita@example.com", created_at: "2026-11-01T09:00:00Z" },
      { id: "p3", amount: "17200.00", reference_id: "PAY-064", remarks: "October payout via eSewa", receipt: "", trainer_name: "Sita Gurung", trainer_email: "sita@example.com", created_at: "2026-10-01T09:00:00Z" },
    ],
  };
  const transactions = {
    count: 48,
    next: "https://lms.lunar.sanamtamang.com.np/api/trainer/transactions/?page=2",
    previous: null,
    results: [
      { id: "t1", amount: "4249.00", transaction_type: "TRAINER_EARNING", reference_id: "ORD-1042", description: "Aarav Sharma enrolled in React & Next.js Bootcamp", created_at: "2026-12-05T10:15:00Z" },
      { id: "t2", amount: "-750.00", transaction_type: "PLATFORM_COMMISSION", reference_id: "ORD-1042", description: "Platform commission (15%)", created_at: "2026-12-05T10:15:00Z" },
      { id: "t3", amount: "-28000.00", transaction_type: "TRAINER_PAYOUT", reference_id: "PAY-101", description: "Payout to eSewa", created_at: "2026-12-01T09:00:00Z" },
      { id: "t4", amount: "2974.00", transaction_type: "TRAINER_EARNING", reference_id: "ORD-1031", description: "Pooja Khadka enrolled in UI/UX Design Fundamentals", created_at: "2026-11-28T14:40:00Z" },
      { id: "t5", amount: "-2974.00", transaction_type: "REFUND", reference_id: "ORD-1019", description: "Refund for cancelled order", created_at: "2026-11-20T11:05:00Z" },
    ],
  };
  const T_Badge = {
    TRAINER_EARNING: { label: "Earning", badge: "published" },
    PLATFORM_COMMISSION: { label: "Commission", badge: "draft" },
    TRAINER_PAYOUT: { label: "Payout", badge: "review" },
    REFUND: { label: "Refund", badge: "rejected" },
  };
  return (
    <>
      <DashboardSectionHeader
        title="Earnings & Payouts"
        subtitle="Payouts are processed monthly by the admin team."
      />
    </>
  )
}

export default EarningsPage
