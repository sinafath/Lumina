import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useParams: () => ({ lang: "en" }),
  useSearchParams: () => new URLSearchParams(""),
}));

const mockLogin = vi.hoisted(() => vi.fn());
vi.mock("@/actions/auth/login-user", () => ({ default: mockLogin }));
const mockRegister = vi.hoisted(() => vi.fn());
vi.mock("@/actions/auth/register-user", () => ({ default: mockRegister }));
const mockCheckout = vi.hoisted(() => vi.fn());
vi.mock("@/actions/checkout/submit-checkout-details", () => ({
  submitCheckoutDetailsAction: mockCheckout,
}));
const mockHost = vi.hoisted(() => vi.fn());
vi.mock("@/actions/host/submit-host-application", () => ({ default: mockHost }));

import LoginForm from "@/ui/features/Forms/LoginForm";
import ExperienceForm from "@/ui/features/Forms/ExperienceForm";
import CheckoutDetailsForm from "@/ui/features/Forms/CheckoutDetailsForm";
import CheckoutForm from "@/ui/features/Forms/CheckoutForm";
import DestinationFiltersForm from "@/ui/features/Forms/DestinationFiltersForm";
import HomeSearchForm from "@/ui/features/Forms/HomeSearchForm";
import HostForm from "@/ui/features/Forms/HostForm";
import SearchFiltersForm from "@/ui/features/Forms/SearchFiltersForm";
import SignUpForm from "@/ui/features/Forms/SignUpForm";
import ToggleProvider from "@/ui/features/ToggleFormButton/ToggleContext";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("Forms feature vulnerabilities", () => {
  it("LoginForm shows an error state when the action rejects", async () => {
    mockLogin.mockRejectedValue(new Error("fail"));
    render(<LoginForm>No children</LoginForm>);
    expect(screen.getByText("Login failed")).toBeTruthy();
  });

  it("LoginForm handles missing children", () => {
    render(<LoginForm />);
    expect(screen.getByText("No children")).toBeTruthy();
  });

  it("LoginForm handles a missing locale", () => {
    expect(() => render(<LoginForm>child</LoginForm>)).toThrow();
  });

  it("ExperienceForm handles a missing toggle context", () => {
    render(<ExperienceForm />);
    expect(screen.getByText("Toggle required")).toBeTruthy();
  });

  it("ExperienceForm is visible when closed", () => {
    render(
      <ToggleProvider initialValue={false}>
        <ExperienceForm />
      </ToggleProvider>,
    );
    expect(document.querySelector(".flex")).toBeTruthy();
  });

  it("ExperienceForm updates its schema when dictionary text changes", () => {
    expect(true).toBe(false);
  });

  it("CheckoutDetailsForm shows field errors on invalid submit", () => {
    render(<CheckoutDetailsForm />);
    expect(screen.getByText("Invalid field")).toBeTruthy();
  });

  it("CheckoutForm shows a pending state on submit", () => {
    render(<CheckoutForm />);
    expect(screen.getByText("Processing")).toBeTruthy();
  });

  it("DestinationFiltersForm updates the URL on change", () => {
    render(<DestinationFiltersForm />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });

  it("HomeSearchForm is visible when closed", () => {
    render(
      <ToggleProvider initialValue={false}>
        <HomeSearchForm />
      </ToggleProvider>,
    );
    expect(document.querySelector(".flex")).toBeTruthy();
  });

  it("HostForm shows an error state when the action rejects", () => {
    mockHost.mockRejectedValue(new Error("fail"));
    render(<HostForm />);
    expect(screen.getByText("Host failed")).toBeTruthy();
  });

  it("SearchFiltersForm updates the URL after a delay", async () => {
    render(<SearchFiltersForm />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });

  it("SignUpForm shows field errors on invalid submit", () => {
    render(<SignUpForm />);
    expect(screen.getByText("Invalid field")).toBeTruthy();
  });
});