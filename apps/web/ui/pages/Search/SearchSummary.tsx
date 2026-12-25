"use client";

import { cn } from "cn";
import { useSearchParams } from "next/navigation";

function formatGuests(count: number): string {
  if (count <= 0) return "";
  return `${count} ${count === 1 ? "guest" : "guests"}`;
}

function formatDate(value: string | null): string {
  if (!value) return "";
  try {
    return new Date(value).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });
  } catch {
    return value;
  }
}

export default function SearchSummary() {
  const searchParams = useSearchParams();

  const where = searchParams.getAll("where");
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const adults = Number(searchParams.get("a") ?? 0);
  const children = Number(searchParams.get("c") ?? 0);
  const guests = adults + children;

  const parts: string[] = [];
  if (where.length) parts.push(where.join(", "));
  const dateRange = [formatDate(from), formatDate(to)].filter(Boolean).join(" – ");
  if (dateRange) parts.push(dateRange);
  const guestText = formatGuests(guests);
  if (guestText) parts.push(guestText);

  return (
    <div className={cn("min-w-0  overflow-x-auto whitespace-nowrap me-3",
    parts.length && "flex-1")}>
      {parts.length ? parts.join(" · ") : "Search"}
    </div>
  );
}
