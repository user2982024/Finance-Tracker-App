
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../../app/providers/AuthProvider";
import {
  verifyEmail,
  resendVerification,
} from "../../../services/auth.service";

function EmailVerificationForm() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState("");

  // Resend cooldown timer.
  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = setTimeout(() => {
      setResendCooldown((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendCooldown]);

  // Only allow numeric input, up to eight digits.
  const handleCodeChange = (event) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 8);

    setVerificationCode(value);
    setError("");
  };

  // Verify the submitted email verification code.
  const handleVerify = async (event) => {
    event.preventDefault();

    if (isVerifying || isResending) return;

    if (!/^\d{8}$/.test(verificationCode)) {
      const message = "Please enter the complete 8-digit verification code.";
      setError(message);
      toast.error(message);
      return;
    }

    try {
      setIsVerifying(true);
      setError("");

      await verifyEmail(verificationCode);

      // Refresh the authenticated user after verification.
      await refreshUser();

      toast.success("Email verified successfully! Welcome to Finance Tracker.");

      navigate("/dashboard", { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to verify your email. Please check the code and try again.";

      setError(message);
      toast.error(message);
    } finally {
      setIsVerifying(false);
    }
  };

  // Request a new verification code.
  const handleResend = async () => {
    if (isResending || isVerifying || resendCooldown > 0) return;

    try {
      setIsResending(true);
      setError("");

      await resendVerification();

      setResendCooldown(60);

      setVerificationCode("");

      toast.success("A new verification code has been sent to your email.");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to resend the verification code. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="w-full max-w-md">

      {/* Heading */}
      <div className="mb-8">
        <div
          className="
            mb-6 flex h-14 w-14 items-center justify-center
            rounded-2xl bg-primary/10 text-primary
          "
        >
          <Mail size={27} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Verify your email
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          We've sent an eight-digit verification code to your email address.
          Enter it below to verify your account.
        </p>
      </div>

      {/* Registered Email */}
      <div
        className="
          mb-7 flex items-center gap-3 rounded-xl
          border border-border bg-surface-secondary p-4
        "
      >
        <div
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-lg bg-primary/10 text-primary
          "
        >
          <ShieldCheck size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-muted">
            Verification email sent to
          </p>

          <p className="truncate text-sm font-semibold text-foreground">
            {user?.email || "Your registered email"}
          </p>
        </div>
      </div>

      {/* Verification Form */}
      <form onSubmit={handleVerify} className="space-y-5">

        <div>
          <label
            htmlFor="verificationCode"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Verification Code
          </label>

          <input
            id="verificationCode"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={verificationCode}
            onChange={handleCodeChange}
            placeholder="Enter 8-digit code"
            maxLength={8}
            required
            disabled={isVerifying || isResending}
            aria-describedby="verification-code-help"
            className="
              h-14 w-full rounded-xl border border-border
              bg-surface px-4 text-center text-xl
              font-bold tracking-[0.35em] text-foreground
              placeholder:text-muted/60 placeholder:tracking-normal
              outline-none transition-all duration-200
              focus:border-primary focus:ring-4 focus:ring-primary/10
              disabled:cursor-not-allowed disabled:opacity-60
            "
          />

          <p id="verification-code-help" className="mt-2 text-xs text-muted">
            Enter the 8-digit code received in your inbox.
            {verificationCode.length}/8 digits
          </p>
        </div>

        {/* Error Message */}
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

        {/* Verify Button */}
        <button
          type="submit"
          disabled={
            isVerifying ||
            isResending ||
            verificationCode.length !== 8
          }
          className="
            flex h-12 w-full items-center justify-center gap-2
            rounded-xl bg-button-primary px-5
            text-sm font-semibold text-white!
            shadow-lg shadow-emerald-900/10
            transition-all duration-200
            hover:-translate-y-0.5 hover:bg-button-primary-hover
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-primary
            disabled:cursor-not-allowed disabled:opacity-60
            disabled:hover:translate-y-0
          "
        >
          {isVerifying ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify Email
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      {/* Resend Code */}
      <div className="mt-7 text-center">
        <p className="text-sm text-muted">
          Didn't receive the email?
        </p>

        <button
          type="button"
          onClick={handleResend}
          disabled={
            isResending ||
            isVerifying ||
            resendCooldown > 0
          }
          className="
            mt-3 inline-flex items-center gap-2
            text-sm font-semibold text-primary
            transition-colors hover:text-primary-hover
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          {isResending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Sending...
            </>
          ) : resendCooldown > 0 ? (
            <>
              <RefreshCw size={15} />
              Resend available in {resendCooldown}s
            </>
          ) : (
            <>
              <RefreshCw size={15} />
              Resend verification code
            </>
          )}
        </button>
      </div>

      {/* Security Note */}
      <div
        className="
          mt-8 flex items-start gap-3 rounded-xl
          border border-border p-4
        "
      >
        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />

        <p className="text-xs leading-5 text-muted">
          For your account's security, never share your verification
          code with anyone.
        </p>
      </div>
    </div>
  );
}

export default EmailVerificationForm;
