import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { z } from "zod";
import { FormAction, type ActionResult } from "@/ui/components/Form/FormAction";
import type { UseFormReturn } from "react-hook-form";
import { useAppFormContext } from "@/ui/components/Form/FormAppContext";
import Input from "@/ui/components/Input/Input";

const schema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});
type Values = z.infer<typeof schema>;

function ServerError() {
  const { serverError } = useAppFormContext();
  return serverError ? <p role="alert">{serverError}</p> : null;
}

function TestForm({
  action,
  onSuccess,
  initialValues,
}: {
  action: (v: Values) => Promise<ActionResult<unknown>>;
  onSuccess?: (data?: unknown, form?: UseFormReturn<Values>) => void;
  initialValues?: Partial<Values>;
}) {
  return (
    <FormAction
      schema={schema}
      action={action}
      onSuccess={onSuccess}
      initialValues={initialValues ?? { email: "", password: "" }}
    >
      <Input name="email" aria-label="Email" />
      <Input name="password" aria-label="Password" type="password" />
      <button type="submit">Submit</button>
      <ServerError />
    </FormAction>
  );
}

const fillValid = () => {
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@b.com" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "secret12" } });
};

afterEach(cleanup);

describe("FormAction", () => {
  it("shows client field error on invalid submit and skips action", async () => {
    const action = vi.fn().mockResolvedValue({ success: true });
    render(<TestForm action={action} />);
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    const input = screen.getByLabelText("Email");
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(action).not.toHaveBeenCalled();
  });

  it("clears client field error once value becomes valid", async () => {
    const action = vi.fn().mockResolvedValue({ success: true });
    render(<TestForm action={action} />);
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(await screen.findByText("Email is required")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@b.com" } });
    fireEvent.blur(screen.getByLabelText("Email"));

    await waitFor(() => expect(screen.queryByText("Email is required")).not.toBeInTheDocument());
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "false");
  });

  it("renders server field error from action.fieldErrors", async () => {
    const action = vi.fn().mockResolvedValue({
      success: false,
      error: "Invalid input",
      fieldErrors: { email: ["Email already taken"] },
    });
    render(<TestForm action={action} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByText("Email already taken")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("renders server field errors for multiple fields", async () => {
    const action = vi.fn().mockResolvedValue({
      success: false,
      error: "Invalid input",
      fieldErrors: { email: ["Bad email"], password: ["Bad password"] },
    });
    render(<TestForm action={action} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByText("Bad email")).toBeInTheDocument();
    expect(screen.getByText("Bad password")).toBeInTheDocument();
  });

  it("renders top-level server error", async () => {
    const action = vi.fn().mockResolvedValue({ success: false, error: "Bad credentials" });
    render(<TestForm action={action} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Bad credentials");
  });

  it("clears server error when a field value changes", async () => {
    const action = vi.fn().mockResolvedValue({ success: false, error: "Bad credentials" });
    render(<TestForm action={action} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Bad credentials");

    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@b.comx" } });
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
  });

  it("calls onSuccess with data and form on success", async () => {
    const onSuccess = vi.fn();
    const action = vi.fn().mockResolvedValue({ success: true, data: { id: 1 } });
    render(<TestForm action={action} onSuccess={onSuccess} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    const [data, form] = onSuccess.mock.calls[0];
    expect(data).toEqual({ id: 1 });
    expect(form).toHaveProperty("setError");
  });

  it("does not call onSuccess on failure", async () => {
    const onSuccess = vi.fn();
    const action = vi.fn().mockResolvedValue({ success: false, error: "nope" });
    render(<TestForm action={action} onSuccess={onSuccess} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    await waitFor(() => expect(action).toHaveBeenCalled());
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it("calls action with parsed (trimmed) values", async () => {
    const action = vi.fn().mockResolvedValue({ success: true });
    render(<TestForm action={action} />);
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "  a@b.com  " } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "secret12" } });
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    await waitFor(() => expect(action).toHaveBeenCalled());
    expect(action).toHaveBeenCalledWith({ email: "a@b.com", password: "secret12" });
  });

  it("converts thrown errors into a server error", async () => {
    const action = vi.fn().mockRejectedValue(new Error("Network down"));
    render(<TestForm action={action} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Network down");

    const action2 = vi.fn().mockRejectedValue("boom");
    // reuse not possible; render new
    cleanup();
    render(<TestForm action={action2} />);
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong");
  });

  it("populates initial values", () => {
    const action = vi.fn().mockResolvedValue({ success: true });
    render(<TestForm action={action} initialValues={{ email: "seed@b.com", password: "secret12" }} />);
    expect(screen.getByLabelText("Email")).toHaveValue("seed@b.com");
    expect(screen.getByLabelText("Password")).toHaveValue("secret12");
  });

  it("exposes FormAppContext to children", () => {
    const action = vi.fn().mockResolvedValue({ success: true });
    function Probe() {
      const ctx = useAppFormContext();
      return <span data-testid="probe">{String(ctx.isPending)}-{ctx.serverError ?? "none"}</span>;
    }
    render(
      <FormAction schema={schema} action={action}>
        <Probe />
      </FormAction>,
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("false-none");
  });
});
