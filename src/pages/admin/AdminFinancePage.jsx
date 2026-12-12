import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import StatsCard from '../../components/ui/StatsCard'
import Badge from '../../components/ui/Badge'
import { FaPercent, FaWallet } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'
import { formatMoney, formatNum, monthFormattedDate } from '../help/helper'

const typeStyles = {
  TRAINER_EARNING: { label: 'Trainer earning', badge: 'published' },
  PLATFORM_COMMISSION: { label: 'Commission', badge: 'featured' },
  TRAINER_PAYOUT: { label: 'Payout', badge: 'review' },
  REFUND: { label: 'Refund', badge: 'rejected' },
}

const transactions = [
  { id: "t1", amount: "4249.00", transaction_type: "TRAINER_EARNING", reference_id: "LMS-10431", description: "Aarav Sharma enrolled in React & Next.js Bootcamp", created_at: "2026-12-09T10:30:00Z" },
  { id: "t2", amount: "750.00", transaction_type: "PLATFORM_COMMISSION", reference_id: "LMS-10431", description: "Platform commission (15%)", created_at: "2026-12-09T10:30:00Z" },
  { id: "t3", amount: "28000.00", transaction_type: "TRAINER_PAYOUT", reference_id: "PAY-101", description: "Payout to Sita Gurung", created_at: "2026-12-01T09:00:00Z" },
  { id: "t4", amount: "2974.00", transaction_type: "REFUND", reference_id: "LMS-10380", description: "Refund for cancelled order", created_at: "2026-11-20T11:05:00Z" },
]

const payouts = [
  {
    id: "p1",
    amount: "28000.00",
    reference_id: "PAY-101",
    remarks: "December payout via eSewa",
    receipt: null,
    trainer_name: "Sita Gurung",
    trainer_email: "sita@example.com",
    created_at: "2026-12-01T09:00:00Z",
  },
  {
    id: "p2",
    amount: "15500.00",
    reference_id: "PAY-100",
    remarks: "November payout, Nabil Bank",
    receipt: "https://lms.lunar.sanamtamang.com.np/media/receipts/pay-100.jpg",
    trainer_name: "Rohan Thapa",
    trainer_email: "rohan@example.com",
    created_at: "2026-11-30T09:00:00Z",
  },
]

const TransactionsTable = () => (
  <div className='card mt-4 overflow-hidden p-0'>
    <div className='w-full overflow-x-auto'>
      <table className='w-full min-w-[720px] text-left text-[14px]'>
        <thead className='border-b border-gray-200 bg-white'>
          <tr className='text-[14px] uppercase tracking-wider text-gray-500'>
            <th className='px-5 py-4.5 font-semibold'>Date</th>
            <th className='px-5 py-4.5 font-semibold'>Description</th>
            <th className='px-5 py-4.5 font-semibold'>Type</th>
            <th className='px-5 py-4.5 font-semibold'>Amount</th>
          </tr>
        </thead>

        <tbody className='bg-white'>
          {transactions.map((transaction) => {
            const type = typeStyles[transaction.transaction_type]
            const isDebit =
              transaction.transaction_type === 'TRAINER_PAYOUT' ||
              transaction.transaction_type === 'REFUND'
            const amount = Math.abs(Number(transaction.amount))
            return (
              <tr
                key={transaction.id}
                className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60'
              >
                <td className='px-5 py-4.5 whitespace-nowrap text-gray-500'>
                  {monthFormattedDate(transaction.created_at)}
                </td>
                <td className='px-5 py-4.5 font-semibold'>
                  {transaction.description}
                </td>
                <td className='px-5 py-4.5'>
                  <Badge badgeType={type.badge}>{type.label}</Badge>
                </td>
                <td
                  className={`px-5 py-4.5 font-semibold whitespace-nowrap ${
                    isDebit ? 'text-red-500' : 'text-green-500'
                  }`}
                >
                  {isDebit ? '-' : '+'} Rs. {formatNum(amount)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  </div>
)

const PayoutsTable = () => (
  <div className='card mt-4 overflow-hidden p-0'>
    <div className='w-full overflow-x-auto'>
      <table className='w-full min-w-[820px] text-left text-[14px]'>
        <thead className='border-b border-gray-200 bg-white'>
          <tr className='text-[14px] uppercase tracking-wider text-gray-500'>
            <th className='px-5 py-4.5 font-semibold'>Date</th>
            <th className='px-5 py-4.5 font-semibold'>Trainer</th>
            <th className='px-5 py-4.5 font-semibold'>Reference</th>
            <th className='px-5 py-4.5 font-semibold'>Remarks</th>
            <th className='px-5 py-4.5 font-semibold'>Receipt</th>
            <th className='px-5 py-4.5 font-semibold'>Amount</th>
          </tr>
        </thead>

        <tbody className='bg-white'>
          {payouts.map((payout) => (
            <tr
              key={payout.id}
              className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60'
            >
              <td className='px-5 py-4.5 whitespace-nowrap text-gray-500'>
                {monthFormattedDate(payout.created_at)}
              </td>
              <td className='px-5 py-4.5 whitespace-nowrap'>
                <p className='font-semibold'>{payout.trainer_name}</p>
                <p className='text-[12px] text-gray-400'>
                  {payout.trainer_email}
                </p>
              </td>
              <td className='px-5 py-4.5 whitespace-nowrap text-gray-500'>
                {payout.reference_id}
              </td>
              <td className='px-5 py-4.5 text-gray-500'>{payout.remarks}</td>
              <td className='px-5 py-4.5 whitespace-nowrap'>
                {payout.receipt ? (
                  <a
                    href={payout.receipt}
                    target='_blank'
                    rel='noreferrer'
                    className='font-semibold text-primary hover:underline'
                  >
                    View
                  </a>
                ) : (
                  <span className='text-gray-400'>—</span>
                )}
              </td>
              <td className='px-5 py-4.5 font-semibold whitespace-nowrap text-red-500'>
                - Rs. {formatNum(Number(payout.amount))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

const revenueSplit = [
  { label: "Platform commission", value: formatMoney(612000), icon: FaPercent },
  { label: "Trainers earned", value: formatMoney(27300000), icon: FaChalkboardTeacher },
  { label: "Total revenue", value: formatMoney(723000), icon: FaWallet },
]

const tabs = [
  { id: 'transactions', label: 'Transactions' },
  { id: 'payouts', label: 'Payout history' },
]

const AdminFinancePage = () => {
  const [activeTab, setActiveTab] = useState('transactions')

  return (
    <>
      <DashboardSectionHeader
        title="Finance"
        subtitle="Ledger of every earning, commission, payout and refund."
      />

      <div className='mt-6 grid grid-cols-1 gap-6 md:grid-cols-3'>
        {revenueSplit.map(({ label, value, icon }) => (
          <StatsCard key={label} label={label} value={value} icon={icon} />
        ))}
      </div>

      <div className='mt-8 flex gap-6 border-b border-slate-200'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type='button'
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer border-b-2 pb-3 text-[13px] transition-colors ${
              activeTab === tab.id
                ? 'border-primary font-semibold text-primary'
                : 'border-transparent font-medium text-gray-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'transactions' ? <TransactionsTable /> : <PayoutsTable />}
    </>
  )
}

export default AdminFinancePage
