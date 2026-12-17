import React, { useContext } from 'react'
import { FiMenu } from 'react-icons/fi'
import Avatar from '../ui/Avatar.jsx'
import Logo from '../ui/Logo.jsx'
import { AuthContext } from '../../context/AuthContext.jsx'
import { getUserRole } from '../../routes/RoleRoute.jsx'

const roleLabel = {
  LEARNER: 'Learner',
  TRAINER: 'Trainer',
  ADMIN: 'Admin',
}

const ProfileBlock = ({ name, subtitle }) => {
  return (
    <div className='flex items-center gap-3'>
      <div className='size-10 shrink-0'>
        <Avatar name={name} />
      </div>
      <div className='hidden leading-tight sm:block'>
        <p className='text-sm font-semibold text-slate-900'>{name}</p>
        {subtitle && <p className='text-xs text-slate-500'>{subtitle}</p>}
      </div>
    </div>
  )
}

const DashboardTopBar = ({ logoTo = '/', onOpenSidebar }) => {
  const { user } = useContext(AuthContext)

  const name = user?.name ?? 'Guest'
  const subtitle = roleLabel[getUserRole(user)] ?? 'Member'

  return (
    <header className='sticky top-0 z-10 flex h-19 shrink-0 items-center justify-between gap-3 border-b-2 border-slate-200/70 bg-white px-4 sm:px-6 lg:px-8'>
      <div className='flex min-w-0 items-center gap-3'>
        <button
          type='button'
          onClick={onOpenSidebar}
          aria-label='Open sidebar'
          className='flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-300 text-slate-500 transition-colors duration-200 hover:bg-bg hover:text-slate-900 lg:hidden'
        >
          <FiMenu size={18} />
        </button>

        <div className='lg:hidden'>
          <Logo to={logoTo} />
        </div>
      </div>

      <div className='flex shrink-0 items-center gap-5'>
        <ProfileBlock name={name} subtitle={subtitle} />
      </div>
    </header>
  )
}

export default DashboardTopBar
