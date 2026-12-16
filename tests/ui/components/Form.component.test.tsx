import { describe, expect, it, vi,afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { z } from "zod";

const mockReplace = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace, push: vi.fn() }),
  usePathname: () => "/search",
  useSearchParams: () => new URLSearchParams(""),
}));

import FormUrl from "@/ui/components/Form/FormUrl";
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



});