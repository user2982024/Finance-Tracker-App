import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
} from "lucide-react";

function AuthForm({ mode = "login" }) {
  // Determine whether the current mode is login or registration.
  const isLogin = mode === "login";

  // Control password visibility.
  const [showPassword, setShowPassword] = useState(false);

  // Control confirm password visibility.
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form submission will be implemented later with backend APIs.
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="w-full max-w-md">
      {/* Heading */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {isLogin ? "Welcome back!" : "Create your account"}
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {isLogin
            ? "Sign in to continue managing your finances."
            : "Start your journey toward better financial management."}
        </p>
      </div>

      {/* Authentication Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name — Registration Only */}
        {!isLogin && (
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Full Name
            </label>

            <div className="relative">
              <User
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="
                  h-12 w-full rounded-xl
                  border border-border bg-surface
                  pl-11 pr-4 text-sm text-foreground
                  placeholder:text-muted/70
                  outline-none transition-all duration-200
                  focus:border-primary focus:ring-4
                  focus:ring-primary/10
                "
              />
            </div>
          </div>
        )}

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="
                h-12 w-full rounded-xl
                border border-border bg-surface
                pl-11 pr-4 text-sm text-foreground
                placeholder:text-muted/70
                outline-none transition-all duration-200
                focus:border-primary focus:ring-4
                focus:ring-primary/10
              "
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-foreground"
            >
              Password
            </label>

            {isLogin && (
              <Link
                to="/forgot-password"
                className="
                  text-xs font-semibold text-primary
                  transition-colors duration-200
                  hover:text-primary-hover
                "
              >
                Forgot password?
              </Link>
            )}
          </div>

          <div className="relative">
            <Lock
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
              className="
                h-12 w-full rounded-xl
                border border-border bg-surface
                pl-11 pr-12 text-sm text-foreground
                placeholder:text-muted/70
                outline-none transition-all duration-200
                focus:border-primary focus:ring-4
                focus:ring-primary/10
              "
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="
                absolute right-3 top-1/2
                -translate-y-1/2 rounded-lg p-2
                text-muted transition-colors duration-200
                hover:bg-surface-secondary hover:text-foreground
                focus-visible:outline-2 focus-visible:outline-primary
              "
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm Password — Registration Only */}
        {!isLogin && (
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-foreground"
            >
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                className="
                  h-12 w-full rounded-xl
                  border border-border bg-surface
                  pl-11 pr-12 text-sm text-foreground
                  placeholder:text-muted/70
                  outline-none transition-all duration-200
                  focus:border-primary focus:ring-4
                  focus:ring-primary/10
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((current) => !current)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2 rounded-lg p-2
                  text-muted transition-colors duration-200
                  hover:bg-surface-secondary hover:text-foreground
                  focus-visible:outline-2 focus-visible:outline-primary
                "
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="
            flex h-12 w-full items-center
            justify-center gap-2 rounded-xl
            bg-button-primary px-5
            text-sm font-semibold text-white!
            shadow-lg shadow-emerald-900/10
            transition-all duration-200
            hover:-translate-y-0.5
            hover:bg-button-primary-hover
            hover:shadow-xl
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-primary
          "
        >
          {isLogin ? "Sign In" : "Create Account"}
          <ArrowRight size={18} />
        </button>
      </form>

      {/* Switch Authentication Mode */}
      <p className="mt-8 text-center text-sm text-muted">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <Link
          to={isLogin ? "/register" : "/login"}
          className="
            font-semibold text-primary
            transition-colors duration-200
            hover:text-primary-hover
          "
        >
          {isLogin ? "Sign Up" : "Sign In"}
        </Link>
      </p>
    </div>
  );
}

export default AuthForm;