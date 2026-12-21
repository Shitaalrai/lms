import React, { useContext, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { FiLogOut } from 'react-icons/fi'
import DashboardTopBar from './DashboardTopBar.jsx'
import Logo from '../ui/Logo.jsx'
import { AuthContext } from '../../context/AuthContext.jsx'
import { useQueryClient } from '@tanstack/react-query'

const DashboardLayout = ({ logoTo = '/', navGroups = [] }) => {
  const { logout } = useContext(AuthContext)
  const [sidebarOpen, setSidebarOpen] = useState(false)
 const queryClient = useQueryClient()
  const handleLogout = () => {

    setSidebarOpen(false)
    queryClient.removeQueries({ queryKey: ['profile-avatar'] })

    logout()
  }

  return (
    <div className='flex h-screen overflow-hidden bg-bg'>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className='fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden'
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-40 flex h-full w-72 max-w-[80vw] shrink-0 flex-col border-r-2 border-slate-200/70 bg-white shadow-xl transition-transform duration-300 lg:static lg:z-auto lg:w-64 lg:max-w-none lg:translate-x-0 lg:shadow-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className='flex h-19 shrink-0 items-center border-b-2 border-slate-200/70 px-6'>
          <Logo to={logoTo} />
        </div>

        <nav className='flex flex-1 flex-col gap-7 overflow-y-auto px-4 py-6'>
          {navGroups.map(({ label, links = [] }) => (
            <div key={label} className='flex flex-col gap-1'>
              <p className='px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase'>
                {label}
              </p>
              {links.map(({ title, to, icon: Icon, end, badge }) => (
                <NavLink
                  key={title}
                  to={to}
                  end={end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary-tint text-primary'
                        : 'text-slate-600 hover:bg-bg hover:text-slate-900'
                    }`
                  }
                >
                  <Icon size={18} className='shrink-0' />
                  <span className='flex-1'>{title}</span>
                  {badge > 0 && (
                    <span className='flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white'>
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className='shrink-0 border-t-2 border-slate-200/70 px-4 py-5'>
          <button
            type='button'
            onClick={handleLogout}
            className='flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition-colors duration-200 hover:bg-bg hover:text-slate-900'
          >
            <FiLogOut size={18} className='shrink-0' />
            Log out
          </button>
        </div>
      </div>

      <div className='flex min-w-0 flex-1 flex-col overflow-y-auto [scrollbar-gutter:stable]'>
        <DashboardTopBar
          logoTo={logoTo}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className='flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
