import { createContext, useContext, useEffect, useState } from 'react'

// Create a context to share theme information.
const ThemeContext = createContext(null)

// Provider component
export function ThemeProvider({ children }) {

  // Initialize theme from localStorage.
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('finance-tracker-theme')

    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  // Apply theme to the HTML document and save preference.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)

    localStorage.setItem('finance-tracker-theme', theme)
  }, [theme])

  // Switch between light and dark themes.
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    )
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook for accessing theme functionality.
export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}
