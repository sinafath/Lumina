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
      className="flex h-84 w-full items-center justify-center"
    >
      <section className="w-full h-full flex flex-col justify-center items-center  border border-red-500  p-8 text-center text-white shadow-xl sm:p-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
          Lumina
        </p>
        <h1 className="mb-3 text-2xl font-semibold text-red-500  sm:text-3xl">
          {copy.searchFailureTitle}
        </h1>
        <p className="mb-8 text-error text-sm   text-white/70   leading-6  sm:text-base">
          {copy.searchFailureDescription}
        </p>
          <button
          type="button"
          onClick={() => retry()}
          className="rounded-sm bg-red-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {copy.tryAgain}
        </button>
      </section>
    </main>
  )
}