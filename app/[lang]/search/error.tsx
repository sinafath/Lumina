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
      className="flex min-h-[50vh] w-full items-center justify-center"
    >
      <section className="w-full h-100 flex flex-col justify-center items-center  border border-white/15 bg-white/5 p-8 text-center text-white shadow-xl sm:p-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
          Lumina
        </p>
        <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">
          {copy.searchErrorTitle}
        </h1>
        <p className="mb-8 text-sm leading-6 text-white/70 sm:text-base">
          {copy.searchErrorDescription}
        </p>
      </section>
    </main>
  )
}