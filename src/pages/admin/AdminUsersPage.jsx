import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { FiSearch } from 'react-icons/fi'
import { monthFormattedDate } from '../help/helper'

const roleStyles = {
  ADMIN: { label: 'Admin', badge: 'pending' },
  TRAINER: { label: 'Trainer', badge: 'featured' },
  LEARNER: { label: 'Learner', badge: 'draft' },
}

const getUserRole = (roles = []) => {
  if (roles.includes('ADMIN')) return 'ADMIN'
  if (roles.includes('TRAINER')) return 'TRAINER'
  return 'LEARNER'
}

const adminUsers = [
  {
    id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b02",
    email: "pooja@example.com",
    username: "pooja.khadka",
    name: "Pooja Khadka",
    phone_number: "+9779801234567",
    avatar: null,
    is_active: true,
    is_staff: false,
    email_verified: true,
    roles: ["USER"],
    trainer_profile_id: null,
    created_at: "2026-03-12T08:20:00Z",
  },
  {
    id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b00",
    email: "sita@example.com",
    username: "sita.gurung",
    name: "Sita Gurung",
    phone_number: "+9779841234567",
    avatar: null,
    is_active: true,
    is_staff: false,
    email_verified: true,
    roles: ["USER", "TRAINER"],
    trainer_profile_id: "9c2f6a40-7d1e-4b8a-a1d2-0a1b2c3d4e01",
    created_at: "2026-02-01T06:00:00Z",
  },
  {
    id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b09",
    email: "sanam@example.com",
    username: "sanam.tamang",
    name: "Sanam Tamang",
    phone_number: null,
    avatar: null,
    is_active: true,
    is_staff: true,
    email_verified: true,
    roles: ["USER", "ADMIN"],
    trainer_profile_id: null,
    created_at: "2026-01-05T05:00:00Z",
  },
  {
    id: "b7e1a9c0-2d4f-4a6b-8c10-1f2e3d4c5b11",
    email: "spam@example.com",
    username: "spam.user",
    name: "Spam User",
    phone_number: null,
    avatar: null,
    is_active: false,
    is_staff: false,
    email_verified: false,
    roles: ["USER"],
    trainer_profile_id: null,
    created_at: "2026-11-30T14:10:00Z",
  },
]

const AdminUsersPage = () => {
  const [search, setSearch] = useState('')

  const filteredUsers = adminUsers.filter((user) => {
    const term = search.trim().toLowerCase()
    return !term || user.name.toLowerCase().includes(term)
  })

  return (
    <>
      <DashboardSectionHeader
        title="Users"
        subtitle="Manage accounts and roles."
      />

      <div className='mt-6 flex flex-wrap items-center gap-3'>
        <div className='w-full min-w-0 sm:w-[360px]'>
          <Input
            id='user-search'
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder='Search by name or email...'
            icon={<FiSearch size={18} />}
            iconPlacement='left'
          />
        </div>
      </div>

      <div className='card mt-6 overflow-hidden p-0'>
        <div className='w-full overflow-x-auto'>
          <table className='w-full min-w-[840px] text-left'>
            <thead className='border-b border-slate-200 bg-white'>
              <tr className='text-[11px] tracking-wider text-gray-400 uppercase'>
                <th className='px-5 py-4 font-semibold'>User</th>
                <th className='px-5 py-4 font-semibold'>Role</th>
                <th className='px-5 py-4 font-semibold'>Status</th>
                <th className='px-5 py-4 font-semibold'>Email</th>
                <th className='px-5 py-4 font-semibold'>Joined</th>
                <th className='px-5 py-4' />
              </tr>
            </thead>

            <tbody className='bg-white'>
              {filteredUsers.map((user) => {
                const roleInfo = roleStyles[getUserRole(user.roles)]
                return (
                  <tr
                    key={user.id}
                    className='border-b border-slate-100 last:border-0 hover:bg-slate-50/60'
                  >
                    <td className='px-5 py-4 whitespace-nowrap'>
                      <div className='flex items-center gap-3'>
                        <div className='size-9 shrink-0'>
                          <Avatar name={user.name} />
                        </div>
                        <div className='leading-tight'>
                          <p className='text-[14px] font-semibold text-slate-900'>
                            {user.name}
                          </p>
                          <p className='text-[12px] text-gray-400'>
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className='px-5 py-4'>
                      <Badge badgeType={roleInfo.badge}>{roleInfo.label}</Badge>
                    </td>

                    <td className='px-5 py-4'>
                      <Badge badgeType={user.is_active ? 'published' : 'draft'}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>

                    <td className='px-5 py-4'>
                      <Badge
                        badgeType={user.email_verified ? 'published' : 'pending'}
                      >
                        {user.email_verified ? 'Verified' : 'Unverified'}
                      </Badge>
                    </td>

                    <td className='px-5 py-4 text-[13px] whitespace-nowrap text-gray-500'>
                      {monthFormattedDate(user.created_at)}
                    </td>

                    <td className='px-5 py-4'>
                      <div className='flex items-center justify-end gap-2'>
                        <Button
                          btnType='secondary'
                          className='h-8 px-3 text-[12px]'
                        >
                          View
                        </Button>
                        <Button
                          btnType='secondary'
                          className='h-8 px-3 text-[12px]'
                        >
                          Roles
                        </Button>
                        {user.is_active ? (
                          <Button
                            btnType='reject'
                            className='h-8 px-3 text-[12px]'
                          >
                            Deactivate
                          </Button>
                        ) : (
                          <Button
                            btnType='approve'
                            className='h-8 px-3 text-[12px]'
                          >
                            Activate
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className='px-5 py-10 text-center text-[13px] text-gray-500'
                  >
                    No users match these filters.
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

export default AdminUsersPage
