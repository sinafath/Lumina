"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/shared/i18n/dictionaries";

const DictionaryContext = createContext<{ locale: Locale; dictionary: Dictionary } | null>(null);

export function DictionaryProvider({
  value,
  children,
}: {
  value: { locale: Locale; dictionary: Dictionary };
  children: ReactNode;
}) {
  return <DictionaryContext.Provider value={value}>{children}</DictionaryContext.Provider>;
}

export function useDictionary() {
  const value = useContext(DictionaryContext);
  if (!value) throw new Error("useDictionary must be used inside DictionaryProvider");
  return value;
}