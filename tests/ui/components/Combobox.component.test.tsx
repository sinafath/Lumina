import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(""),
}));

import { ComboboxFormProvider, useComboboxForm } from "@/ui/components/Combobox/ComboboxFormContext";
import ComboboxClient from "@/ui/components/Combobox/ComboboxClient";
import ComboboxMultiple from "@/ui/components/Combobox/Combobox";
import { ComboboxSearchableProvider } from "@/ui/components/Combobox/ComboboxSearchable/ComboboxSearchableContext";
import ComboboxSearchable from "@/ui/components/Combobox/ComboboxSearchable/ComboboxSearchable";
import SearchableComboboxList from "@/ui/components/Combobox/ComboboxSearchable/SearchableComboboxList";
import ComboboxChipsInput from "@/ui/components/Combobox/ComboboxChipsInput";
import ComboboxChipsInputSearchable from "@/ui/components/Combobox/ComboboxSearchable/ComboboxChipsInputSearchable";

afterEach(() => cleanup());

function FormWrapper({ children, defaultValues = {} }: { children: React.ReactNode; defaultValues?: Record<string, string | number | boolean | null | undefined | (string | number)[]> }) {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

describe("Combobox component vulnerabilities", () => {
  it("SearchableComboboxList capitalizes selected value labels", () => {
    render(
      <FormWrapper defaultValues={{ items: ["apple"] }}>
        <ComboboxSearchableProvider
          name="items"
          action={async () => ({ ok: true, items: [] })}
        >
          <SearchableComboboxList
            noItemsFound="none"
            searchError="error"
            searching="searching"
            retryLabel="retry"
          />
        </ComboboxSearchableProvider>
      </FormWrapper>,
    );
    expect(screen.getByText("Apple")).toBeTruthy();
  });


});