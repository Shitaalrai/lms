import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Tag from '../../components/ui/Tag'
import { FiStar } from 'react-icons/fi'

const statusStyles = {
  published: { label: 'Published', badge: 'published' },
  in_review: { label: 'In review', badge: 'review' },
  draft: { label: 'Draft', badge: 'draft' },
  rejected: { label: 'Rejected', badge: 'rejected' },
  archived: { label: 'Archived', badge: 'draft' },
}

const adminCourses = [
  {
    id: "c-0001-uuid",
    title: "React for Beginners",
    slug: "react-for-beginners",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    trainer_name: "Sita Sharma",
    category_name: "React",
    category_full_path: "Web Development > Frontend > React",
    price_detail: {
      price: "2500.00",
      discount_price: "1999.00",
    },
    status: "in_review",
    is_featured: false,
    created_at: "2026-12-05T08:00:00Z",
    updated_at: "2026-12-10T12:30:00Z",
    average_rating: "0.00",
    total_reviews: 0,
    total_students: 0,
    total_lessons: 24,
    total_duration_seconds: 28800,
  },
  {
    id: "c-0002-uuid",
    title: "Node.js Masterclass",
    slug: "nodejs-masterclass",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    trainer_name: "Ram Thapa",
    category_name: "Node.js",
    category_full_path: "Web Development > Backend > Node.js",
    price_detail: {
      price: "3000.00",
      discount_price: null,
    },
    status: "published",
    is_featured: true,
    created_at: "2026-09-10T08:00:00Z",
    updated_at: "2026-12-01T09:00:00Z",
    average_rating: "4.70",
    total_reviews: 86,
    total_students: 412,
    total_lessons: 52,
    total_duration_seconds: 64800,
  },
  {
    id: "c-0003-uuid",
    title: "Python Basics",
    slug: "python-basics",
    thumbnail:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    trainer_name: "Anita Gurung",
    category_name: "Python",
    category_full_path: "Programming > Python",
    price_detail: {
      price: "0.00",
      discount_price: null,
    },
    status: "draft",
    is_featured: false,
    created_at: "2026-11-20T08:00:00Z",
    updated_at: "2026-11-22T08:00:00Z",
    average_rating: "0.00",
    total_reviews: 0,
    total_students: 0,
    total_lessons: 6,
    total_duration_seconds: 5400,
  },
  {
    id: "c-0004-uuid",
    title: "Flutter Crash Course",
    slug: "flutter-crash-course",
    thumbnail:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    trainer_name: "Bikash Rai",
    category_name: "Flutter",
    category_full_path: "Mobile > Flutter",
    price_detail: {
      price: "1800.00",
      discount_price: null,
    },
    status: "rejected",
    is_featured: false,
    created_at: "2026-10-01T08:00:00Z",
    updated_at: "2026-10-04T08:00:00Z",
    average_rating: "0.00",
    total_reviews: 0,
    total_students: 0,
    total_lessons: 10,
    total_duration_seconds: 9000,
  },
  {
    id: "c-0005-uuid",
    title: "Old jQuery Guide",
    slug: "old-jquery-guide",
    thumbnail:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    trainer_name: "Mina Lama",
    category_name: "JavaScript",
    category_full_path: "Web Development > JavaScript",
    price_detail: {
      price: "900.00",
      discount_price: null,
    },
    status: "archived",
    is_featured: false,
    created_at: "2026-02-01T08:00:00Z",
    updated_at: "2026-08-01T08:00:00Z",
    average_rating: "3.90",
    total_reviews: 12,
    total_students: 60,
    total_lessons: 18,
    total_duration_seconds: 14400,
  },
];

const filters = ['All', 'in_review', 'published', 'rejected', 'draft', 'archived']

const AdminCourseModerationPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const getFilteredCourses = adminCourses.filter((course) => {
    if (selectedFilter === 'All') return true
    return course.status === selectedFilter
  })

  return (
    <>
      <DashboardSectionHeader
        title="Course Moderation"
        subtitle="Approve, reject and feature courses."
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
          <table className='w-full min-w-[920px] text-left'>
            <thead className='border-b border-slate-200 bg-white'>
              <tr className='text-[11px] tracking-wider text-gray-400 uppercase'>
                <th className='px-5 py-4 font-semibold'>Course</th>
                <th className='px-5 py-4 font-semibold'>Category</th>
                <th className='px-5 py-4 font-semibold'>Status</th>
                <th className='px-5 py-4 font-semibold'>Featured</th>
                <th className='px-5 py-4' />
              </tr>
            </thead>

            <tbody className='bg-white'>
              {getFilteredCourses.map((course) => {
                const status = statusStyles[course.status] ?? {
                  label: course.status,
                  badge: 'draft',
                }
                const canReview = course.status === 'in_review'
                const canFeature = course.status === 'published'
                return (
                  <tr
                    key={course.id}
                    className='border-b border-slate-100 last:border-0 hover:bg-slate-50/60'
                  >
                    <td className='px-5 py-4'>
                      <div className='flex items-center gap-3'>
                        <div className='h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-primary-tint'>
                          {course.thumbnail ? (
                            <img
                              src={course.thumbnail}
                              alt=''
                              className='h-full w-full object-cover'
                            />
                          ) : (
                            <span className='flex h-full w-full items-center justify-center text-[13px] font-bold text-primary'>
                              {course.title.charAt(0)}
                            </span>
                          )}
                        </div>
                        <div className='leading-tight'>
                          <p className='max-w-[240px] text-[14px] font-semibold text-slate-900'>
                            {course.title}
                          </p>
                          <p className='text-[12px] text-gray-400'>
                            {course.trainer_name}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className='px-5 py-4 text-[13px] whitespace-nowrap text-gray-600'>
                      {course.category_name}
                    </td>

                    <td className='px-5 py-4'>
                      <Badge badgeType={status.badge}>{status.label}</Badge>
                    </td>

                    <td className='px-5 py-4'>
                      {course.is_featured ? (
                        <Badge badgeType='featured'>
                          <FiStar size={12} />
                          Featured
                        </Badge>
                      ) : (
                        <span className='text-[13px] text-gray-400'>—</span>
                      )}
                    </td>

                    <td className='px-5 py-4'>
                      <div className='flex items-center justify-end gap-2'>
                        <Button
                          btnType='secondary'
                          className='h-8 px-3 text-[12px]'
                        >
                          View
                        </Button>
                        {canReview && (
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
                        {canFeature && (
                          <Button
                            btnType='secondary'
                            className='h-8 px-3 text-[12px]'
                          >
                            {course.is_featured ? 'Unfeature' : 'Feature'}
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {getFilteredCourses.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className='px-5 py-10 text-center text-[13px] text-gray-500'
                  >
                    No courses match these filters.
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

export default AdminCourseModerationPage
