import { Link } from 'react-router-dom'
import {
  Wallet,
  ArrowUpRight,
  ArrowUp,
  ShieldCheck,
} from 'lucide-react'

const footerLinks = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'About Us', href: '#about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Frequently Asked Questions', href: '#faq' },
      { label: 'Get Started', href: '/register', route: true },
      { label: 'Sign In', href: '/login', route: true },
    ],
  },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="
        relative overflow-hidden
        bg-button-primary text-white
      "
    >
      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-32 -top-40
          h-96 w-96 rounded-full
          border-50 border-white/[0.07]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-40 -left-32
          h-96 w-96 rounded-full
          bg-white/6 blur-3xl
        "
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div
          className="
            grid grid-cols-1 gap-12
            py-14
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr_1fr]
            lg:gap-16 lg:py-20
          "
        >

          {/* Brand and Description */}
          <div className="max-w-sm">

            <Link
              to="/"
              aria-label="Finance Tracker home"
              className="inline-flex items-center gap-3"
            >
              <div
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl border border-white/20
                  bg-white/10 text-white
                  backdrop-blur-sm
                "
              >
                <Wallet size={24} strokeWidth={2.1} />
              </div>

              <span
                className="
                  text-xl font-bold tracking-tight text-white
                "
              >
                Finance
                <span className="text-emerald-100">Tracker</span>
              </span>
            </Link>

            <p
              className="
                mt-5 text-sm leading-7
                text-white/85
              "
            >
              Take control of your finances with a simpler
              way to organize income, expenses, budgets,
              and savings goals.
            </p>

            {/* Brand Highlight */}
            <div
              className="
                mt-6 inline-flex items-center gap-2
                rounded-xl border border-white/20
                bg-white/10 px-3.5 py-2.5
                text-xs font-medium text-white
              "
            >
              <ShieldCheck
                size={16}
                className="shrink-0 text-emerald-100"
              />
              Your finances, organized.
            </div>
          </div>

          {/* Navigation Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3
                className="
                  text-sm font-bold tracking-wide
                  text-white
                "
              >
                {group.title}
              </h3>

              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.route ? (
                      <Link
                        to={link.href}
                        className="
                          inline-flex items-center gap-1
                          text-sm text-white/80
                          transition-all duration-200
                          hover:translate-x-1
                          hover:text-emerald-100
                        "
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="
                          inline-flex items-center gap-1
                          text-sm text-white/80
                          transition-all duration-200
                          hover:translate-x-1
                          hover:text-emerald-100
                        "
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get Started Column */}
          <div>
            <h3
              className="
                text-sm font-bold tracking-wide
                text-white
              "
            >
              Start Managing Better
            </h3>

            <p
              className="
                mt-6 text-sm leading-7
                text-white/85
              "
            >
              Take the first step toward a more organized
              financial life.
            </p>

            {/* White Button with Green Text */}
            <Link
              to="/register"
              className="
                mt-5 inline-flex items-center
                justify-center gap-2
                rounded-xl bg-white
                px-5 py-3 text-sm font-semibold
                text-emerald-700!
                shadow-lg shadow-emerald-950/10
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-emerald-50
                hover:shadow-xl
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "
            >
              Get Started
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          className="
            flex flex-col gap-5
            border-t border-white/20
            py-6
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >

          {/* Copyright */}
          <p
            className="
              text-xs leading-6
              text-white/75 sm:text-sm
            "
          >
            © {currentYear} Finance Tracker.
            All rights reserved.
          </p>

          {/* Bottom Actions */}
          <div
            className="
              flex flex-wrap items-center gap-5
            "
          >
            <span
              className="
                text-xs font-medium
                text-white/75 sm:text-sm
              "
            >
              Built for better financial management.
            </span>

            <a
              href="#home"
              className="
                inline-flex items-center gap-2
                rounded-lg px-3 py-2
                text-xs font-semibold text-white
                transition-all duration-200
                hover:bg-white/10
                hover:text-emerald-100
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-white
                sm:text-sm
              "
            >
              Back to top
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;