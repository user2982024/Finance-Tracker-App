
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../../../app/providers/ThemeProvider'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { theme, toggleTheme } = useTheme()

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'About', href: '#about' },
  ]

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      aria-pressed={theme === 'dark'}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="
        flex h-10 w-10 items-center justify-center
        rounded-xl border border-border
        bg-surface-secondary text-muted
        transition-all duration-200
        hover:bg-primary-soft hover:text-primary
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-primary
      "
    >
      {theme === 'light' ? (
        <Moon size={19} />
      ) : (
        <Sun size={19} />
      )}
    </button>
  )

  return (
    <header className="
      sticky top-0 z-50
      border-b border-border
      bg-surface/95 text-foreground
      shadow-sm backdrop-blur-md
      transition-colors duration-200
    ">
      <nav className="
        mx-auto flex max-w-7xl items-center
        justify-between gap-4 px-4 py-3
        sm:px-6 lg:px-8
      ">

        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Finance Tracker Home"
        >
          <div className="
            flex h-10 w-10 items-center justify-center
            rounded-xl bg-primary-soft text-primary
          ">
            <Wallet size={22} strokeWidth={2.2} />
          </div>

          <span className="
            text-lg font-bold tracking-tight
            text-foreground sm:text-xl
          ">
            Finance<span className="text-primary">Tracker</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                text-sm font-medium text-muted
                transition-colors duration-200
                hover:text-primary
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {themeButton}

          <Link
            to="/login"
            className="
              text-sm font-semibold text-foreground
              transition-colors hover:text-primary
            "
          >
            Login
          </Link>

          <Link
            to="/register"
            className="
              rounded-xl bg-button-primary px-5 py-2.5
              text-sm font-semibold text-white!
              shadow-sm transition-all duration-200
              hover:bg-button-primary-hover hover:shadow-md
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-primary
            "
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          {themeButton}

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-10 w-10 items-center justify-center
              rounded-xl text-foreground
              transition-colors hover:bg-surface-secondary
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-primary
            "
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="
            border-t border-border bg-surface
            px-4 py-5 sm:px-6 md:hidden
          "
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="
                  text-sm font-medium text-muted
                  transition-colors hover:text-primary
                "
              >
                {link.name}
              </a>
            ))}

            <div className="
              flex flex-col gap-4
              border-t border-border pt-5
            ">
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="
                  text-sm font-semibold text-foreground
                  transition-colors hover:text-primary
                "
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className="
                  rounded-xl bg-button-primary px-5 py-3
                  text-center text-sm font-semibold text-white!
                  transition-all hover:bg-button-primary-hover
                "
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
