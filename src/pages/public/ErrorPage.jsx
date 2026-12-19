import React, { useContext } from 'react'
import Button from '../../components/ui/Button'
import { useLocation, useNavigate } from 'react-router-dom'
import { getUserRole, RoleDashboard } from '../../routes/RoleRoute.jsx'
import { AuthContext } from '../../context/AuthContext.jsx'

const selectError = {
  'not-found': {
    errorType: '404',
    errorMessage: 'Page not found.',
    errorDescription:
      "The page you are looking for doesn't exist. It may have been removed by the admin.",
    errorColor: 'blue',
  },
  unauthorized: {
    errorType: '403',
    errorMessage: "You don't have access.",
    errorDescription:
      "Your account role can't open this page. For example, a learner trying to open the admin area.",
    errorColor: 'red',
  },
}

const ErrorPage = () => {
  const { pathname } = useLocation()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const currentPath = pathname.split('/')[1]
  const error = selectError[currentPath] ?? selectError['not-found']
  const { errorType, errorMessage, errorDescription, errorColor } = error

  const handleBack = () => {
    if (errorType === '403' && user) {
      navigate(RoleDashboard[getUserRole(user)] ?? '/', { replace: true })
    } else {
      navigate('/', { replace: true })
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center'>
      <div className='mx-auto max-w-screen-xl px-4 py-8 lg:px-6 lg:py-16'>
        <div className='mx-auto flex max-w-screen-sm flex-col items-center gap-2 text-center'>
          <h1
            className='mb-4 text-7xl font-extrabold tracking-tight lg:text-9xl'
            style={{ color: errorColor }}
          >
            {errorType}
          </h1>
          <p className='mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl'>
            {errorMessage}
          </p>
          <p className='mb-4 text-lg font-light text-gray-500'>
            {errorDescription}
          </p>
          <Button btnType='primary' onClick={handleBack}>
            Back
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage
