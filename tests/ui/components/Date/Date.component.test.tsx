import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { CalendarDate } from "@internationalized/date";

vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: "en" }),
}));

import CalendarProvider from "@/ui/components/Date/CalendarProvider";
import { DateProvider, useDate } from "@/ui/components/Date/DateProvider";
import { DateRangeDisplay } from "@/ui/components/Date/DateRangeDisplay";
import CalendarSwitcher from "@/ui/components/Date/CalendarSwitcher";
import RangeDateField from "@/ui/components/Date/RangeDateField";

afterEach(() => cleanup());

describe("Date component vulnerabilities", () => {
  it("CalendarProvider handles an unknown locale without crashing", () => {
    expect(() =>
      render(
        <CalendarProvider locale={"xx" as never}>
          <div>child</div>
        </CalendarProvider>,
      ),
    ).not.toThrow();
  });

  it("DateProvider throws a clear error outside a form provider", () => {
    expect(() => render(<DateProvider><div>child</div></DateProvider>)).toThrow(
      "DateProvider must be used within a form provider",
    );
  });

  it("DateProvider resets pendingStart when the range changes", async () => {
    const start = new CalendarDate(2025, 1, 1);
    const end = new CalendarDate(2025, 1, 5);

    function Consumer() {
      const { pendingStart, setPendingStart, onChange } = useDate();
      return (
        <>
          <button type="button" onClick={() => setPendingStart(start)}>
            set pending
          </button>
          <button type="button" onClick={() => onChange({ start, end })}>
            change range
          </button>
          <span data-testid="pending">{String(pendingStart)}</span>
        </>
      );
    }

    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { dateRange: undefined } });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };

    render(
      <Wrapper>
        <DateProvider>
          <Consumer />
        </DateProvider>
      </Wrapper>,
    );

    fireEvent.click(screen.getByText("set pending"));
    expect(screen.getByTestId("pending").textContent).not.toBe("null");

    fireEvent.click(screen.getByText("change range"));
    expect(screen.getByTestId("pending").textContent).toBe("null");
  });

  it("DateRangeDisplay shows safe fallback text for a partial range", () => {
    const start = new CalendarDate(2025, 1, 1);

    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { dateRange: { start } } });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };

    render(
      <Wrapper>
        <CalendarProvider locale="en">
          <DateProvider>
            <DateRangeDisplay>placeholder</DateRangeDisplay>
          </DateProvider>
        </CalendarProvider>
      </Wrapper>,
    );

    expect(screen.getByText("Select dates")).toBeTruthy();
  });

  it("CalendarSwitcher switches calendar and label on click", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({ defaultValues: { dateRange: undefined } });
      return <FormProvider {...methods}>{children}</FormProvider>;
    };

    render(
      <Wrapper>
        <CalendarProvider locale="en">
          <CalendarSwitcher />
        </CalendarProvider>
      </Wrapper>,
    );

    const button = screen.getByRole("button");
    const initial = button.textContent;
    fireEvent.click(button);
    expect(button.textContent).not.toBe(initial);
  });

  it("RangeDateField shows a fallback when error has no message", () => {
    const Wrapper = ({ children }: { children: React.ReactNode }) => {
      const methods = useForm({
        defaultValues: { dateRange: undefined },
      });
      methods.formState.errors.dateRange = { type: "required" } as never;
      return <FormProvider {...methods}>{children}</FormProvider>;
    };

    render(
      <Wrapper>
        <RangeDateField color="black">child</RangeDateField>
      </Wrapper>,
    );

    expect(screen.getByText("Invalid date range")).toBeTruthy();
  });
});