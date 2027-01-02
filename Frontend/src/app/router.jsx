import { createBrowserRouter } from 'react-router-dom';
import LandingPage from '../features/landing/pages/LandingPage';
import AuthPage from '../features/auth/pages/AuthPage';
import VerifyEmailPage from '../features/auth/pages/VerifyEmailPage';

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
  }, 

  {
    path: '/verify-email',
    element: <VerifyEmailPage />,
  }
])

export default router
