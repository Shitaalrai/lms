import React from 'react'
import {
  FiBell,
  FiBookOpen,
  FiCreditCard,
  FiDollarSign,
  FiGrid,
  FiUser,
  FiUsers,
  FiVideo,
} from 'react-icons/fi'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'

const navGroups = [
  {
    label: 'Teaching',
    links: [
      { title: 'Dashboard', to: '/trainer', icon: FiGrid, end: true },
      { title: 'Courses', to: '/trainer/courses', icon: FiBookOpen },
      { title: 'Classes', to: '/trainer/classes', icon: FiVideo },
      { title: 'Students', to: '/trainer/students', icon: FiUsers },
    ],
  },
  {
    label: 'Business',
    links: [
      { title: 'Earnings', to: '/trainer/earnings', icon: FiDollarSign },
      {
        title: 'Payout methods',
        to: '/trainer/payout-methods',
        icon: FiCreditCard,
      },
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
