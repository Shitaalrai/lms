import React from 'react'
import {
  FiBell,
  FiBookOpen,
  FiGrid,
  FiShoppingBag,
  FiUser,
} from 'react-icons/fi'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'

const navGroups = [
  {
    label: 'Learning',
    links: [
      { title: 'Dashboard', to: '/learner', icon: FiGrid, end: true },
      { title: 'My courses', to: '/learner/courses', icon: FiBookOpen },
    ],
  },
  {
    label: 'Account',
    links: [
      { title: 'Orders', to: '/learner/orders', icon: FiShoppingBag },
      {
        title: 'Notifications',
        to: '/learner/notifications',
        icon: FiBell,
        badge: 3,
      },
      { title: 'Profile', to: '/learner/profile', icon: FiUser },
    ],
  },
]

const LearnerLayout = () => {
  return <DashboardLayout navGroups={navGroups} />
}

export default LearnerLayout
