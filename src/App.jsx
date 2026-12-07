import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/public/HomePage'
import PublicLayout from './layouts/PublicLayout'
import ForumListPage from './pages/public/ForumListPage'
import CourseDetailPage from './pages/public/CourseDetailPage'
import CourseCatalogPage from './pages/public/CourseCatalogPage'
import ForumQuestionPage from './pages/public/ForumQuestionPage'
import TrainerProfilePage from './pages/public/TrainerProfilePage'
import BecomeTrainerPage from './pages/public/BecomeTrainerPage'
import AuthLayout from './layouts/AuthLayout'
import LoginPage from './pages/auth/LoginPage'
import SignUpPage from './pages/auth/SignUpPage'
import VerifyEmailPage from './pages/auth/VerifyEmailPage'
import TrendingPage from './pages/public/TrendingPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import PublicOnlyRoute from './routes/PublicOnlyRoute'
import Help from './pages/help/Help'



const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '', element: <HomePage /> },
      { path: '/help', element: <Help /> },

      { path: 'courses', element: <CourseCatalogPage /> },
      { path: 'courses/:courseId', element: <CourseDetailPage /> },
      { path: 'trending', element: <TrendingPage /> },
      { path: 'forum', element: <ForumListPage /> },
      { path: 'forum/:questionId', element: <ForumQuestionPage /> },
      { path: 'trainers/:trainerId', element: <TrainerProfilePage /> },
      { path: 'become-a-trainer', element: <BecomeTrainerPage /> },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <LoginPage /> },
          { path: 'signup', element: <SignUpPage /> },
          { path: 'verify-email', element: <VerifyEmailPage /> },
          { path: 'reset-password', element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
