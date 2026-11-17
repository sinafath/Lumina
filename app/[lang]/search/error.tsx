"use client"

import { useEffect } from "react"
import { useDictionary } from "@/ui/lib/i18n/use-dictionary"

type SearchErrorProps = {
  error: Error & { digest?: string }
  retry: () => void
}

export default function SearchError({ error, retry }: SearchErrorProps) {
  const {dictionary } = useDictionary()
  const copy = dictionary.common

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main
      className="flex min-h-[50vh] w-full items-center justify-center px-6 py-16"
    >
      <section className="w-full max-w-lg rounded-2xl border border-white/15 bg-white/5 p-8 text-center text-white shadow-xl sm:p-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
          Lumina
        </p>
        <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">
          {copy.searchErrorTitle}
        </h1>
        <p className="mb-8 text-sm leading-6 text-white/70 sm:text-base">
          {copy.searchErrorDescription}
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {copy.tryAgain}
        </button>
      </section>
    </main>
  )
}