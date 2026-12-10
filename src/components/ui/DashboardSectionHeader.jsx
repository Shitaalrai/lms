import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa6'

const DashboardSectionHeader = ({ title, subtitle, to, linkLabel, action, size = 'lg', className = '' }) => {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div>
        {title && (
          <h2 className={`${size === 'sm' ? 'text-[16px]' : 'text-[22px]'} font-bold tracking-wide`}>
            {title}
          </h2>
        )}
        {subtitle && <p className="text-[14px] text-gray-500">{subtitle}</p>}
      </div>
      {action ? (
        action
      ) : (to && linkLabel) ? (
        <Link
          to={to}
          className='text-[14px] text-sm font-semibold inline-flex items-center gap-1.5 text-primary hover:text-primary-dark'
        >
          {linkLabel} <FaArrowRight size={14} />
        </Link>
      ) : null}
    </div>
  )
}

export default DashboardSectionHeader
