"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useControllerForm } from "../Form/FormAppContext";

type ComboboxSearchableValue = ReturnType<typeof useControllerForm>;

const ComboboxSearchableContext = createContext<ComboboxSearchableValue | null>(null);

type ComboboxFormProviderProps = {
  children: ReactNode;
  name: string;
};

function ComboboxSearchableProvider({
  children,
  name,
}: ComboboxFormProviderProps) {
  const controller = useControllerForm(name);

  return (
    <ComboboxSearchableContext.Provider value={controller}>
      {children}
    </ComboboxSearchableContext.Provider>
  );
}

function useComboboxSearchable() {
  const context = useContext(ComboboxSearchableContext);

  if (!context) {
    throw new Error("useComboboxSearchable must be used inside <ComboboxFormProvider>");
  }

  return context;
}

export { ComboboxSearchableProvider, useComboboxSearchable };
