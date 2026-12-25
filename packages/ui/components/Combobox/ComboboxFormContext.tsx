"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useControllerForm } from "../Form/FormAppContext";

type ComboboxFormValue = ReturnType<typeof useControllerForm>;

const ComboboxFormContext = createContext<ComboboxFormValue | null>(null);

type ComboboxFormProviderProps = {
  children: ReactNode;
  name: string;
};

function ComboboxFormProvider({
  children,
  name,
}: ComboboxFormProviderProps) {
  const controller = useControllerForm(name);

  return (
    <ComboboxFormContext.Provider value={controller}>
      {children}
    </ComboboxFormContext.Provider>
  );
}

function useComboboxForm() {
  const context = useContext(ComboboxFormContext);

  if (!context) {
    throw new Error("useComboboxForm must be used inside <ComboboxFormProvider>");
  }

  return context;
}

export { ComboboxFormProvider, useComboboxForm };
