import { describe, expect, it, vi,afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { z } from "zod";

const mockReplace = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace, push: vi.fn() }),
  usePathname: () => "/search",
  useSearchParams: () => new URLSearchParams(""),
}));

import { useAppFormContext, useControllerForm } from "@/ui/components/Form/FormAppContext";
import FormUrl from "@/ui/components/Form/FormUrl";
import Submit from "@/ui/components/Form/Submit";
import { FormAction } from "@/ui/components/Form/FormAction";

const schema = z.object({ email: z.string().email() });

afterEach(() => cleanup());

describe("Form component vulnerabilities", () => {
  it("FormAction calls the action only once on rapid double submit", async () => {
    const action = vi.fn().mockResolvedValue({ success: false, error: "err" });

    render(
      <FormAction schema={schema} action={action} initialValues={{ email: "a@b.com" }}>
        <input name="email" />
        <button type="submit">Submit</button>
      </FormAction>,
    );

    const button = screen.getByText("Submit");
    fireEvent.click(button);
    fireEvent.click(button);

    await waitFor(() => expect(action).toHaveBeenCalledTimes(1));
  });

  it("FormAction clears serverError when a field changes", async () => {
    const action = vi.fn().mockResolvedValue({ success: false, error: "Server error" });

    render(
      <FormAction schema={schema} action={action} initialValues={{ email: "a@b.com" }}>
        <input name="email" />
        <button type="submit">Submit</button>
      </FormAction>,
    );

    fireEvent.click(screen.getByText("Submit"));
    expect(await screen.findByText("Server error")).toBeTruthy();

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "b@b.com" } });
    await waitFor(() => expect(screen.queryByText("Server error")).toBeNull());
  });

  it("useControllerForm throws a clear error outside a form provider", () => {
    function Consumer() {
      useControllerForm("email");
      return <div>ok</div>;
    }

    expect(() => render(<Consumer />)).toThrow(
      "useControllerForm must be used within a form provider",
    );
  });

  it("useAppFormContext error names FormAppProvider", () => {
    function Consumer() {
      useAppFormContext();
      return <div>ok</div>;
    }

    expect(() => render(<Consumer />)).toThrow(
      "useAppFormContext must be used inside <FormAppProvider>",
    );
  });

  it("FormUrl rejects invalid query params instead of falling back", () => {
    expect(() =>
      render(
        <FormUrl schema={z.object({ page: z.coerce.number() })}>
          <div>child</div>
        </FormUrl>,
      ),
    ).toThrow();
  });

  it("FormUrl updates the URL after a debounced change", async () => {
    mockReplace.mockClear();

    render(
      <FormUrl schema={schema} syncOnChange>
        <input name="email" />
      </FormUrl>,
    );

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "b@b.com" } });
    await waitFor(() => expect(mockReplace).toHaveBeenCalled(), { timeout: 500 });
  });

  it("FormUrl keeps a dirty field value when the URL changes", async () => {
    render(
      <FormUrl schema={schema} syncOnChange>
        <input name="email" />
      </FormUrl>,
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "dirty@b.com" } });
    // simulate URL change
    fireEvent.popState(window);
    expect(input.value).toBe("dirty@b.com");
  });

  it("Submit throws a clear error outside a form app provider", () => {
    expect(() => render(<Submit>Save</Submit>)).toThrow(
      "Submit must be used within a FormAppProvider",
    );
  });
});