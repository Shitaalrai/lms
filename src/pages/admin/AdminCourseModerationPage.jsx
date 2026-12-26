import React, { useState } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Tag from '../../components/ui/Tag'
import { FiStar } from 'react-icons/fi'
import Loader from '../../components/ui/Loader'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminCoursesQuery } from '../../lib/mutationQueries/Admin'
import api from '../../api/api'
import toast from 'react-hot-toast'
import { prompt } from 'react-confirm-alert'
import { confirmModal } from '../../components/helpers/confirmModal'
import CourseViewModal from '../../components/modals/CourseViewModal'

const statusStyles = {
  published: { label: 'Published', badge: 'published' },
  in_review: { label: 'In review', badge: 'review' },
  draft: { label: 'Draft', badge: 'draft' },
  rejected: { label: 'Rejected', badge: 'rejected' },
  archived: { label: 'Archived', badge: 'draft' },
}



const filters = ['All', 'in_review', 'published', 'rejected', 'draft', 'archived']

const AdminCourseModerationPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const queryClient = useQueryClient();
  const { data, isPending } = useQuery(adminCoursesQuery())
  const adminCourses = data?.results ?? []

  const refreshCourses = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-courses"] })
    queryClient.invalidateQueries({ queryKey: ["admin-overview"] })
  }

  const toggleFeatured = useMutation({
    mutationFn: ({ id, is_featured }) => api.post(`/api/admin/courses/${id}/toggle-featured/`, { is_featured }),
    onSuccess: (data, variables) => {
      toast.success(
        variables.is_featured
          ? "Course marked as featured."
          : "Course removed from featured."
      );
      refreshCourses()

    },
    onError: () => toast.error("Something went wrong!")
  })

  const approveCourse = useMutation({
    mutationFn: (id) => api.post(`/api/admin/courses/${id}/approve/`),
    onSuccess: () => {
      toast.success("Course approved.")
      refreshCourses()
    },
    onError: (error) =>
      toast.error(error?.response?.data?.detail ?? "Could not approve course."),
  })

  const rejectCourse = useMutation({
    mutationFn: ({ id, reason }) =>
      api.post(`/api/admin/courses/${id}/reject/`, { reason }),
    onSuccess: () => {
      toast.success("Course rejected.")
      refreshCourses()
    },
    onError: (error) =>
      toast.error(error?.response?.data?.detail ?? "Could not reject course."),
  })
  
  if (isPending) {
    return <Loader label='' fullPage={true} />
  }
  const getFilteredCourses = adminCourses.filter((course) => {
    if (selectedFilter === 'All') return true
    return course.status === selectedFilter
  })

  
  const askToggleFeatured = (course) => {
    const unfeature = course.is_featured
    const ask = unfeature ? confirmModal.negative : confirmModal.positive

    ask(
      `${unfeature ? 'Unfeature' : 'Feature'} course?`,
      `${course.title} will ${unfeature ? 'be unfeatured' : 'be featured'}.`,
      () =>
        toggleFeatured.mutate({
          id: course.id,
          is_featured: !unfeature,
        }),
    )
  }

  const askApprove = (course) => {
    confirmModal.positive(
      'Approve course?',
      `${course.title} will be published.`,
      () => approveCourse.mutate(course.id),
    )
  }

  const askReject = async (course) => {
    const reason = await prompt({
      title: 'Reject course?',
      message: `${course.title} will be rejected. Tell the trainer what to fix.`,
      label: 'Rejection reason',
      inputProps: {
        maxLength: 1000,
        placeholder: 'e.g. Add a thumbnail and at least 5 lessons.',
      },
      submitLabel: 'Reject',
      cancelLabel: 'Cancel',
      validate: (value) =>
        value.trim() ? null : 'Rejection reason is required.',
    })
    if (!reason) return
    rejectCourse.mutate({ id: course.id, reason: reason.trim() })
  }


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
                          onClick={() => setSelectedCourse(course)}
                        >
                          View
                        </Button>
                        {canReview && (
                          <>
                            <Button
                              btnType='approve'
                              className='h-8 px-3 text-[12px]'
                              isLoading={
                                approveCourse.isPending &&
                                approveCourse.variables === course.id
                              }
                              disabled={
                                approveCourse.isPending ||
                                rejectCourse.isPending
                              }
                              onClick={() => askApprove(course)}
                            >
                              Approve
                            </Button>
                            <Button
                              btnType='reject'
                              className='h-8 px-3 text-[12px]'
                              isLoading={
                                rejectCourse.isPending &&
                                rejectCourse.variables?.id === course.id
                              }
                              disabled={
                                approveCourse.isPending ||
                                rejectCourse.isPending
                              }
                              onClick={() => askReject(course)}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {canFeature && (
                          <Button
                            btnType='secondary'
                            className='h-8 px-3 text-[12px]'
                            isLoading={toggleFeatured.isPending}
                            onClick={() => askToggleFeatured(course)}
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

      {selectedCourse && (
        <CourseViewModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </>
  )
}

export default AdminCourseModerationPage
