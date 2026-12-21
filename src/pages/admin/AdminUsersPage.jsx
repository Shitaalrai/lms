import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { FiSearch } from 'react-icons/fi'
import { monthFormattedDate } from '../help/helper'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminUsersQuery } from '../../lib/mutationQueries/Admin'
import Loader from '../../components/ui/Loader'
import UserModal from '../../components/modals/UserModal'
import { confirmModal } from '../../components/helpers/confirmModal'
import api from '../../api/api'
import toast from 'react-hot-toast'

const roleStyles = {
  ADMIN: { label: 'Admin', badge: 'pending' },
  TRAINER: { label: 'Trainer', badge: 'featured' },
  STUDENT: { label: 'Student', badge: 'review' },
}

const getUserRole = (roles = []) => {
  if (roles.includes('ADMIN')) return 'ADMIN'
  if (roles.includes('TRAINER')) return 'TRAINER'
  return 'STUDENT'
}



const AdminUsersPage = () => {
  const [search, setSearch] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const queryClient = useQueryClient()
  const { data, isPending } = useQuery(adminUsersQuery())
  const adminUsers = data?.results ?? []
  const handleUserActive = useMutation({
    mutationFn: ({ userId, activate }) => api.patch(`/api/admin/users/${userId}/`, { is_active: activate }),
    onSuccess: (data, variables) => {
      toast.success(
        variables.activate ? "User activated." : "User deactivated."
      )
      queryClient.invalidateQueries({ queryKey: ["admin-users"] })

    },
    onError: () => {
      toast.error("Something went wrong.")
    }
  })
  if (isPending) {
    return <Loader label='' fullPage={true} />
  }
  const filteredUsers = adminUsers.filter((user) => {
    const term = search.trim().toLowerCase()
    return !term || (user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term))
  })

  const toggleUserActive = (user) => {
    const deactivate = user.is_active
    const ask = deactivate ? confirmModal.negative : confirmModal.positive

    ask(
      `${deactivate ? 'Deactivate' : 'Activate'} user?`,
      `${user.name} will ${deactivate
        ? 'lose access until reactivated'
        : 'regain access to their account'
      }.`,
      () =>
        handleUserActive.mutate({
          userId: user.id,
          activate: !deactivate,
        }),
    )
  }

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
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className='size-9 rounded-full object-cover'
                            />
                          ) : (
                            <Avatar name={user.name} />
                          )}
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
                      <Badge badgeType={user.is_active ? 'published' : 'rejected'}>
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
                          onClick={() => setSelectedUser(user)}
                        >
                          View
                        </Button>

                        <Button
                          onClick={() => toggleUserActive(user)}
                          isLoading={
                            handleUserActive.isPending &&
                            handleUserActive.variables?.userId === user.id
                          }
                          btnType={user.is_active ? 'reject' : 'primary'}
                          className='h-8 px-3 text-[12px] w-30'
                        >
                          {user.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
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

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </>
  )
}

export default AdminUsersPage
