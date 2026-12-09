import React from 'react'
import { Outlet } from 'react-router-dom'
import Logo from '../components/ui/Logo'

const AuthLayout = () => {
  return (
    <div className='flex flex-col gap-3  justify-center items-center min-h-screen'>
      <Logo />
      <div className='flex w-[460px]  flex-col gap-4 rounded-2xl border border-[#E6E8F0] bg-white p-9 shadow-[0_4px_24px_rgba(20,20,43,0.06)]'>

        <Outlet />
      </div>
    </div>
  )
}

export default AuthLayout
