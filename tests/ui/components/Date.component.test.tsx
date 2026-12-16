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

afterEach(() => cleanup());

describe("Date component vulnerabilities", () => {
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
});