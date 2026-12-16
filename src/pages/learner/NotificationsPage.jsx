import React from 'react'
import Button from '../../components/ui/Button'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import Loader from '../../components/ui/Loader'
import { FiAward, FiBook, FiCreditCard, FiDollarSign, FiLock, FiPlay } from 'react-icons/fi'
import { formattedDate } from '../help/helper'
import { IoNotificationsOffSharp } from 'react-icons/io5'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../../api/api'
import toast from 'react-hot-toast'


const NOTIFICATION_CONFIG = {
  admin: {
    queryKey: ['admin-notification'],
    listUrl: '/api/admin/notifications/',
    readAllUrl: '/api/admin/notifications/read-all/',
  },
  trainer: {
    queryKey: ['trainer-notification'],
    listUrl: '/api/notification/',
    readAllUrl: '/api/notification/read-all/',
  },
  learner: {
    queryKey: ['learner-notification'],
    listUrl: '/api/notification/',
    readAllUrl: '/api/notification/read-all/',
  },
}

const typeStyle = {
  ORDER: { icon: FiCreditCard, color: 'bg-[#FEF1DB] text-[#B54708]' },
  ENROLLMENT: { icon: FiBook, color: 'bg-[#E3F8EE] text-[#067647]' },
  COURSE: { icon: FiPlay, color: 'bg-[#EEEBFF] text-[#4637B8]' },
  AUTH: { icon: FiLock, color: 'bg-[#E3F1FF] text-[#175CD3]' },
  TRAINER: { icon: FiAward, color: 'bg-[#EEEBFF] text-[#4637B8]' },
  PAYOUT: { icon: FiDollarSign, color: 'bg-[#E3F8EE] text-[#067647]' },
}

const NotificationsPage = ({ type = 'learner' }) => {
  const config = NOTIFICATION_CONFIG[type] ?? NOTIFICATION_CONFIG.learner
  const queryClient = useQueryClient()

  const { data, isPending } = useQuery({
    queryKey: config.queryKey,
    queryFn: () =>
      api
        .get(config.listUrl, { params: { page_size: 100 } })
        .then((r) => r.data),
  })

  const notifications = data?.results ?? []

  const readNotification = useMutation({
    mutationFn: () => api.patch(config.readAllUrl),
    onSuccess: () => {
      toast.success('All notifications marked as read.')
    
      queryClient.invalidateQueries({ queryKey: config.queryKey })
      queryClient.invalidateQueries({ queryKey: ["admin-badges"] })
    },
    onError: () => {
      toast.error('Something went wrong.')
    },
  })

  if (isPending) return <Loader fullPage={true} label='' />

  return (
    <div>
      <DashboardSectionHeader
        title='Notification'
        subtitle='Updates about your courses, orders and payments.'
        className='mb-4'
        action={
          <Button
            btnType='secondary'
            onClick={() => readNotification.mutate()}
            isLoading={readNotification.isPending}
          >
            Mark all as read
          </Button>
        }
      />
      <div className='mt-10 flex flex-col gap-4 '>
        {notifications.length === 0 ? (
          <div className='flex  items-center justify-center  h-[12rem]'>
            <div className='flex flex-col gap-1'>
              <div className='flex justify-center'>
                <IoNotificationsOffSharp size={30} className='text-gray-500' />
              </div>

              <p className='text-gray-500'>No new notifications for the moment.</p>
            </div>
          </div>
        ) : (
          <div className='  flex flex-col gap-4 justify-center '>
            {notifications.map((n) => {
              const { icon: Icon, color } = typeStyle[n.notification_type] ?? typeStyle.ORDER

              return (
                <div
                  key={n.id}
                  className={`card flex items-center  gap-4 px-5 py-4 ${
                    n.is_read ? 'bg-white' : 'bg-indigo-50!'
                  } `}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}
                  >
                    <Icon className={`w-5 h-5`} />
                  </div>

                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-semibold text-gray-900'>{n.title}</p>
                    <p className='text-sm text-gray-500 '>{n.msg}</p>
                  </div>

                  <span className='text-xs text-gray-500 whitespace-nowrap'>
                    {formattedDate(n.created_at)}
                  </span>

                  {!n.is_read && <span className='w-2 h-2 rounded-full bg-indigo-600' />}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationsPage
