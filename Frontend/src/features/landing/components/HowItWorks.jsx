import {
  UserPlus,
  Wallet,
  ChartNoAxesCombined,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Create Your Account',
    description:
      'Get started by creating your account. Set up your personal profile and securely access your financial workspace.',
  },
  {
    number: '02',
    icon: Wallet,
    title: 'Organize Your Finances',
    description:
      'Add your financial accounts, record income and expenses, and organize your transactions with custom categories.',
  },
  {
    number: '03',
    icon: ChartNoAxesCombined,
    title: 'Track Your Progress',
    description:
      'Explore your dashboard, monitor budgets, follow savings goals, and use financial insights to make smarter decisions.',
  },
]

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="
        relative overflow-hidden
        bg-background text-foreground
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
          pointer-events-none absolute -left-40 bottom-10
          h-80 w-80 rounded-full
          bg-primary/5 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <span
            className="
              inline-flex items-center
              rounded-full border border-border
              bg-primary-soft px-4 py-2
              text-xs font-semibold tracking-wide
              text-primary sm:text-sm
            "
          >
            Simple by design
          </span>

          <h2
            className="
              mt-5 text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            Get started in
            <span className="block text-primary">
              three simple steps
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-7 text-muted
              sm:text-base
            "
          >
            Managing your finances doesn't have to be complicated.
            Start with a few simple steps and build better
            financial habits over time.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">

          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="
              absolute left-[16.66%] right-[16.66%] top-12
              hidden border-t-2 border-dashed border-border
              md:block
            "
          />

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <article
                key={step.number}
                className="
                  group relative flex flex-col items-center
                  text-center
                "
              >
                {/* Icon and number */}
                <div className="relative z-10">

                  <div
                    className="
                      flex h-24 w-24 items-center justify-center
                      rounded-3xl border border-border
                      bg-surface shadow-sm
                      transition-all duration-300
                      group-hover:-translate-y-1
                      group-hover:border-primary/40
                      group-hover:shadow-xl
                      group-hover:shadow-primary/10
                    "
                  >
                    <div
                      className="
                        flex h-14 w-14 items-center justify-center
                        rounded-2xl bg-primary-soft
                        text-primary
                        transition-transform duration-300
                        group-hover:scale-110
                      "
                    >
                      <Icon size={27} strokeWidth={1.9} />
                    </div>
                  </div>

                  <span
                    className="
                      absolute -right-3 -top-3
                      flex h-8 w-8 items-center justify-center
                      rounded-full border-2 border-background
                      bg-button-primary
                      text-xs font-bold text-white
                    "
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Step content */}
                <div className="mt-7 max-w-sm">

                  <span
                    className="
                      text-xs font-bold tracking-[0.2em]
                      text-primary
                    "
                  >
                    STEP {step.number}
                  </span>

                  <h3
                    className="
                      mt-3 text-xl font-bold
                      tracking-tight text-foreground
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm leading-7 text-muted
                      sm:text-[15px]
                    "
                  >
                    {step.description}
                  </p>
                </div>

                {/* Arrow between steps on mobile/tablet */}
                {index !== steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="
                      mt-7 flex items-center justify-center
                      text-primary/50
                      md:hidden
                    "
                  >
                    <ArrowRight
                      className="rotate-90"
                      size={22}
                    />
                  </div>
                )}
              </article>
            )
          })}
        </div>

        {/* Bottom reassurance */}
        <div
          className="
            mx-auto mt-16 flex max-w-2xl flex-col
            items-center gap-3 rounded-2xl
            border border-border bg-surface
            px-5 py-5 text-center
            sm:flex-row sm:justify-center sm:text-left
          "
        >
          <div
            className="
              flex h-10 w-10 shrink-0 items-center
              justify-center rounded-xl
              bg-primary-soft text-primary
            "
          >
            <ShieldCheck size={21} />
          </div>

          <p className="text-sm leading-6 text-muted">
            <span className="font-semibold text-foreground">
              Your financial data matters.
            </span>{' '}
            Finance Tracker is designed with security and
            privacy in mind.
          </p>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
