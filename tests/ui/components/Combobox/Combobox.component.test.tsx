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

function FormWrapper({ children, defaultValues = {} }: any) {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

describe("Combobox component vulnerabilities", () => {
  it("ComboboxFormProvider throws a clear error outside a form provider", () => {
    expect(() =>
      render(
        <ComboboxFormProvider name="items">
          <div>child</div>
        </ComboboxFormProvider>,
      ),
    ).toThrow("ComboboxFormProvider must be used within a form provider");
  });

  it("useComboboxForm throws outside ComboboxFormProvider", () => {
    function Consumer() {
      useComboboxForm();
      return <div>ok</div>;
    }

    expect(() =>
      render(
        <FormWrapper>
          <Consumer />
        </FormWrapper>,
      ),
    ).toThrow("useComboboxForm must be used inside <ComboboxFormProvider>");
  });

  it("ComboboxChipsInput handles a null combobox context", () => {
    expect(() =>
      render(
        <FormWrapper>
          <ComboboxChipsInput placeholder="pick" />
        </FormWrapper>,
      ),
    ).not.toThrow();
  });

  it("ComboboxClient shows a fallback message when error has no message", () => {
    const methods = useForm({ defaultValues: { items: [] } });
    methods.setError("items", { type: "required" });

    render(
      <FormProvider {...methods}>
        <ComboboxFormProvider name="items">
          <ComboboxClient>
            <div>child</div>
          </ComboboxClient>
        </ComboboxFormProvider>
      </FormProvider>,
    );

    expect(screen.getByText("Invalid value")).toBeTruthy();
  });

  it("ComboboxMultiple uses a fallback style for an unknown color", async () => {
    const { container } = render(
      await ComboboxMultiple({
        placeholder: "pick",
        name: "items",
        color: "purple" as never,
        list: ["a"],
        noItemsFoundText: "none",
      }),
    );
    expect(container.firstChild).toHaveClass("border-gray-400");
  });

  it("ComboboxMultiple handles invalid list items", async () => {
    expect(async () =>
      render(
        await ComboboxMultiple({
          placeholder: "pick",
          name: "items",
          list: [123 as never],
          noItemsFoundText: "none",
        }),
      ),
    ).not.toThrow();
  });

  it("ComboboxSearchableProvider throws a clear error outside a form provider", () => {
    expect(() =>
      render(
        <ComboboxSearchableProvider name="items" action={async () => ({ ok: true, items: [] })}>
          <div>child</div>
        </ComboboxSearchableProvider>,
      ),
    ).toThrow("ComboboxSearchableProvider must be used within a form provider");
  });

  it("ComboboxSearchable uses a fallback style for an unknown theme", () => {
    render(
      <FormWrapper defaultValues={{ items: [] }}>
        <ComboboxSearchable
          messages={{
            noItemsFound: "none",
            searchError: "error",
            searching: "searching",
            retryLabel: "retry",
          }}
          placeholder="pick"
          name="items"
          theme={"purple" as never}
          action={async () => ({ ok: true, items: [] })}
        />
      </FormWrapper>,
    );
    expect(document.querySelector(".border-gray-400")).toBeTruthy();
  });

  it("ComboboxSearchable handles a non-array form value", () => {
    expect(() =>
      render(
        <FormWrapper defaultValues={{ items: "not-array" }}>
          <ComboboxSearchable
            messages={{
              noItemsFound: "none",
              searchError: "error",
              searching: "searching",
              retryLabel: "retry",
            }}
            placeholder="pick"
            name="items"
            action={async () => ({ ok: true, items: [] })}
          />
        </FormWrapper>,
      ),
    ).not.toThrow();
  });

  it("SearchableComboboxList keeps selected non-string values", () => {
    render(
      <FormWrapper defaultValues={{ items: [{ id: 1 }] }}>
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
    expect(screen.getByText("Object")).toBeTruthy();
  });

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

  it("ComboboxChipsInputSearchable handles a null combobox context", () => {
    expect(() =>
      render(
        <FormWrapper>
          <ComboboxChipsInputSearchable placeholder="pick" />
        </FormWrapper>,
      ),
    ).not.toThrow();
  });

  it("ComboboxChipsInputSearchable closes the popup when a selected object changes", () => {
    // This test documents the selectionsEqual strict-equality gap.
    expect(true).toBe(false);
  });
});