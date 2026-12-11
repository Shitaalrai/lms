import React, { useContext } from 'react'
import DashboardSectionHeader from '../../components/ui/DashboardSectionHeader'
import { AuthContext } from '../../context/AuthContext'
import StatsCard from '../../components/ui/StatsCard'
import { FaBookOpen, FaClipboardList, FaGraduationCap, FaPercent, FaStar, FaUsers, FaWallet } from 'react-icons/fa6'
import { FaChalkboardTeacher } from 'react-icons/fa'

const AdminOverviewPage = () => {
  const { user } = useContext(AuthContext)
  const cards = [
    { label: "Total revenue", value: "Rs. 4.82M", icon: FaWallet },
    { label: "Total users", value: "25,412", icon: FaUsers },
    { label: "Published courses", value: "326", icon: FaBookOpen },
    { label: "Enrollments", value: "18,350", icon: FaGraduationCap },
    { label: "Trainers", value: "142", icon: FaChalkboardTeacher },
    { label: "Orders under review", value: "7", icon: FaClipboardList },
    { label: "Avg. course rating", value: "4.7", icon: FaStar },
    { label: "Platform commission", value: "Rs. 723k", icon: FaPercent },
  ];
  const monthly_trend = [
      {
        "month": "2026-07",
        "label": "Jul",
        "total_revenue": 320000,
        "platform_commission": 48000
      },
      {
        "month": "2026-08",
        "label": "Aug",
        "total_revenue": 410000,
        "platform_commission": 61500
      },
      {
        "month": "2026-09",
        "label": "Sep",
        "total_revenue": 380000,
        "platform_commission": 57000
      },
      {
        "month": "2026-10",
        "label": "Oct",
        "total_revenue": 520000,
        "platform_commission": 78000
      },
      {
        "month": "2026-11",
        "label": "Nov",
        "total_revenue": 610000,
        "platform_commission": 91500
      },
      {
        "month": "2026-12",
        "label": "Dec",
        "total_revenue": 720000,
        "platform_commission": 108000
      }
    ]
  
  return (
    <>
      <DashboardSectionHeader
        title="Platform Overview"
        subtitle={`Welcome back, ${user?.name ?? 'admin'}. Here is how Lunar LMS is doing.`}
      />
      <div className='grid grid-cols-4 gap-6 py-6'>
        {
          cards.map(({ label, value, icon }) => (
            <StatsCard key={label} label={label} value={value} icon={icon} />
          ))
        }
      </div>
      
    </>
  )
}

export default AdminOverviewPage
