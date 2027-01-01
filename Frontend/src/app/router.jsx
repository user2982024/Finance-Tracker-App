import { createBrowserRouter } from 'react-router-dom'
import LandingPage from '../features/landing/pages/LandingPage'
import AuthPage from '../features/auth/pages/AuthPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },

  {
    path: '/login',
    element: <AuthPage mode="login" />
  },

  {
    path: '/register',
    element: <AuthPage mode="register" />
  }
])

export default router
