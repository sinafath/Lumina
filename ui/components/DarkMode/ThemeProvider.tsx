"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider

    defaultTheme="system" // از system استفاده کنید
    enableSystem={true}    // این مورد خیلی مهم است
    storageKey="theme"
    disableTransitionOnChange  {...props}>{children}</NextThemesProvider>
}