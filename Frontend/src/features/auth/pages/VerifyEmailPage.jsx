
import { Link } from "react-router-dom";
import {
  Wallet,
  ShieldCheck,
  ArrowLeft,
  MailCheck,
} from "lucide-react";

import EmailVerificationForm from "../components/EmailVerificationForm";

function VerifyEmailPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT: BRAND PANEL */}
        <section
          className="
            relative hidden overflow-hidden
            bg-button-primary text-white
            lg:flex lg:flex-col
            lg:justify-between
            lg:p-12 xl:p-16
          "
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-40 -top-40
              h-125 w-125
              rounded-full border-65
              border-white/[0.07]
            "
          />

          <Link
            to="/"
            className="relative z-10 inline-flex w-fit items-center gap-3"
          >
            <div
              className="
                flex h-12 w-12 items-center justify-center
                rounded-xl border border-white/20
                bg-white/10 text-white
              "
            >
              <Wallet size={26} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              Finance
              <span className="text-emerald-100">Tracker</span>
            </span>
          </Link>

          <div className="relative z-10 my-16 max-w-xl">
            <div
              className="
                inline-flex items-center gap-2
                rounded-full border border-white/20
                bg-white/10 px-4 py-2
                text-sm font-medium
              "
            >
              <ShieldCheck size={16} />
              Your security matters
            </div>

            <h2
              className="
                mt-8 text-4xl font-bold
                leading-tight tracking-tight xl:text-5xl
              "
            >
              One more step
              <br />
              toward a more
              <span className="block text-emerald-100">
                secure experience.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/85">
              Verify your email address to protect your account
              and get started with Finance Tracker.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div
                className="
                  flex h-10 w-10 shrink-0 items-center
                  justify-center rounded-xl bg-white/10
                "
              >
                <MailCheck size={19} />
              </div>

              <span className="text-sm font-medium text-white/90">
                A verified email helps secure your account.
              </span>
            </div>
          </div>

          <p className="relative z-10 text-sm text-white/70">
            Your finances, organized. Your future, clearer.
          </p>
        </section>

        {/* RIGHT: VERIFICATION PANEL */}
        <section
          className="
            relative flex min-h-screen flex-col
            justify-center px-5 py-8
            sm:px-10 lg:px-12 xl:px-20
          "
        >
          <div
            className="
              absolute left-5 right-5 top-6
              flex items-center justify-between
              sm:left-10 sm:right-10
              lg:left-12 lg:right-12
              xl:left-20 xl:right-20
            "
          >
            {/* Mobile Logo */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 lg:hidden"
            >
              <div
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-lg bg-button-primary text-white
                "
              >
                <Wallet size={20} />
              </div>

              <span className="font-bold tracking-tight text-foreground">
                Finance
                <span className="text-primary">Tracker</span>
              </span>
            </Link>

            <Link
              to="/"
              className="
                ml-auto inline-flex items-center gap-2
                rounded-lg px-3 py-2 text-sm font-medium
                text-muted transition-colors duration-200
                hover:bg-surface-secondary hover:text-foreground
              "
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>

          <div className="mx-auto w-full max-w-md pt-12 sm:pt-16">
            <EmailVerificationForm />
          </div>

          <p className="mt-12 text-center text-xs text-muted">
            © {new Date().getFullYear()} Finance Tracker.
            All rights reserved.
          </p>
        </section>
      </div>
    </main>
  );
}

export default VerifyEmailPage;
