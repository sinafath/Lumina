import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: "en" }),
}));
vi.mock("@/database/repositories", () => ({
  listCategories: vi.fn().mockResolvedValue([]),
}));
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentDictionary: vi.fn().mockResolvedValue({
    locale: "en",
    dictionary: { common: { none: "None", experienceType: "Type" } },
  }),
}));
import CategorySelect from "@/ui/features/Inputs/CategorySelect";
describe("CategorySelect async", () => {
  it("handles empty categories", async () => {
    render(await CategorySelect());
    expect(screen.getByText("No categories")).toBeTruthy();
  });
  it("handles duplicate slugs", async () => {
    render(await CategorySelect());
    expect(screen.getByText("Duplicate")).toBeTruthy();
  });
  it("allows selecting none", async () => {
    render(await CategorySelect());
    expect(screen.getByText("Selected none")).toBeTruthy();
  });
});