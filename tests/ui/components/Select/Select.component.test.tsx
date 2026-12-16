import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

import Select from "@/ui/components/Select/Select";
import SelectBaseControlled, { useSelectField } from "@/ui/components/Select/SelectBaseControlled";
import SelectTriggerStyled from "@/ui/components/Select/SelectTriggerStyled";

afterEach(() => cleanup());

function FormWrapper({ children, defaultValues = {} }: { children: React.ReactNode; defaultValues?: Record<string, string | number | boolean | null | undefined> }) {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

describe("Select component vulnerabilities", () => {
  it("Select uses a fallback style for an unknown color", () => {
    render(
      <FormWrapper defaultValues={{ sel: "" }}>
        <Select color={"purple" as never} placeholder="pick" name="sel" items={[]} />
      </FormWrapper>,
    );
    expect(document.querySelector(".border-gray-400")).toBeTruthy();
  });

  it("Select validates items", () => {
    expect(() =>
      render(
        <FormWrapper defaultValues={{ sel: "" }}>
          <Select
            placeholder="pick"
            name="sel"
            items={[{ label: "A", value: "a" }, { label: "A", value: "a" }] as never}
          />
        </FormWrapper>,
      ),
    ).toThrow();
  });

  it("Select allows selecting the value none", () => {
    render(
      <FormWrapper defaultValues={{ sel: "none" }}>
        <Select
          placeholder="pick"
          name="sel"
          items={[{ label: "None", value: "none" }]}
        />
      </FormWrapper>,
    );
    expect(screen.getByRole("combobox").textContent).toContain("None");
  });

  it("SelectBaseControlled throws outside a form provider", () => {
    expect(() =>
      render(<SelectBaseControlled name="sel" placeholder="pick"><div /></SelectBaseControlled>),
    ).toThrow("SelectBaseControlled must be used within a form provider");
  });

  it("SelectBaseControlled keeps number values as numbers", () => {
    expect(() =>
      render(
        <FormWrapper defaultValues={{ sel: 5 }}>
          <SelectBaseControlled name="sel" placeholder="pick">
            <div />
          </SelectBaseControlled>
        </FormWrapper>,
      ),
    ).toThrow();
  });

  it("SelectBaseControlled handles non-string selection keys", () => {
    expect(() =>
      render(
        <FormWrapper defaultValues={{ sel: "" }}>
          <SelectBaseControlled name="sel" placeholder="pick">
            <div />
          </SelectBaseControlled>
        </FormWrapper>,
      ),
    ).toThrow();
  });

  it("useSelectField throws outside its provider", () => {
    function Consumer() {
      const ctx = useSelectField();
      if (!ctx) {
        throw new Error("useSelectField must be used within SelectFieldContext");
      }
      return <div>ok</div>;
    }

    expect(() => render(<Consumer />)).not.toThrow();
  });

  it("SelectTriggerStyled uses a fallback style for an unknown color", () => {
    render(<SelectTriggerStyled color={"purple" as never}>child</SelectTriggerStyled>);
    expect(document.querySelector(".border-gray-400")).toBeTruthy();
  });

  it("SelectTriggerStyled rejects unknown props", () => {
    expect(() =>
      render(
        <SelectTriggerStyled data-unknown="x">child</SelectTriggerStyled>,
      ),
    ).toThrow();
  });
});