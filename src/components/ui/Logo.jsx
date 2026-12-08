import React from 'react'
import { Link } from 'react-router-dom'
import { FaBook } from 'react-icons/fa6'

const Logo = ({ to = '/' }) => {
  return (
    <Link to={to} className='flex shrink-0 items-center gap-2'>
      <span className='flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-white'>
        <FaBook size={15} />
      </span>
      <span className='text-[17px] font-bold'>Lunar LMS</span>
    </Link>
  )
}

export default Logo
