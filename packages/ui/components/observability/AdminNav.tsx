"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";

type AdminNavProps = {
  lang: string;
};

function AdminNav({ lang }: AdminNavProps) {
  const pathname = usePathname();
  const {
    dictionary: {
      admin: { nav },
    },
  } = useDictionary();

  const base = `/${lang}/admin/observability`;
  const items = [
    { key: "overview", label: nav.overview, href: base },
    { key: "logs", label: nav.logs, href: `${base}/logs` },
    { key: "errors", label: nav.errors, href: `${base}/errors` },
    { key: "requests", label: nav.requests, href: `${base}/requests` },
    { key: "pages", label: nav.pages, href: `${base}/pages` },
    { key: "traces", label: nav.traces, href: `${base}/traces` },
  ] as const;

  return (
    <nav aria-label={nav.overview} className="flex flex-col gap-1">
      {items.map(({ key, label, href }) => {
        const isActive =
          key === "overview"
            ? pathname === base || pathname === `${base}/`
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={key}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-md px-3 py-2 text-sm text-gray-200 transition-colors hover:bg-gray-800 hover:text-white",
              isActive &&
                "bg-primary-200/15 font-medium text-primary-200 hover:bg-primary-200/20 hover:text-primary-200",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default AdminNav;
