import {
  Wallet,
  ArrowLeftRight,
  PieChart,
  Target,
  Repeat,
  ChartNoAxesCombined,
} from 'lucide-react'

const features = [
  {
    icon: Wallet,
    title: 'Smart Account Management',
    description:
      'Manage all your financial accounts in one place. Keep track of balances and understand where your money lives.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Income & Expense Tracking',
    description:
      'Record your income and expenses effortlessly. Understand your spending habits and stay in control of your money.',
  },
  {
    icon: PieChart,
    title: 'Budgets & Categories',
    description:
      'Create personalized budgets, organize transactions, and monitor your spending before it gets out of control.',
  },
  {
    icon: Target,
    title: 'Savings Goals',
    description:
      'Set meaningful financial goals, track your progress, and turn your savings plans into achievable milestones.',
  },
  {
    icon: Repeat,
    title: 'Recurring Transactions',
    description:
      'Keep track of regular payments and recurring income so important financial activities never slip through the cracks.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Reports & Insights',
    description:
      'Explore clear financial reports and visual insights to understand your financial progress and make better decisions.',
  },
]

function Features() {
  return (
    <section
      id="features"
      className="
        relative overflow-hidden
        bg-surface text-foreground
        px-4 py-20
        transition-colors duration-200
        sm:px-6 sm:py-24
        lg:px-8 lg:py-28
      "
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 top-20
          h-80 w-80 rounded-full
          bg-primary/5 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">

          <span
            className="
              inline-flex items-center gap-2
              rounded-full border border-border
              bg-primary-soft px-4 py-2
              text-xs font-semibold tracking-wide
              text-primary sm:text-sm
            "
          >
            Everything you need
          </span>

          <h2
            className="
              mt-5 text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            Powerful tools for
            <span className="block text-primary">
              smarter finances
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-7 text-muted
              sm:text-base
            "
          >
            Take control of your financial life with simple,
            powerful tools designed to help you track,
            organize, and grow your money.
          </p>
        </div>

        {/* Feature Cards */}
        <div
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            lg:gap-6
          "
        >
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className="
                  group relative overflow-hidden
                  rounded-2xl border border-border
                  bg-background p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-primary/40
                  hover:shadow-xl hover:shadow-primary/5
                  sm:p-7
                "
              >
                {/* Top accent */}
                <div
                  className="
                    absolute left-0 top-0
                    h-1 w-0 bg-primary
                    transition-all duration-300
                    group-hover:w-full
                  "
                />

                {/* Icon */}
                <div
                  className="
                    flex h-12 w-12 items-center justify-center
                    rounded-xl bg-primary-soft
                    text-primary
                    transition-all duration-300
                    group-hover:scale-110
                  "
                >
                  <Icon size={23} strokeWidth={1.9} />
                </div>

                {/* Content */}
                <h3
                  className="
                    mt-6 text-lg font-semibold
                    tracking-tight text-foreground
                    sm:text-xl
                  "
                >
                  {feature.title}
                </h3>

                <p
                  className="
                    mt-3 text-sm leading-7 text-muted
                    sm:text-[15px]
                  "
                >
                  {feature.description}
                </p>

                {/* Decorative number */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    bottom-3 right-5
                    text-5xl font-bold
                    text-foreground/[0.035]
                  "
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features
