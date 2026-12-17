import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { getUserRole, RoleDashboard } from './RoleRoute.jsx'

// logged-in users should not reach the auth pages
const PublicOnlyRoute = () => {
  const { user, token } = useContext(AuthContext)

  if (user && token) {
    return <Navigate to={RoleDashboard[getUserRole(user)] ?? '/'} replace />
  }

  return <Outlet />
}

export default PublicOnlyRoute
