import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  CreditCard,
  ShieldCheck,
  ChartNoAxesCombined,
  Sparkles,
  Plus,
  MoreHorizontal,
} from 'lucide-react'

function Hero() {
  const transactions = [
    {
      name: 'Salary',
      category: 'Monthly income',
      date: 'Today',
      amount: '+$4,500.00',
      type: 'income',
      icon: TrendingUp,
    },
    {
      name: 'Grocery Store',
      category: 'Shopping',
      date: 'Yesterday',
      amount: '-$125.50',
      type: 'expense',
      icon: Wallet,
    },
    {
      name: 'Netflix',
      category: 'Entertainment',
      date: 'Dec 24',
      amount: '-$15.99',
      type: 'expense',
      icon: CreditCard,
    },
  ]

  const spendingData = [
    { day: 'Mon', height: '38%' },
    { day: 'Tue', height: '58%' },
    { day: 'Wed', height: '44%' },
    { day: 'Thu', height: '76%' },
    { day: 'Fri', height: '53%' },
    { day: 'Sat', height: '90%' },
    { day: 'Sun', height: '65%' },
  ]

  return (
    <section
      id="home"
      className="
        relative isolate overflow-hidden
        bg-background text-foreground
        transition-colors duration-200
      "
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -top-40 -right-40
          h-[500px] w-[500px] rounded-full
          bg-primary/10 blur-[110px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-48 -left-40
          h-[450px] w-[450px] rounded-full
          bg-primary/5 blur-[100px]
        "
      />

      <div
        className="
          relative mx-auto grid max-w-7xl
          items-center gap-14
          px-4 py-20
          sm:px-6 sm:py-24
          lg:grid-cols-2 lg:gap-12
          lg:px-8 lg:py-28
        "
      >

        {/* LEFT CONTENT */}
        <div className="max-w-2xl">

          {/* Announcement Badge */}
          <div
            className="
              mb-7 inline-flex items-center gap-2
              rounded-full border border-primary/20
              bg-primary-soft/60 px-4 py-2
              text-xs font-semibold text-primary
              sm:text-sm
            "
          >
            <Sparkles size={15} />

            <span>Take control of your finances</span>

            <ArrowRight size={14} />
          </div>

          {/* Main Heading */}
          <h1
            className="
              text-4xl font-extrabold tracking-tight
              text-foreground
              sm:text-5xl
              lg:text-6xl
              xl:text-7xl
              leading-[1.12]
            "
          >
            Your money.

            <br />

            Your future.

            <br />

            <span className="text-primary">
              Your control.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-7 max-w-xl
              text-base leading-8 text-muted
              sm:text-lg
            "
          >
            Take control of your financial life with one
            intelligent platform. Track your income, manage
            expenses, build budgets, and turn your financial
            goals into reality.
          </p>

          {/* Call To Action */}
          <div
            className="
              mt-9 flex flex-col gap-4
              sm:flex-row sm:items-center
            "
          >
            <Link
              to="/register"
              className="
                inline-flex items-center justify-center gap-2.5
                rounded-xl bg-button-primary
                px-7 py-4
                text-sm font-bold !text-white
                shadow-lg shadow-primary/20
                transition-all duration-200
                hover:bg-button-primary-hover
                hover:shadow-xl hover:-translate-y-0.5
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-primary
              "
            >
              Get Started Free

              <ArrowRight size={18} />
            </Link>

            <a
              href="#features"
              className="
                inline-flex items-center justify-center gap-2
                rounded-xl border border-border
                bg-surface px-7 py-4
                text-sm font-semibold text-foreground
                transition-all duration-200
                hover:border-primary/40
                hover:bg-primary-soft/40
              "
            >
              Explore Features
            </a>
          </div>

          {/* Benefits */}
          <div
            className="
              mt-9 flex flex-wrap items-center
              gap-x-6 gap-y-3
              text-sm text-muted
            "
          >
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-primary" />
              <span>Secure by design</span>
            </div>

            <div className="flex items-center gap-2">
              <ChartNoAxesCombined
                size={17}
                className="text-primary"
              />
              <span>Clear financial insights</span>
            </div>
          </div>
        </div>

        {/* RIGHT DASHBOARD PREVIEW */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">

          {/* Decorative Background */}
          <div
            aria-hidden="true"
            className="
              absolute -inset-5 rounded-[2rem]
              bg-primary/10 blur-2xl
            "
          />

          {/* Dashboard Window */}
          <div
            className="
              relative rounded-3xl
              border border-border
              bg-surface
              p-4 shadow-2xl shadow-slate-900/10
              sm:p-6
            "
          >

            {/* Dashboard Header */}
            <div
              className="
                flex items-center justify-between
                border-b border-border pb-5
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-10 w-10 items-center justify-center
                    rounded-xl bg-primary-soft text-primary
                  "
                >
                  <Wallet size={21} />
                </div>

                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    Financial Overview
                  </h2>

                  <p className="mt-0.5 text-xs text-muted">
                    Your financial snapshot
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Dashboard options preview"
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-lg text-muted
                  transition-colors
                  hover:bg-surface-secondary
                "
              >
                <MoreHorizontal size={21} />
              </button>
            </div>

            {/* Balance Card */}
            <div
              className="
                mt-5 rounded-2xl
                bg-button-primary p-5
                text-white shadow-lg
                sm:p-6
              "
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/80">
                  Total Balance
                </p>

                <div
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-xl bg-white/15
                  "
                >
                  <Wallet size={19} className="text-white" />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  $24,680.50
                </h3>

                <div
                  className="
                    flex items-center gap-1
                    rounded-full bg-white/15
                    px-2.5 py-1.5
                    text-xs font-semibold text-white
                  "
                >
                  <TrendingUp size={14} />

                  +12.8%
                </div>
              </div>

              <p className="mt-2 text-xs text-white/70">
                Available balance · Sample data
              </p>
            </div>

            {/* Income and Expense Cards */}
            <div className="mt-4 grid grid-cols-2 gap-3">

              {/* Income */}
              <div
                className="
                  rounded-2xl border border-border
                  bg-background p-4
                "
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="
                      flex h-9 w-9 items-center justify-center
                      rounded-xl bg-success/10 text-success
                    "
                  >
                    <ArrowDownRight size={20} />
                  </div>

                  <span className="text-[11px] font-medium text-muted">
                    Income
                  </span>
                </div>

                <p className="mt-4 text-xl font-bold text-foreground sm:text-2xl">
                  $5,240
                </p>

                <p className="mt-1 text-xs text-success">
                  +8.2% this month
                </p>
              </div>

              {/* Expenses */}
              <div
                className="
                  rounded-2xl border border-border
                  bg-background p-4
                "
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="
                      flex h-9 w-9 items-center justify-center
                      rounded-xl bg-danger/10 text-danger
                    "
                  >
                    <ArrowUpRight size={20} />
                  </div>

                  <span className="text-[11px] font-medium text-muted">
                    Expenses
                  </span>
                </div>

                <p className="mt-4 text-xl font-bold text-foreground sm:text-2xl">
                  $1,820
                </p>

                <p className="mt-1 text-xs text-muted">
                  This month
                </p>
              </div>
            </div>

            {/* Spending Chart */}
            <div
              className="
                mt-4 rounded-2xl border border-border
                bg-background p-4 sm:p-5
              "
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Spending Activity
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    Weekly overview
                  </p>
                </div>

                <span
                  className="
                    rounded-lg border border-border
                    bg-surface px-3 py-1.5
                    text-xs font-medium text-muted
                  "
                >
                  This week
                </span>
              </div>

              <div className="mt-5 flex h-32 items-end justify-between gap-3">
                {spendingData.map((item, index) => (
                  <div
                    key={item.day}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end justify-center">
                      <div
                        className={`
                          w-full max-w-9 rounded-t-lg
                          transition-all duration-300
                          ${
                            index === 5
                              ? 'bg-primary'
                              : 'bg-primary/20'
                          }
                        `}
                        style={{ height: item.height }}
                      />
                    </div>

                    <span className="text-[10px] text-muted">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-foreground">
                  Recent Transactions
                </h3>

                <span className="text-xs font-semibold text-primary">
                  Preview
                </span>
              </div>

              <div className="space-y-3">
                {transactions.map((transaction) => {
                  const Icon = transaction.icon
                  const isIncome = transaction.type === 'income'

                  return (
                    <div
                      key={transaction.name}
                      className="
                        flex items-center justify-between gap-3
                      "
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-xl
                            ${
                              isIncome
                                ? 'bg-success/10 text-success'
                                : 'bg-surface-secondary text-muted'
                            }
                          `}
                        >
                          <Icon size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            {transaction.name}
                          </p>

                          <p className="mt-1 text-[10px] text-muted">
                            {transaction.category} · {transaction.date}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`
                          shrink-0 text-xs font-bold
                          ${
                            isIncome
                              ? 'text-success'
                              : 'text-foreground'
                          }
                        `}
                      >
                        {transaction.amount}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Floating Add Transaction Button */}
            <div className="mt-5 border-t border-border pt-4">
              <div
                className="
                  flex items-center justify-center gap-2
                  rounded-xl border border-dashed border-primary/40
                  bg-primary-soft/30 py-3
                  text-xs font-semibold text-primary
                "
              >
                <Plus size={16} />

                Add a transaction
              </div>
            </div>
          </div>

          {/* Floating Insight Card */}
          <div
            className="
              absolute -right-3 -top-5
              hidden items-center gap-2
              rounded-xl border border-border
              bg-surface px-4 py-3
              shadow-xl sm:flex
              lg:-right-6
            "
          >
            <div
              className="
                flex h-9 w-9 items-center justify-center
                rounded-full bg-success/10 text-success
              "
            >
              <TrendingUp size={18} />
            </div>

            <div>
              <p className="text-[10px] text-muted">
                Financial progress
              </p>

              <p className="text-xs font-bold text-foreground">
                Looking good!
              </p>
            </div>
          </div>

          {/* Floating Security Card */}
          <div
            className="
              absolute -bottom-5 -left-3
              hidden items-center gap-2
              rounded-xl border border-border
              bg-surface px-4 py-3
              shadow-xl sm:flex
              lg:-left-6
            "
          >
            <ShieldCheck size={20} className="text-primary" />

            <div>
              <p className="text-xs font-bold text-foreground">
                Privacy matters
              </p>

              <p className="text-[10px] text-muted">
                Built with security in mind
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
