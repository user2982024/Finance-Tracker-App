import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  LoaderCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { useAuth } from "../../../app/providers/AuthProvider";

function AuthForm({ mode = "login" }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();

  const { login, register, isLoading, authError } = useAuth();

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

  // Password validation.
  const passwordLength = formData.password.length;
  const isPasswordLengthValid = passwordLength >= 12 && passwordLength <= 128;

  const hasConfirmPassword = formData.confirmPassword.length > 0;

  const passwordsMatch = formData.password === formData.confirmPassword;

  // Update form fields.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  // Display validation errors.
  const showValidationError = (message) => {
    setError(message);
    toast.error(message);
  };

  // Extract a useful error message from backend responses.
  const getErrorMessage = (err) => {
    const status = err.response?.status;

    if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
      return "The request timed out. The server may still have processed it. Please check your email or try logging in before registering again.";
    }

    if (!err.response && err.request) {
      return "Unable to reach the server. Please check your connection and try again.";
    }

    if (status === 429) {
      return "Too many attempts. Please wait a little before trying again.";
    }

    if (status >= 500) {
      return "Something went wrong on the server. Please try again later.";
    }

    return (
      err.response?.data?.message ||
      err.message ||
      "Something went wrong. Please try again."
    );
  };

  // Submit authentication form.
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission while authentication and CSRF initialization
    // are still running or have failed.
    if (isSubmitting || isLoading || authError) return;

    setError("");

    // Registration validation.
    if (!isLogin) {
      if (formData.fullName.trim().length < 2) {
        showValidationError("Full name must contain at least 2 characters.");
        return;
      }

      if (formData.fullName.trim().length > 80) {
        showValidationError("Full name cannot exceed 80 characters.");
        return;
      }

      if (formData.password.length < 12) {
        showValidationError("Password must contain at least 12 characters.");
        return;
      }

      if (formData.password.length > 128) {
        showValidationError("Password cannot exceed 128 characters.");
        return;
      }

      if (!passwordsMatch) {
        showValidationError("Passwords do not match.");
        return;
      }
    }

    try {
      setIsSubmitting(true);

      if (isLogin) {
        const response = await login({
          email: formData.email.trim(),
          password: formData.password,
        });

        toast.success("Welcome back! Login successful.");

        const authenticatedUser = response?.data?.user;

        navigate(
          authenticatedUser?.isEmailVerified ? "/dashboard" : "/verify-email",
          { replace: true },
        );
      } else {
        const response = await register({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });

        const emailVerificationSent =
          response?.data?.emailVerificationSent ??
          response?.emailVerificationSent;

        if (emailVerificationSent === true) {
          toast.success(
            "Account created successfully! Verification email sent. Please check your inbox.",
            { duration: 6000 },
          );
        } else if (emailVerificationSent === false) {
          toast.error(
            "Your account was created, but we couldn't send the verification email. Please request another verification email.",
            { duration: 7000 },
          );
        } else {
          toast.success(
            "Account created successfully! Please check your email for verification.",
            { duration: 6000 },
          );
        }

        navigate("/verify-email", { replace: true });
      }
    } catch (err) {
      const message = getErrorMessage(err);

      setError(message);
      toast.error(message);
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
                minLength={2}
                maxLength={80}
                required
                disabled={isSubmitting || isLoading || Boolean(authError)}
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

            <p className="mt-2 text-xs text-muted">
              Enter your full name (2–80 characters).
            </p>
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
              maxLength={254}
              required
              disabled={isSubmitting || isLoading || Boolean(authError)}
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
              minLength={isLogin ? undefined : 12}
              maxLength={128}
              required
              disabled={isSubmitting || isLoading || Boolean(authError)}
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
              disabled={isSubmitting || isLoading || Boolean(authError)}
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

          {/* Password Requirements */}
          {!isLogin && (
            <div className="mt-2 space-y-1">
              <p className="text-xs text-muted">
                Password must contain between 12 and 128 characters.
              </p>

              {passwordLength > 0 && (
                <div
                  className={`flex items-center gap-1.5 text-xs ${
                    isPasswordLengthValid ? "text-emerald-600" : "text-muted"
                  }`}
                >
                  {isPasswordLengthValid ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <Lock size={14} />
                  )}

                  <span>
                    {passwordLength}/128 characters
                    {passwordLength < 12
                      ? ` — ${12 - passwordLength} more required`
                      : " — Length requirement met"}
                  </span>
                </div>
              )}
            </div>
          )}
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
                disabled={isSubmitting || isLoading || Boolean(authError)}
                aria-invalid={hasConfirmPassword && !passwordsMatch}
                aria-describedby="confirm-password-feedback"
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
                onClick={() => setShowConfirmPassword((current) => !current)}
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                disabled={isSubmitting || isLoading || Boolean(authError)}
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2 rounded-lg p-2
                  text-muted transition-colors duration-200
                  hover:bg-surface-secondary hover:text-foreground
                  focus-visible:outline-2 focus-visible:outline-primary
                "
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Live Password Match Feedback */}
            <div
              id="confirm-password-feedback"
              aria-live="polite"
              className="mt-2"
            >
              {hasConfirmPassword && (
                <div
                  className={`flex items-center gap-1.5 text-xs ${
                    passwordsMatch ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {passwordsMatch ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <XCircle size={14} />
                  )}

                  {passwordsMatch
                    ? "Passwords match."
                    : "Passwords do not match."}
                </div>
              )}
            </div>
          </div>
        )}

        {/* API / Validation Error */}
        {error && (
          <div
            role="alert"
            aria-live="assertive"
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
          disabled={isSubmitting || isLoading || Boolean(authError)}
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
          {isLoading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Initializing...
            </>
          ) : isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              {isLogin ? "Signing In..." : "Creating Account..."}
            </>
          ) : (
            <>
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight size={18} />
            </>
          )}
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
