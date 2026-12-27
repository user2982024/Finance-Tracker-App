import {
  ShieldCheck,
  Eye,
  SlidersHorizontal,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
  Wallet,
} from 'lucide-react'

const principles = [
  {
    icon: Eye,
    title: 'Clarity over complexity',
    description:
      'Understand your financial position with organized transactions, meaningful reports, and easy-to-read insights.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy matters',
    description:
      'Your financial information deserves careful protection. Security and privacy are important parts of our design.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Control stays with you',
    description:
      'Organize your accounts, customize your budgets, and manage your financial goals according to your needs.',
  },
]

const highlights = [
  'One organized financial workspace',
  'Clear income and expense tracking',
  'Personalized budgets and savings goals',
  'Useful insights into spending habits',
]

function About() {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden
        bg-surface text-foreground
        px-4 py-20
        transition-colors duration-200
        sm:px-6 sm:py-24
        lg:px-8 lg:py-28
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-40 top-1/4
          h-96 w-96 rounded-full
          bg-primary/5 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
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
            About Finance Tracker
          </span>

          <h2
            className="
              mt-5 text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            Financial clarity
            <span className="block text-primary">
              starts with better control.
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-7 text-muted
              sm:text-base
            "
          >
            Managing money should feel simple and organized.
            Finance Tracker brings your financial activities
            together so you can understand your money and
            make more confident decisions.
          </p>
        </div>

        {/* Main About Layout */}
        <div
          className="
            grid grid-cols-1 items-center gap-12
            lg:grid-cols-2 lg:gap-16
          "
        >

          {/* Left: Visual */}
          <div className="relative mx-auto w-full max-w-xl">

            {/* Main visual card */}
            <div
              className="
                relative overflow-hidden
                rounded-3xl border border-border
                bg-background p-6
                shadow-xl shadow-slate-900/5
                sm:p-8
              "
            >
              {/* Visual header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-11 w-11 items-center justify-center
                      rounded-xl bg-primary-soft text-primary
                    "
                  >
                    <Wallet size={23} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Your Financial Overview
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Everything in one place
                    </p>
                  </div>
                </div>

                <span
                  className="
                    rounded-full bg-primary-soft
                    px-3 py-1 text-xs font-semibold
                    text-primary
                  "
                >
                  Organized
                </span>
              </div>

              {/* Balance display */}
              <div
                className="
                  mt-8 rounded-2xl
                  bg-button-primary p-6
                  text-white shadow-lg
                  shadow-emerald-900/10
                "
              >
                <p className="text-sm font-medium text-white/80">
                  Financial snapshot
                </p>

                <h3 className="mt-3 text-3xl font-bold tracking-tight">
                  Stay in control
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/80">
                  See your income, expenses, accounts, and goals
                  in one organized workspace.
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <TrendingUp size={17} />
                  <span className="text-xs font-semibold">
                    Make informed financial decisions
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-7">
                <p className="text-sm font-semibold text-foreground">
                  A clearer way to manage money
                </p>

                <div className="mt-4 space-y-4">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-primary"
                      />

                      <span className="text-sm text-muted">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative corner */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -bottom-12 -right-12
                  h-32 w-32 rounded-full
                  border-18 border-primary/5
                "
              />
            </div>

            {/* Floating accent */}
            <div
              className="
                absolute -bottom-5 -right-3
                flex items-center gap-3
                rounded-2xl border border-border
                bg-surface p-4
                shadow-lg shadow-slate-900/5
                sm:-right-5 sm:p-5
              "
            >
              <div
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-xl bg-primary-soft text-primary
                "
              >
                <TrendingUp size={21} />
              </div>

              <div>
                <p className="text-xs text-muted">
                  Your goals
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  Your progress, your way
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="pt-5 lg:pt-0">

            <span
              className="
                text-xs font-bold uppercase
                tracking-[0.2em] text-primary
              "
            >
              Our philosophy
            </span>

            <h3
              className="
                mt-4 text-2xl font-bold tracking-tight
                text-foreground
                sm:text-3xl lg:text-4xl
              "
            >
              More than tracking numbers.
              <span className="block text-primary">
                Building better money habits.
              </span>
            </h3>

            <p
              className="
                mt-5 text-sm leading-7 text-muted
                sm:text-base
              "
            >
              Finance Tracker is designed to make personal
              finance management more understandable and
              accessible. Whether you're tracking everyday
              expenses or planning long-term savings, the
              goal is to give you a clearer picture of your
              financial life.
            </p>

            {/* Principles */}
            <div className="mt-9 space-y-7">
              {principles.map((principle) => {
                const Icon = principle.icon

                return (
                  <div
                    key={principle.title}
                    className="group flex gap-4"
                  >
                    <div
                      className="
                        flex h-12 w-12 shrink-0 items-center
                        justify-center rounded-xl
                        bg-primary-soft text-primary
                        transition-all duration-300
                        group-hover:scale-105
                      "
                    >
                      <Icon size={22} strokeWidth={1.9} />
                    </div>

                    <div>
                      <h4
                        className="
                          text-base font-semibold
                          text-foreground
                        "
                      >
                        {principle.title}
                      </h4>

                      <p
                        className="
                          mt-2 text-sm leading-7 text-muted
                        "
                      >
                        {principle.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* CTA */}
            <a
              href="#features"
              className="
                mt-9 inline-flex items-center gap-2
                rounded-xl bg-button-primary
                px-5 py-3 text-sm font-semibold
                text-white! shadow-sm
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-button-primary-hover
                hover:shadow-md
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-primary
              "
            >
              Explore our features
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
