import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

import Input from "@/ui/components/Input/Input";
import { Textarea, Inputs } from "@/ui/components/Input";

afterEach(() => cleanup());

function FormWrapper({
  children,
  defaultValues = {},
}: {
  children: React.ReactNode;
  defaultValues?: Record<string, string>;
}) {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
}

describe("Input component behavior", () => {
  it("renders an input bound to the form value", () => {
    render(
      <FormWrapper defaultValues={{ email: "hello" }}>
        <Input name="email" />
      </FormWrapper>,
    );
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "hello",
    );
  });

  it("shows the validation error message", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { email: "" } });
      methods.setError("email", { type: "required", message: "Email required" });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };
    render(
      <Wrapper>
        <Input name="email" />
      </Wrapper>,
    );
    expect(screen.getByText("Email required")).toBeTruthy();
  });

  it("shows a fallback message when the error has no message", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { email: "" } });
      methods.setError("email", { type: "required" });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };
    render(
      <Wrapper>
        <Input name="email" />
      </Wrapper>,
    );
    expect(screen.getByText("Invalid value")).toBeTruthy();
  });

  it("applies the black theme styles", () => {
    render(
      <FormWrapper defaultValues={{ email: "" }}>
        <Input name="email" theme="black" />
      </FormWrapper>,
    );
    expect(screen.getByRole("textbox")).toHaveClass("border-gray-800");
  });

  it("keeps an explicit value prop", () => {
    render(
      <FormWrapper defaultValues={{ email: "world" }}>
        <Input name="email" value="hello" />
      </FormWrapper>,
    );
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "hello",
    );
  });

  it("Textarea renders as a plain textarea when no name is given", () => {
    render(<Textarea data-testid="plain" />);
    const element = screen.getByTestId("plain");
    expect(element.tagName).toBe("TEXTAREA");
    expect(element.hasAttribute("aria-invalid")).toBe(false);
  });

  it("Inputs renders its children", () => {
    render(
      <Inputs>
        <span>child</span>
      </Inputs>,
    );
    expect(screen.getByText("child")).toBeTruthy();
  });
});
