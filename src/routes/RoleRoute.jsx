import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

export const RoleDashboard = {
  USER: '/learner',
  TRAINER: '/trainer',
  ADMIN: '/admin',
}

const RoleRoute = ({ allowedRoles }) => {
  const { user, token } = useContext(AuthContext)

  if (!user || !token) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== allowedRoles) {
    return <Navigate to={RoleDashboard[user.role] ?? '/'} replace />
  }

  return <Outlet />
}

export default RoleRoute
