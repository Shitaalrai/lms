import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { formatNum, monthFormattedDate } from '../help/helper'
import { FiSearch, FiX } from 'react-icons/fi'

const reviewStatusStyles = {
  approved: { label: 'Approved', badge: 'published' },
  pending: { label: 'Pending', badge: 'pending' },
  in_review: { label: 'In review', badge: 'review' },
  rejected: { label: 'Rejected', badge: 'rejected' },
}

const adminTrainers = [
  {
    id: "7b1c2d3e-0001-4a10-9c11-aaaaaaaa0001",
    user: { id: "u-101", name: "Sita Sharma" },
    email: "sita@example.com",
    review_status: "approved",
    is_suspended: false,
    commission_percentage: "15.00",
    pending_payout: "12500.00",
    created_at: "2026-08-14T09:30:00Z",
  },
  {
    id: "7b1c2d3e-0002-4a10-9c11-aaaaaaaa0002",
    user: { id: "u-102", name: "Ram Thapa" },
    email: "ram@example.com",
    review_status: "approved",
    is_suspended: false,
    commission_percentage: null, // null = platform default
    pending_payout: "0.00",
    created_at: "2026-09-02T11:10:00Z",
  },
  {
    id: "7b1c2d3e-0003-4a10-9c11-aaaaaaaa0003",
    user: { id: "u-103", name: "Anita Gurung" },
    email: "anita@example.com",
    review_status: "pending",
    is_suspended: false,
    commission_percentage: null,
    pending_payout: "0.00",
    created_at: "2026-11-28T07:45:00Z",
  },
  {
    id: "7b1c2d3e-0004-4a10-9c11-aaaaaaaa0004",
    user: { id: "u-104", name: "Bikash Rai" },
    email: "bikash@example.com",
    review_status: "rejected",
    is_suspended: false,
    commission_percentage: null,
    pending_payout: "0.00",
    created_at: "2026-10-05T15:00:00Z",
  },
  {
    id: "7b1c2d3e-0005-4a10-9c11-aaaaaaaa0005",
    user: { id: "u-105", name: "Mina Lama" },
    email: "mina@example.com",
    review_status: "approved",
    is_suspended: true,
    commission_percentage: "20.00",
    pending_payout: "3400.00",
    created_at: "2026-07-19T13:20:00Z",
  },
]

export const Modal = ({ title, subtitle, onClose, children }) => {
  return (
    <div
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className='w-full max-w-md rounded-2xl bg-white p-6'
      >
        <div className='flex items-start justify-between gap-3'>
          <div>
            <h2 className='text-[20px] font-bold tracking-tight'>{title}</h2>
            {subtitle && <p className='mt-1 text-[13px] text-gray-500'>{subtitle}</p>}
          </div>
          <button
            type='button'
            onClick={onClose}
            className='flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-slate-100 hover:text-slate-900'
          >
            <FiX size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

const AdminTrainersPage = () => {
  const [search, setSearch] = useState('')

  const filteredTrainers = adminTrainers.filter((trainer) => {
    const term = search.trim().toLowerCase()
    return !term || trainer.user.name.toLowerCase().includes(term)
  })

  return (
    <>
      <DashboardSectionHeader
        title="Trainers"
        subtitle="Review applications, set commissions, suspend accounts."
      />

      <div className='mt-6 flex flex-wrap items-center gap-3'>
        <div className='w-full min-w-0 sm:w-[360px]'>
          <Input
            id='trainer-search'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder='Search by name...'
            icon={<FiSearch size={18} />}
            iconPlacement='left'
          />
        </div>
      </div>

      <div className='card mt-6 overflow-hidden p-0'>
        <div className='w-full overflow-x-auto'>
          <table className='w-full min-w-[900px] text-left'>
            <thead className='border-b border-slate-200 bg-white'>
              <tr className='text-[11px] tracking-wider text-gray-400 uppercase'>
                <th className='px-5 py-4 font-semibold'>Trainer</th>
                <th className='px-5 py-4 font-semibold'>Status</th>
                <th className='px-5 py-4 font-semibold'>Commission</th>
                <th className='px-5 py-4 font-semibold'>Pending payout</th>
                <th className='px-5 py-4 font-semibold'>Joined</th>
                <th className='px-5 py-4' />
              </tr>
            </thead>

            <tbody className='bg-white'>
              {filteredTrainers.map((trainer) => {
                const review =
                  reviewStatusStyles[trainer.review_status] ?? {
                    label: trainer.review_status,
                    badge: 'draft',
                  }
                const canManage = !['pending', 'in_review', 'rejected'].includes(
                  trainer.review_status
                )
                return (
                  <tr
                    key={trainer.id}
                    className='border-b border-slate-100 last:border-0 hover:bg-slate-50/60'
                  >
                    <td className='px-5 py-4 whitespace-nowrap'>
                      <div className='flex items-center gap-3'>
                        <div className='size-9 shrink-0'>
                          <Avatar name={trainer.user.name} />
                        </div>
                        <div className='leading-tight'>
                          <p className='text-[14px] font-semibold text-slate-900'>
                            {trainer.user.name}
                          </p>
                          <p className='text-[12px] text-gray-400'>
                            {trainer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className='px-5 py-4'>
                      <div className='flex items-center gap-2'>
                        <Badge badgeType={review.badge}>{review.label}</Badge>
                        {trainer.is_suspended && (
                          <Badge badgeType='rejected'>Suspended</Badge>
                        )}
                      </div>
                    </td>

                    <td className='px-5 py-4 text-[13px] whitespace-nowrap text-gray-600'>
                      {trainer.commission_percentage === null
                        ? 'Default'
                        : `${Number(trainer.commission_percentage)}%`}
                    </td>

                    <td className='px-5 py-4 text-[13px] whitespace-nowrap text-gray-600'>
                      Rs. {formatNum(Number(trainer.pending_payout))}
                    </td>

                    <td className='px-5 py-4 text-[13px] whitespace-nowrap text-gray-500'>
                      {monthFormattedDate(trainer.created_at)}
                    </td>

                    <td className='px-5 py-4'>
                      <div className='flex items-center justify-end gap-2'>
                        <Button
                          btnType='secondary'
                          className='h-8 px-3 text-[12px]'
                        >
                          View
                        </Button>
                        {canManage && (
                          <>
                            <Button
                              btnType='secondary'
                              className='h-8 px-3 text-[12px]'
                            >
                              Commission
                            </Button>
                            {trainer.is_suspended ? (
                              <Button
                                btnType='approve'
                                className='h-8 px-3 text-[12px]'
                              >
                                Unsuspend
                              </Button>
                            ) : (
                              <Button
                                btnType='reject'
                                className='h-8 px-3 text-[12px]'
                              >
                                Suspend
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}

              {filteredTrainers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className='px-5 py-10 text-center text-[13px] text-gray-500'
                  >
                    No trainers match these filters.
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

export default AdminTrainersPage
