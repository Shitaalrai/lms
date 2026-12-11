import React from 'react'

const StatsCard = ({ label, value, icon: Icon, className = '' }) => {
  return (
    <div className={`card h-40 ${className}`}>
      <div className='flex justify-between items-center'>
        <span className='text-[15px] text-gray-500 font-semibold'>{label}</span>
        {Icon && (
          <div className='h-[34px] w-[34px] flex justify-center items-center rounded-lg bg-primary/10 text-primary'>
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className='mt-5'>
        <p className='text-3xl font-semibold'>{value}</p>
      </div>
    </div>
  )
}

export default StatsCard
