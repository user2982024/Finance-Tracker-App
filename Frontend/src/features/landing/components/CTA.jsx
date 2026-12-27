import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Wallet,
  TrendingUp,
} from 'lucide-react'

function CTA() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-background px-4 py-20
        transition-colors duration-200
        sm:px-6 sm:py-24
        lg:px-8 lg:py-28
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* Main CTA Container */}
        <div
          className="
            relative isolate overflow-hidden
            rounded-4xl
            bg-button-primary
            px-6 py-16
            shadow-2xl shadow-emerald-900/10
            sm:px-10 sm:py-20
            lg:px-16 lg:py-24
          "
        >
          {/* Background decorations */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-28
              h-80 w-80 rounded-full
              border-45 border-white/[0.07]
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-40 -left-20
              h-96 w-96 rounded-full
              bg-white6 blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              right-[28%] top-10
              h-3 w-3 rounded-full bg-white/30
            "
          />

          {/* Content */}
          <div
            className="
              relative z-10 mx-auto
              flex max-w-3xl flex-col
              items-center text-center
            "
          >
            {/* Badge */}
            <div
              className="
                inline-flex items-center gap-2
                rounded-full border border-white/20
                bg-white/10 px-4 py-2
                text-xs font-semibold tracking-wide
                text-white backdrop-blur-sm
                sm:text-sm
              "
            >
              <Sparkles size={15} />
              Take the first step today
            </div>

            {/* Heading */}
            <h2
              className="
                mt-7 text-3xl font-bold
                leading-tight tracking-tight
                text-white
                sm:text-4xl
                lg:text-5xl
              "
            >
              Your financial journey
              <span className="block text-emerald-100">
                starts with one step.
              </span>
            </h2>

            {/* Description */}
            <p
              className="
                mt-6 max-w-2xl
                text-sm leading-7 text-white/85
                sm:text-base sm:leading-8
              "
            >
              Bring your accounts, transactions, budgets,
              and savings goals together. Start building
              a clearer picture of your financial life
              with Finance Tracker.
            </p>

            {/* CTA Buttons */}
            <div
              className="
                mt-9 flex w-full flex-col
                items-center justify-center gap-4
                sm:w-auto sm:flex-row
              "
            >
              <Link
                to="/register"
                className="
                  inline-flex w-full items-center
                  justify-center gap-2
                  rounded-xl bg-white px-7 py-3.5
                  text-sm font-bold text-emerald-700!
                  shadow-lg shadow-emerald-950/10
                  transition-all duration-200
                  hover:-translate-y-1
                  hover:bg-emerald-50
                  hover:shadow-xl
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                  sm:w-auto
                "
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/login"
                className="
                  inline-flex w-full items-center
                  justify-center
                  rounded-xl border border-white/30
                  bg-white/10 px-7 py-3.5
                  text-sm font-semibold text-white!
                  backdrop-blur-sm
                  transition-all duration-200
                  hover:-translate-y-1
                  hover:bg-white/20
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                  sm:w-auto
                "
              >
                Sign In
              </Link>
            </div>

            {/* Reassurance */}
            <div
              className="
                mt-9 flex flex-wrap
                items-center justify-center gap-x-6 gap-y-3
                text-xs font-medium text-white/85
                sm:text-sm
              "
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} />
                Security-conscious design
              </span>

              <span className="inline-flex items-center gap-2">
                <Wallet size={16} />
                Your finances, organized
              </span>
            </div>
          </div>

          {/* Decorative financial illustration */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-12 -right-10
              hidden -rotate-12
              opacity-[0.10]
              lg:block
            "
          >
            <div
              className="
                flex h-52 w-52 items-center
                justify-center rounded-[2.5rem]
                border border-white
              "
            >
              <div
                className="
                  flex h-36 w-36 items-center
                  justify-center rounded-4xl
                  border border-white
                "
              >
                <TrendingUp size={76} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
