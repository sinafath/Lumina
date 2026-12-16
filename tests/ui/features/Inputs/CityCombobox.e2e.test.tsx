import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
vi.mock("next/navigation", () => ({
  useParams: () => ({ lang: "en" }),
}));
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentDictionary: vi.fn().mockResolvedValue({
    dictionary: { common: { citySearchFailure: "fail", noCitiesFound: "none", searching: "searching", tryAgain: "retry" } },
  }),
}));
vi.mock("@/actions/searchCities", () => ({
  searchCities: vi.fn().mockRejectedValue(new Error("fail")),
}));
import CityCombobox from "@/ui/features/Inputs/CityCombobox";
describe("CityCombobox async", () => {
  it("handles a rejected search", async () => {
    render(await CityCombobox({ placeholder: "pick", name: "city" }));
    expect(screen.getByText("Search failed")).toBeTruthy();
  });
  it("requires a name", async () => {
    expect(async () => render(await CityCombobox({ placeholder: "pick" } as never))).toThrow();
  });
});