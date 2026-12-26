import React from 'react'
import Modal from '../ui/Modal'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { Detail } from './UserModal'
import { monthFormattedDate } from '../../pages/help/helper'

const statusStyles = {
  published: { label: 'Published', badge: 'published' },
  in_review: { label: 'In review', badge: 'review' },
  draft: { label: 'Draft', badge: 'draft' },
  rejected: { label: 'Rejected', badge: 'rejected' },
  archived: { label: 'Archived', badge: 'draft' },
}

const CourseViewModal = ({ course, onClose }) => {
  if (!course) return null

  const status = statusStyles[course.status] ?? {
    label: course.status,
    badge: 'draft',
  }
  const price = course.price_detail?.amount
    ? `Rs. ${course.price_detail.amount}`
    : '_'
  const created = course.created_at ? monthFormattedDate(course.created_at) : '_'

  return (
    <Modal
      title='Course details'
      subtitle='Course information'
      onClose={onClose}
    >
      <div className='mt-5 flex items-center gap-3'>
        <div className='h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-tint'>
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt=''
              className='h-full w-full object-cover'
            />
          ) : (
            <span className='flex h-full w-full items-center justify-center text-[15px] font-bold text-primary'>
              {course.title?.charAt(0)}
            </span>
          )}
        </div>
        <div className='min-w-0'>
          <p className='truncate text-[15px] font-semibold text-slate-900'>
            {course.title}
          </p>
          <p className='truncate text-[13px] text-gray-500'>
            by {course.trainer_name}
          </p>
        </div>
      </div>

      <div className='mt-4 flex flex-wrap gap-2'>
        <Badge badgeType={status.badge}>{status.label}</Badge>
        {course.is_featured && <Badge badgeType='featured'>Featured</Badge>}
        <Badge badgeType='draft'>
          {String(course.total_lessons ?? 0)} lessons
        </Badge>
      </div>

      <div className='mt-5 grid grid-cols-2 gap-x-4 gap-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4'>
        <Detail label='Trainer'>{course.trainer_name}</Detail>
        <Detail label='Category'>{course.category_name}</Detail>
        <Detail label='Full category'>{course.category_full_path}</Detail>
        <Detail label='Price'>{price}</Detail>
        <Detail label='Students'>
          {String(course.total_students ?? 0)}
        </Detail>
        <Detail label='Rating'>
          {course.total_reviews
            ? `${course.average_rating} (${course.total_reviews} reviews)`
            : course.average_rating}
        </Detail>
        <Detail label='Created'>{created}</Detail>
        <Detail label='Slug'>{course.slug}</Detail>
      </div>

      <div className='mt-4'>
        <p className='text-[11px] font-semibold tracking-wider text-gray-400 uppercase'>
          Course ID
        </p>
        <p className='mt-1 font-mono text-[11px] break-all text-gray-500'>
          {course.id}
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

export default CourseViewModal
