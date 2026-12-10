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
import AuthPage from './pages/auth/AuthPage'
import VerifyEmailPage from './pages/auth/VerifyEmailPage'
import TrendingPage from './pages/public/TrendingPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import ResetPasswordConfirmPage from './pages/auth/ResetPasswordConfirmPage'
import PublicOnlyRoute from './routes/PublicOnlyRoute'
import RoleRoute from './routes/RoleRoute'
import Help from './pages/help/Help'
import LearnerLayout from './layouts/LearnerLayout'
import DashboardPage from './pages/learner/DashboardPage'
import MyCoursesPage from './pages/learner/MyCoursesPage'
import LessonPlayerPage from './pages/learner/LessonPlayerPage'
import CheckoutPage from './pages/learner/CheckoutPage'
import MyOrdersPage from './pages/learner/MyOrdersPage'
import NotificationsPage from './pages/learner/NotificationsPage'
import ProfilePage from './pages/learner/ProfilePage'
import TrainerLayout from './layouts/TrainerLayout'
import TrainerDashboardPage from './pages/trainer/TrainerDashboardPage'
import OnlineClassesPage from './pages/trainer/OnlineClassesPage'
import EarningsPage from './pages/trainer/EarningsPage'
import RequireAuth from './components/ui/auth/RequireAuth'
import AskQuestionModal from './pages/public/AskQuestionModal'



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
      {
        path: 'forum', element: <ForumListPage />, children: [
          { path: 'ask', element: <RequireAuth><AskQuestionModal /></RequireAuth> },
        ]
      },
      { path: 'forum/:questionId', element: <ForumQuestionPage /> },
      { path: 'trainers/:trainerId', element: <TrainerProfilePage /> },
      { path: 'become-a-trainer', element: <BecomeTrainerPage /> },
    ],
  },
  {
    path: 'learner',
    element: <RoleRoute allowedRoles="LEARNER" />,
    children: [
      {
        element: <LearnerLayout />,
        children: [
          { path: '', element: <DashboardPage /> },
          { path: 'courses', element: <MyCoursesPage /> },
          {
            path: 'courses/:courseId/lessons/:lessonId',
            element: <LessonPlayerPage />,
          },
          { path: 'checkout/:courseId', element: <CheckoutPage /> },
          { path: 'orders', element: <MyOrdersPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
    ],
  },
  {
    path: 'trainer',
    element: <RoleRoute allowedRoles="TRAINER" />,
    children: [
      {
        element: <TrainerLayout />,
        children: [
          { path: '', element: <TrainerDashboardPage /> },
          { path: 'online-classes', element: <OnlineClassesPage /> },
          { path: 'earnings', element: <EarningsPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'auth', element: <AuthPage /> },
          { path: 'verify-email', element: <VerifyEmailPage /> },
          { path: 'reset-password', element: <ResetPasswordPage /> },
          { path: 'reset-password/confirm', element: <ResetPasswordConfirmPage /> },
        ],
      },
    ],
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
