
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../app/providers/AuthProvider";

function ProtectedRoute({ requireVerifiedEmail = true }) {
  const { user, isLoading, isAuthenticated, authError } = useAuth();
  const location = useLocation();

  // Wait until the authentication session has been checked.
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <p className="text-sm text-muted">
            Checking your session...
          </p>
        </div>
      </div>
    );
  }

  // Don't treat an initialization failure as an unauthenticated session.
  if (authError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <div className="max-w-md text-center">
          <h1 className="text-xl font-bold text-foreground">
            Unable to verify your session
          </h1>

          <p className="mt-3 text-sm text-muted">
            We couldn't connect to the authentication service.
            Please check your connection and try again.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="
              mt-6 rounded-xl bg-button-primary px-5 py-3
              text-sm font-semibold text-white
              transition-colors hover:bg-button-primary-hover
            "
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Authentication is required.
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Email verification is required for protected application features.
  if (requireVerifiedEmail && !user?.isEmailVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
