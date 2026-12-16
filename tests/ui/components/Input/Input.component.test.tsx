import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

import Input from "@/ui/components/Input/Input";
import { Textarea, Inputs } from "@/ui/components/Input";

afterEach(() => cleanup());

function FormWrapper({ children, defaultValues = {}, errors = {} }: { children: React.ReactNode; defaultValues?: Record<string, string | number | boolean | null | undefined>; errors?: Record<string, { type: string; message?: string }> }) {
  const methods = useForm({ defaultValues });
  Object.keys(errors).forEach((key) => {
    methods.setError(key, errors[key]);
  });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

describe("Input component vulnerabilities", () => {
  it("Input throws a clear error outside a form provider", () => {
    expect(() => render(<Input name="email" />)).toThrow(
      "Input must be used within a form provider",
    );
  });

  it("Input requires a name instead of binding to input", () => {
    expect(() =>
      render(
        <FormWrapper>
          <Input />
        </FormWrapper>,
      ),
    ).toThrow("Input requires a name");
  });

  it("Input uses a fallback style for an unknown theme", () => {
    render(
      <FormWrapper defaultValues={{ email: "" }}>
        <Input name="email" theme={"purple" as never} />
      </FormWrapper>,
    );
    expect(screen.getByRole("textbox")).toHaveClass("border-gray-400");
  });

  it("Input shows a fallback message when error has no message", () => {
    render(
      <FormWrapper
        defaultValues={{ email: "" }}
        errors={{ email: { type: "required" } }}
      >
        <Input name="email" />
      </FormWrapper>,
    );
    expect(screen.getByText("Invalid value")).toBeTruthy();
  });

  it("Input keeps an explicit value prop", () => {
    render(
      <FormWrapper defaultValues={{ email: "world" }}>
        <Input name="email" value="hello" />
      </FormWrapper>,
    );
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "hello",
    );
  });

  it("Textarea with empty name renders as a plain textarea", () => {
    render(<Textarea name="" data-testid="plain" />);
    const element = screen.getByTestId("plain");
    expect(element.hasAttribute("aria-invalid")).toBe(false);
  });

  it("Textarea throws a clear error outside a form provider", () => {
    expect(() => render(<Textarea name="bio" />)).toThrow(
      "Textarea must be used within a form provider",
    );
  });

  it("Textarea shows a fallback message when error has no message", () => {
    render(
      <FormWrapper
        defaultValues={{ bio: "" }}
        errors={{ bio: { type: "required" } }}
      >
        <Textarea name="bio" />
      </FormWrapper>,
    );
    expect(screen.getByText("Invalid value")).toBeTruthy();
  });

  it("Inputs rejects invalid children", () => {
    expect(() => render(<Inputs>{123 as never}</Inputs>)).toThrow();
  });
});