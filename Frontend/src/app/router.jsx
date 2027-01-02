
import { createBrowserRouter } from "react-router-dom";

import LandingPage from "../features/landing/pages/LandingPage";
import AuthPage from "../features/auth/pages/AuthPage";
import VerifyEmailPage from "../features/auth/pages/VerifyEmailPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";

import ProtectedRoute from "../components/common/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },

  {
    path: "/login",
    element: <AuthPage mode="login" />,
  },

  {
    path: "/register",
    element: <AuthPage mode="register" />,
  },

  // Authentication required, email verification not required.
  {
    element: <ProtectedRoute requireVerifiedEmail={false} />,
    children: [
      {
        path: "/verify-email",
        element: <VerifyEmailPage />,
      },
    ],
  },

  // Authentication and email verification required.
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
    ],
  },
]);

export default router;
