import React from 'react'
import {
  FiBell,
  FiDollarSign,
  FiGrid,
  FiUser,
  FiVideo,
} from 'react-icons/fi'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'

const navGroups = [
  {
    label: 'Teaching',
    links: [
      { title: 'Dashboard', to: '/trainer', icon: FiGrid, end: true },
      {
        title: 'Online classes',
        to: '/trainer/online-classes',
        icon: FiVideo,
      },
    ],
  },
  {
    label: 'Business',
    links: [
      { title: 'Earnings', to: '/trainer/earnings', icon: FiDollarSign },
    ],
  },
  {
    label: 'Account',
    links: [
      {
        title: 'Notifications',
        to: '/trainer/notifications',
        icon: FiBell,
        badge: 3,
      },
      { title: 'Profile', to: '/trainer/profile', icon: FiUser },
    ],
  },
]

const TrainerLayout = () => {
  return <DashboardLayout navGroups={navGroups} />
}

export default TrainerLayout
