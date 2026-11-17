import Link from "next/link"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

export default async function SearchNotFound() {
  const {
    locale,
    dictionary: { common },
  } = await getCurrentDictionary()

  return (
   <main
      className="flex min-h-[50vh] w-full items-center justify-center"
    >
      <section className="w-full h-100 flex flex-col justify-center items-center  border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10">
         <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
          404
        </p>
        <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">
          {common.notFoundTitle}
        </h1>
        <p className="mb-8 text-sm leading-6 text-white/70 sm:text-base">
          {common.notFoundDescription}
        </p>
        <Link
          href={`/${locale}/search`}
          className="rounded-md w-40 bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {common.backToSearch}
        </Link>
      </section>
    </main>
  )
}