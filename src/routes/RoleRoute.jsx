import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

export const RoleDashboard = {
  LEARNER: '/learner',
  TRAINER: '/trainer',
  ADMIN: '/admin',
}

const RoleRoute = ({ allowedRoles }) => {
  const { user, token } = useContext(AuthContext)

  if (!user || !token) {
    return <Navigate to="/auth" replace />
  }

  const roles = user.roles ?? []
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]

  if (!roles.some((role) => allowed.includes(role))) {
    return <Navigate to={RoleDashboard[roles[0]] ?? '/'} replace />
  }

  return <Outlet />
}

export default RoleRoute
