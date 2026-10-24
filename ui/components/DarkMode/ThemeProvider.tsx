"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

type Theme = "light" | "dark" | "system"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: "light" | "dark"
  themes: Theme[]
  forcedTheme: Theme | null | undefined
  defaultTheme: Theme
  enableSystem: boolean
  attribute: string
}

const THEMES: Theme[] = ["light", "dark"]

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  resolvedTheme: "light",
  themes: THEMES,
  forcedTheme: undefined,
  defaultTheme: "system",
  enableSystem: true,
  attribute: "class",
})

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function applyTheme(theme: "light" | "dark", attribute: string) {
  const root = document.documentElement
  if (attribute === "class") {
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  } else {
    root.removeAttribute("class")
    root.setAttribute(attribute, theme)
  }
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "dark",
  enableSystem = true,
}: {
  children?: React.ReactNode
  attribute?: string
  defaultTheme?: Theme
  enableSystem?: boolean
}) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(
    defaultTheme === "system" ? getSystemTheme() : defaultTheme
  )

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next)
      try {
        localStorage.setItem("theme", next)
      } catch {}
    },
    []
  )

  useEffect(() => {
    let stored: Theme | null = null
    try {
      stored = (localStorage.getItem("theme") as Theme) || null
    } catch {}
    const valid =
      stored === "light" ||
      stored === "dark" ||
      (enableSystem && stored === "system")
    if (valid) {
     stored && setThemeState(stored)
    }
  }, [enableSystem])

  useEffect(() => {
    const resolved = theme === "system" ? getSystemTheme() : theme
    setResolvedTheme(resolved)
    applyTheme(resolved, attribute)
  }, [theme, attribute])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      themes: THEMES,
      forcedTheme: undefined,
      defaultTheme,
      enableSystem,
      attribute,
    }),
    [theme, setTheme, resolvedTheme, defaultTheme, enableSystem, attribute]
  )

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
