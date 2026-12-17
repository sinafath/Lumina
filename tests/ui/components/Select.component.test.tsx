import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

import Select from "@/ui/components/Select/Select";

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

describe("Select component behavior", () => {
  it("renders the placeholder and items", () => {
    render(
      <FormWrapper defaultValues={{ color: "" }}>
        <Select
          name="color"
          placeholder="Pick a color"
          items={[
            { label: "Red", value: "red" },
            { label: "Blue", value: "blue" },
          ]}
        />
      </FormWrapper>,
    );
    expect(screen.getByText("Pick a color")).toBeTruthy();
    expect(screen.getByText("Red")).toBeTruthy();
    expect(screen.getByText("Blue")).toBeTruthy();
  });

  it("shows an error style when the field has an error", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { color: "" } });
      methods.setError("color", { type: "required", message: "Required" });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };
    render(
      <Wrapper>
        <Select
          name="color"
          placeholder="Pick"
          items={[{ label: "Red", value: "red" }]}
        />
      </Wrapper>,
    );
    const trigger = screen.getByRole("button");
    expect(trigger.className).toContain("border-red-500");
  });

  it("Selected value is displayed", async () => {
    render(
      <FormWrapper defaultValues={{ color: "" }}>
        <Select
          name="color"
          placeholder="Pick"
          items={[
            { label: "Red", value: "red" },
            { label: "Blue", value: "blue" },
          ]}
        />
      </FormWrapper>,
    );
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    const option = await screen.findByRole("option", { name: /Red/i });
    fireEvent.click(option);
    await waitFor(() =>
      expect(screen.getByRole("button").textContent).toContain("Red"),
    );
  });

  it("Default value is displayed", () => {
    render(
      <FormWrapper defaultValues={{ color: "red" }}>
        <Select
          name="color"
          placeholder="Pick"
          items={[
            { label: "Red", value: "red" },
            { label: "Blue", value: "blue" },
          ]}
        />
      </FormWrapper>,
    );
    expect(screen.getByRole("button").textContent).toContain("Red");
  });

  it("Error state is reflected through aria-invalid", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { color: "" } });
      methods.setError("color", { type: "required", message: "Required" });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };
    render(
      <Wrapper>
        <Select
          name="color"
          placeholder="Pick"
          items={[{ label: "Red", value: "red" }]}
        />
      </Wrapper>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-invalid", "true");
  });

  it("Disabled Select cannot be changed", async () => {
    render(
      <FormWrapper defaultValues={{ color: "red" }}>
        <Select
          name="color"
          placeholder="Pick"
          disabled
          items={[
            { label: "Red", value: "red" },
            { label: "Blue", value: "blue" },
          ]}
        />
      </FormWrapper>,
    );
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    await new Promise((r) => setTimeout(r, 100));
    expect(screen.getByRole("button").textContent).toContain("Red");
    expect(screen.getByRole("button")).toHaveAttribute("disabled");
  });
});