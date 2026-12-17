import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach } from "vitest";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { CalendarDate } from "@internationalized/date";

import CalendarProvider, {
  useCalendar,
} from "@/ui/components/Date/CalendarProvider";
import CalendarSwitcher from "@/ui/components/Date/CalendarSwitcher";

vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: "en" }),
}));

import { DateProvider, useDate } from "@/ui/components/Date/DateProvider";

vi.mock("@/ui/lib/hooks/useDictionary", () => ({
  useDictionary: () => ({
    dictionary: {
      date: {
        gregory: "Gregorian",
        persian: "Persian",
      },
    },
  }),
}));

function CalendarConsumer() {
  const { calendar } = useCalendar();
  return <span data-testid="calendar">{calendar}</span>;
}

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
  




describe("CalendarProvider", () => {
  it("initializes Gregorian calendar for English locale", () => {
    render(
      <CalendarProvider locale="en">
        <CalendarConsumer />
      </CalendarProvider>,
    );

    expect(screen.getByTestId("calendar")).toHaveTextContent("gregory");
  });

  it("initializes Persian calendar for Persian locale", () => {
    render(
      <CalendarProvider locale="fa">
        <CalendarConsumer />
      </CalendarProvider>,
    );

    expect(screen.getByTestId("calendar")).toHaveTextContent("persian");
  });
});

describe("CalendarSwitcher", () => {
  it("switches from Gregorian to Persian calendar", async () => {

    render(
      <CalendarProvider locale="en">
        <CalendarSwitcher />
        <CalendarConsumer />
      </CalendarProvider>,
    );

    expect(screen.getByTestId("calendar")).toHaveTextContent("gregory");

    const user = userEvent.setup();
    await user.click(screen.getByRole("button"));

    expect(screen.getByTestId("calendar")).toHaveTextContent("persian");
  });

  it("switches back to Gregorian calendar", async () => {

    render(
      <CalendarProvider locale="fa">
        <CalendarSwitcher />
        <CalendarConsumer />
      </CalendarProvider>,
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole("button"));

    expect(screen.getByTestId("calendar")).toHaveTextContent("gregory");
  });
});

});
