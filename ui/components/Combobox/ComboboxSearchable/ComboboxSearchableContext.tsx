"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useControllerForm } from "../../Form/FormAppContext";
import type { SearchItemsResult } from "./acctionType";
import { useAsyncList } from "react-aria-components";

export type ComboboxItemData = {
  name: string;
};

type ActionType = (query?: string) => Promise<SearchItemsResult>;
type Controller = ReturnType<typeof useControllerForm>;
type SearchList = ReturnType<typeof useAsyncList<ComboboxItemData>>;

type ComboboxSearchableValue = {
  controller: Controller;
  list: SearchList;
};

const ComboboxSearchableContext =
  createContext<ComboboxSearchableValue | null>(null);

type ComboboxFormProviderProps = {
  children: ReactNode;
  name: string;
  action: ActionType;
};

function ComboboxSearchableProvider({
  children,
  name,
  action,
}: ComboboxFormProviderProps) {
  const controller = useControllerForm(name);
  const initialSelectedKeys = Array.isArray(controller.field.value)
    ? controller.field.value.filter(
        (value): value is string => typeof value === "string",
      )
    : [];

  const list = useAsyncList<ComboboxItemData>({
    initialSelectedKeys,
    async load({ filterText }) {
      const result = await action(filterText);

      if (!result.ok) {
        throw new Error(result.error);
      }

      return {
        items: result.items.map((name) => ({ name })),
      };
    },
    
  });

  return (
    <ComboboxSearchableContext.Provider value={{ controller, list }}>
      {children}
    </ComboboxSearchableContext.Provider>
  );
}

function useComboboxSearchable() {
  const context = useContext(ComboboxSearchableContext);

  if (!context) {
    throw new Error(
      "useComboboxSearchable must be used inside <ComboboxSearchableProvider>",
    );
  }

  return context;
}

export {
  ComboboxSearchableProvider,
  useComboboxSearchable,
  type ActionType,
};
