import React from 'react'
import {
  FiBarChart2,
  FiBell,
  FiBookOpen,
  FiGrid,
  FiPieChart,
  FiSearch,
  FiSettings,
  FiShoppingBag,
  FiTag,
  FiUserCheck,
  FiUsers,
  FiYoutube,
} from 'react-icons/fi'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'

const navGroups = [
  {
    label: 'Overview',
    links: [
      { title: 'Overview', to: '/admin', icon: FiGrid, end: true },
      {
        title: 'Platform Analytics',
        to: '/admin/platform',
        icon: FiBarChart2,
      },
    ],
  },
  {
    label: 'People',
    links: [
      { title: 'Users', to: '/admin/users', icon: FiUsers },
      {
        title: 'Trainers',
        to: '/admin/trainers',
        icon: FiUserCheck,
        badge: 3,
      },
    ],
  },
  {
    label: 'Catalog',
    links: [
      { title: 'Courses', to: '/admin/courses', icon: FiBookOpen },
      { title: 'Categories', to: '/admin/categories', icon: FiTag },
      { title: 'Youtube Channels', to: '/admin/channels', icon: FiYoutube },
    ],
  },
  {
    label: 'Sales',
    links: [
      { title: 'Orders', to: '/admin/orders', icon: FiShoppingBag, badge: 3 },
      { title: 'Finance', to: '/admin/finance', icon: FiPieChart },
      {
        title: 'Payment Settings',
        to: '/admin/payment-settings',
        icon: FiSettings,
      },
    ],
  },
  {
    label: 'Insights',
    links: [
      {
        title: 'Search Analytics',
        to: '/admin/search-analytics',
        icon: FiSearch,
      },
      {
        title: 'Notifications',
        to: '/admin/notifications',
        icon: FiBell,
        badge: 4,
      },
    ],
  },
]

const AdminLayout = () => {
  return <DashboardLayout navGroups={navGroups} />
}

export default AdminLayout
