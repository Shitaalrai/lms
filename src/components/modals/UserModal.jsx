import React from 'react'
import Modal from '../ui/Modal'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { formattedDate, monthFormattedDate } from '../../pages/help/helper'

const roleStyles = {
  ADMIN: { label: 'Admin', badge: 'pending' },
  TRAINER: { label: 'Trainer', badge: 'featured' },
  STUDENT: { label: 'STUDENT', badge: 'review' },
}

const getRole = (roles = []) => {
  if (roles.includes('ADMIN')) return 'ADMIN'
  if (roles.includes('TRAINER')) return 'TRAINER'
  return 'STUDENT'
}

export const Detail = ({ label, children }) => (
  <div>
    <p className='text-[11px] font-semibold tracking-wider text-gray-400 uppercase'>
      {label}
    </p>
    <div className='mt-1 text-[13px] font-medium break-words text-slate-800'>
      {children || '—'}
    </div>
  </div>
)

const UserModal = ({ user, onClose }) => {
  if (!user) return null

  const roles = user.roles

  const roleInfo = roleStyles[getRole(roles)]
  const joined = monthFormattedDate(user.created_at)
    

  return (
    <Modal title='User details' subtitle='Account information' onClose={onClose}>
      <div className='mt-5 flex items-center gap-3'>
        <div className='size-12 shrink-0'>
          <Avatar name={user.name} />
        </div>
        <div className='min-w-0'>
          <p className='truncate text-[15px] font-semibold text-slate-900'>
            {user.name}
          </p>
          <p className='truncate text-[13px] text-gray-500'>{user.email}</p>
        </div>
      </div>

      <div className='mt-4 flex flex-wrap gap-2'>
        <Badge badgeType={roleInfo.badge}>{roleInfo.label}</Badge>
        <Badge badgeType={user.is_active ? 'published' : 'rejected'}>
          {user.is_active ? 'Active' : 'Inactive'}
        </Badge>
        <Badge badgeType={user.email_verified ? 'published' : 'pending'}>
          {user.email_verified ? 'Verified' : 'Unverified'}
        </Badge>
      </div>

      <div className='mt-5 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4'>
        <Detail label='Username'>{user.username}</Detail>
        <Detail label='Phone'>{user.phone_number}</Detail>
        <Detail label='Roles'>{roles.join(', ')}</Detail>
        <Detail label='Staff'>{user.is_staff ? 'Yes' : 'No'}</Detail>
        <Detail label='Joined'>{joined}</Detail>
        <Detail label='Trainer profile'>
          {user.trainer_profile_id ? 'Yes' : 'None'}
        </Detail>
      </div>

      <div className='mt-4'>
        <p className='text-[11px] font-semibold tracking-wider text-gray-400 uppercase'>
          User ID
        </p>
        <p className='mt-1 font-mono text-[11px] break-all text-gray-500'>
          {user.id}
        </p>
      </div>

      <div className='mt-5 flex justify-end'>
        <Button btnType='secondary' onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  )
}

export default UserModal
