import React from 'react'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import HomePage from './pages/public/HomePage'
import PublicLayout from './layouts/PublicLayout'
import ForumListPage from './pages/public/ForumListPage'
import CourseDetailPage from './pages/public/CourseDetailPage'
import CourseCatalogPage from './pages/public/CourseCatalogPage'
import ForumQuestionPage from './pages/public/ForumQuestionPage'
import TrainerProfilePage from './pages/public/TrainerProfilePage'
// import BecomeTrainerPage from './pages/public/BecomeTrainerPage'
import AuthLayout from './layouts/AuthLayout'
import AuthPage from './pages/auth/AuthPage'
import VerifyEmailPage from './pages/auth/VerifyEmailPage'
import TrendingPage from './pages/public/TrendingPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import ResetPasswordConfirmPage from './pages/auth/ResetPasswordConfirmPage'
import PublicOnlyRoute from './routes/PublicOnlyRoute'
import RoleRoute from './routes/RoleRoute'
import Help from './pages/help/Help'
import ErrorPage from './pages/public/ErrorPage'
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
import TrainerCoursesPage from './pages/trainer/TrainerCoursesPage'
import CourseBuilderPage from './pages/trainer/manage_course/CourseBuilderPage'
import CourseEditPage from './pages/trainer/manage_course/CourseEditPage'
import CourseBasicPage from './pages/trainer/manage_course/CourseBasicPage'
import CourseCurriculumPage from './pages/trainer/manage_course/CourseCurriculumPage'
import CoursePricingPage from './pages/trainer/manage_course/CoursePricingPage'
import CourseClassesPage from './pages/trainer/manage_course/CourseClassesPage'
import CourseSettingsPage from './pages/trainer/manage_course/CourseSettingsPage'
import TrainerClassesPage from './pages/trainer/TrainerClassesPage'
import TrainerStudentsPage from './pages/trainer/TrainerStudentsPage'
import EarningsPage from './pages/trainer/EarningsPage'
import PayoutMethodsPage from './pages/trainer/PayoutMethodsPage'
import TrainerProfileEditPage from './pages/trainer/TrainerProfileEditPage'
import RequireAuth from './components/ui/auth/RequireAuth'
import AskQuestionModal from './pages/public/AskQuestionModal'
import AdminLayout from './layouts/AdminLayout'
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import AdminTrainersPage from './pages/admin/AdminTrainersPage'
import AdminCourseModerationPage from './pages/admin/AdminCourseModerationPage'
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import AdminFinancePage from './pages/admin/AdminFinancePage'
import AdminPaymentSettingsPage from './pages/admin/AdminPaymentSettingsPage'



const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index:true, element: <HomePage /> },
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
      // { path: 'become-a-trainer', element: <BecomeTrainerPage /> },
    ],
  },
  {
    path: 'learner',
    element: <RoleRoute allowedRoles="LEARNER" />,
    children: [
      {
        element: <LearnerLayout />,
        children: [
          { index:true, element: <DashboardPage /> },
          { path: 'courses', element: <MyCoursesPage /> },
          {
            path: 'courses/:courseId/lessons/:lessonId',
            element: <LessonPlayerPage />,
          },
          { path: 'checkout/:courseId', element: <CheckoutPage /> },
          { path: 'orders', element: <MyOrdersPage /> },
          { path: 'notifications', element: <NotificationsPage type='learner' /> },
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
          { index: true, element: <TrainerDashboardPage /> },
          { path: 'courses', element: <TrainerCoursesPage /> },
          { path: 'courses/new', element: <CourseBuilderPage /> },
          {
            path: 'courses/:courseSlug',
            element: <CourseEditPage />,
            children: [
              { index: true, element: <Navigate to='basic' replace /> },
              { path: 'basic', element: <CourseBasicPage /> },
              { path: 'curriculum', element: <CourseCurriculumPage /> },
              { path: 'pricing', element: <CoursePricingPage /> },
              { path: 'online-classes', element: <CourseClassesPage /> },
              { path: 'settings', element: <CourseSettingsPage /> },
            ],
          },
          { path: 'classes', element: <TrainerClassesPage /> },
          { path: 'students', element: <TrainerStudentsPage /> },
          { path: 'earnings', element: <EarningsPage /> },
          { path: 'payout-methods', element: <PayoutMethodsPage /> },
          { path: 'notifications', element: <NotificationsPage type='trainer' /> },
          { path: 'profile', element: <TrainerProfileEditPage /> },
        ],
      },
    ],
  },
   {
    path: 'admin',
    element: <RoleRoute allowedRoles="ADMIN" />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminOverviewPage /> },
          { path: 'users', element: <AdminUsersPage /> },
          { path: 'trainers', element: <AdminTrainersPage /> },
          { path: 'courses', element: <AdminCourseModerationPage /> },
          { path: 'categories', element: <AdminCategoriesPage /> },
          { path: 'orders', element: <AdminOrdersPage /> },
          { path: 'finance', element: <AdminFinancePage /> },
          { path: 'payment-settings', element: <AdminPaymentSettingsPage /> },
          { path: 'notifications', element: <NotificationsPage type='admin' /> },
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
  { path: '/unauthorized', element: <ErrorPage /> },
  { path: '/not-found', element: <ErrorPage /> },
  { path: '*', element: <Navigate to='/not-found' replace /> },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
