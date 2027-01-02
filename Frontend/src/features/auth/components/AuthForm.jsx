import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../../../app/providers/AuthProvider";

function AuthForm({ mode = "login" }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();

  const { login, register } = useAuth();

  // Form data.
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // UI states.
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Update form fields.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    // Clear previous error when the user edits the form.
    if (error) {
      setError("");
    }
  };

  // Submit authentication form.
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Validate password confirmation during registration.
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);

      if (isLogin) {
        await login({
          email: formData.email,
          password: formData.password,
        });
      } else {
        await register({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        });
      }

      // Temporary destination until the dashboard is implemented.
      navigate("/", { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again.";

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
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
        {/* Full Name */}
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
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                disabled={isSubmitting}
                className="
                  h-12 w-full rounded-xl
                  border border-border bg-surface
                  pl-11 pr-4 text-sm text-foreground
                  placeholder:text-muted/70
                  outline-none transition-all duration-200
                  focus:border-primary focus:ring-4
                  focus:ring-primary/10
                  disabled:cursor-not-allowed disabled:opacity-60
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
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
              disabled={isSubmitting}
              className="
                h-12 w-full rounded-xl
                border border-border bg-surface
                pl-11 pr-4 text-sm text-foreground
                placeholder:text-muted/70
                outline-none transition-all duration-200
                focus:border-primary focus:ring-4
                focus:ring-primary/10
                disabled:cursor-not-allowed disabled:opacity-60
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
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
              disabled={isSubmitting}
              className="
                h-12 w-full rounded-xl
                border border-border bg-surface
                pl-11 pr-12 text-sm text-foreground
                placeholder:text-muted/70
                outline-none transition-all duration-200
                focus:border-primary focus:ring-4
                focus:ring-primary/10
                disabled:cursor-not-allowed disabled:opacity-60
              "
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={isSubmitting}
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

        {/* Confirm Password */}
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
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                disabled={isSubmitting}
                className="
                  h-12 w-full rounded-xl
                  border border-border bg-surface
                  pl-11 pr-12 text-sm text-foreground
                  placeholder:text-muted/70
                  outline-none transition-all duration-200
                  focus:border-primary focus:ring-4
                  focus:ring-primary/10
                  disabled:cursor-not-allowed disabled:opacity-60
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
                disabled={isSubmitting}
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

        {/* API / Validation Error */}
        {error && (
          <div
            role="alert"
            className="
              rounded-xl border border-red-500/20
              bg-red-500/10 px-4 py-3
              text-sm text-red-600 dark:text-red-400
            "
          >
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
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
            disabled:cursor-not-allowed
            disabled:opacity-60
            disabled:hover:translate-y-0
          "
        >
          {isSubmitting
            ? isLogin
              ? "Signing In..."
              : "Creating Account..."
            : isLogin
              ? "Sign In"
              : "Create Account"}

          {!isSubmitting && <ArrowRight size={18} />}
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
