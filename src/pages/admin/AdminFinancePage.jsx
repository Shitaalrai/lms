import React, { useState } from 'react'
import { useQueries } from '@tanstack/react-query'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import StatsCard from '../../components/ui/StatsCard'
import Badge from '../../components/ui/Badge'
import Loader from '../../components/ui/Loader'
import { FaPercent, FaWallet } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'
import { formatMoney, formatNum, monthFormattedDate } from '../help/helper'
import {
  adminCourseCommissionQuery,
  adminFinancePayoutsQuery,
  adminFinanceTransactionsQuery,
  adminOverviewQuery,
} from '../../lib/mutationQueries/Admin'

const typeStyles = {
  TRAINER_EARNING: { label: 'Trainer earning', badge: 'published' },
  PLATFORM_COMMISSION: { label: 'Commission', badge: 'featured' },
  TRAINER_PAYOUT: { label: 'Payout', badge: 'review' },
  REFUND: { label: 'Refund', badge: 'rejected' },
}

const TransactionsTable = ({ transactions, isPending, isError }) => (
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
          {isPending ? (
            <tr>
              <td colSpan={4}>
                <Loader label='Loading transactions...' />
              </td>
            </tr>
          ) : isError ? (
            <tr>
              <td
                colSpan={4}
                className='px-5 py-10 text-center text-[13px] text-gray-500'
              >
                Could not load transactions.
              </td>
            </tr>
          ) : transactions.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className='px-5 py-10 text-center text-[13px] text-gray-500'
              >
                No transactions found.
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => {
              const type = typeStyles[transaction.transaction_type] ?? {
                label: transaction.transaction_type,
                badge: 'draft',
              }
              const amount = Number(transaction.amount)
              const isDebit = amount < 0
              return (
                <tr
                  key={transaction.id}
                  className='border-b border-gray-100 last:border-0 hover:bg-slate-50/60'
                >
                  <td className='px-5 py-4.5 whitespace-nowrap text-gray-500'>
                    {monthFormattedDate(transaction.created_at)}
                  </td>
                  <td className='px-5 py-4.5 font-semibold'>
                    {transaction.description ?? transaction.reference_id}
                  </td>
                  <td className='px-5 py-4.5'>
                    <Badge badgeType={type.badge}>{type.label}</Badge>
                  </td>
                  <td
                    className={`px-5 py-4.5 font-semibold whitespace-nowrap ${
                      isDebit ? 'text-red-500' : 'text-green-500'
                    }`}
                  >
                    {isDebit ? '-' : '+'} Rs. {formatNum(Math.abs(amount))}
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  </div>
)

const PayoutsTable = ({ payouts, isPending, isError }) => (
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
          {isPending ? (
            <tr>
              <td colSpan={6}>
                <Loader label='Loading payout history...' />
              </td>
            </tr>
          ) : isError ? (
            <tr>
              <td
                colSpan={6}
                className='px-5 py-10 text-center text-[13px] text-gray-500'
              >
                Could not load payout history.
              </td>
            </tr>
          ) : payouts.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className='px-5 py-10 text-center text-[13px] text-gray-500'
              >
                No payouts found.
              </td>
            </tr>
          ) : (
            payouts.map((payout) => (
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
                <td className='px-5 py-4.5 text-gray-500'>
                  {payout.remarks ?? '—'}
                </td>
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
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
)

const tabs = [
  { id: 'transactions', label: 'Transactions' },
  { id: 'payouts', label: 'Payout history' },
]

const AdminFinancePage = () => {
  const [activeTab, setActiveTab] = useState('transactions')

  const [transactionsQuery, payoutsQuery, commissionQuery, overviewQuery] =
    useQueries({
      queries: [
        adminFinanceTransactionsQuery(),
        adminFinancePayoutsQuery(),
        adminCourseCommissionQuery(),
        adminOverviewQuery(),
      ],
    })

  const commissionPercentage =
    commissionQuery.data?.course_commission_percentage
  const overview = overviewQuery.data
  const totalRevenue = Number(overview?.revenue?.total_platform_revenue ?? 0)
  const commissionRate = Number(commissionPercentage ?? 0)

  const revenueSplit = [
    {
      label: 'Platform commission',
      value:
        overview && commissionPercentage != null
          ? formatMoney((totalRevenue * commissionRate) / 100)
          : '—',
      icon: FaPercent,
    },
    {
      label: 'Trainers earned',
      value: overview
        ? formatMoney(overview.revenue.total_trainer_earnings)
        : '—',
      icon: FaChalkboardTeacher,
    },
    {
      label: 'Total revenue',
      value: overview
        ? formatMoney(overview.revenue.total_platform_revenue)
        : '—',
      icon: FaWallet,
    },
  ]

  const transactions = transactionsQuery.data?.results ?? []
  const payouts = payoutsQuery.data?.results ?? []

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

      {activeTab === 'transactions' ? (
        <TransactionsTable
          transactions={transactions}
          isPending={transactionsQuery.isPending}
          isError={transactionsQuery.isError}
        />
      ) : (
        <PayoutsTable
          payouts={payouts}
          isPending={payoutsQuery.isPending}
          isError={payoutsQuery.isError}
        />
      )}
    </>
  )
}

export default AdminFinancePage
