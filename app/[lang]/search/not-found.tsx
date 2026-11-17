import Link from "next/link"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

export default async function SearchNotFound() {
  const {
    locale,
    dictionary: { common },
  } = await getCurrentDictionary()

  return (
   <main
      className="flex  h-[20.81rem] w-full items-center justify-center"
    >
      <section className="w-full h-full flex flex-col justify-center items-center  border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
          {common.search}
        </p>
        <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">
          {common.searchErrorTitle}
        </h1>
        <p className="mb-8 text-sm leading-6 text-white/70 sm:text-base">
          {common.searchErrorDescription}
        </p>
      </section>
    </main>
  )
}