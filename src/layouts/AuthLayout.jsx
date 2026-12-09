import React from 'react'
import { Outlet } from 'react-router-dom'
import Logo from '../components/ui/Logo'

const AuthLayout = () => {
  return (
    <div className='flex flex-col gap-3  justify-center items-center min-h-screen'>
      <Logo/>
      <Outlet />
    </div>
  )
}

export default AuthLayout
