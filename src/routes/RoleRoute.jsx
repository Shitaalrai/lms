import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

export const RoleDashboard = {
  LEARNER: '/learner',
  TRAINER: '/trainer',
  ADMIN: '/admin',
}

// Learners have no role in the API (`roles: []`), so anything that is not

export const getUserRole = (user) => {
  const roles = user?.roles?.map(role => role.trim().toUpperCase()) ?? []

  if (roles.includes('ADMIN')) return 'ADMIN'
  if (roles.includes('TRAINER')) return 'TRAINER'
  return 'LEARNER'
}

const RoleRoute = ({ allowedRoles }) => {
  const { user, token } = useContext(AuthContext)

  if (!user || !token) {
    return <Navigate to="/auth" replace />
  }

  const role = getUserRole(user)
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]

  if (!allowed.includes(role)) {
    return <Navigate to={RoleDashboard[role] ?? '/'} replace />
  }

  return <Outlet />
}

export default RoleRoute
