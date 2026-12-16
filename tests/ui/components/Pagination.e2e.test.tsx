import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

const mockGetCurrentDictionary = vi.fn();
vi.mock("@/ui/lib/i18n/dictionaries", () => ({
  getCurrentDictionary: mockGetCurrentDictionary,
}));

import { Pagination } from "@/ui/components/Pagination";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function paginationProps(overrides: { pagination?: Partial<{ page: number; totalPages: number; hasNextPage: boolean; hasPreviousPage: boolean }>; searchParams?: Record<string, string | string[] | undefined> } = {}) {
  return {
    pagination: {
      page: 1,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: false,
      ...overrides.pagination,
    },
    searchParams: overrides.searchParams ?? {},
  };
}

describe("Pagination component vulnerabilities", () => {
  it("renders a disabled state instead of null for one page", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(await Pagination(paginationProps({ pagination: { totalPages: 1 } })));

    expect(screen.getByRole("navigation")).toBeTruthy();
  });

  it("clamps an out-of-range current page", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(
      await Pagination(
        paginationProps({ pagination: { page: 10, totalPages: 3 } }),
      ),
    );

    expect(screen.getByText("10")).toBeTruthy();
  });

  it("shows a fallback for zero pages", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(
      await Pagination(
        paginationProps({ pagination: { page: 1, totalPages: 0 } }),
      ),
    );

    expect(screen.getByText("No pages")).toBeTruthy();
  });

  it("omits empty search params", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(
      await Pagination(
        paginationProps({ searchParams: { q: "" } }),
      ),
    );

    const link = screen.getAllByRole("link")[0];
    expect(link.getAttribute("href")).toBe("?page=1");
  });

  it("keeps an existing page param", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(
      await Pagination(
        paginationProps({
          pagination: { page: 1 },
          searchParams: { page: "2" },
        }),
      ),
    );

    const link = screen.getAllByRole("link")[0];
    expect(link.getAttribute("href")).toBe("?page=2");
  });

  it("converts numerals for fa-IR locale", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "fa-IR",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(await Pagination(paginationProps()));

    expect(screen.getByText("۱")).toBeTruthy();
  });

  it("disables previous and next navigation", async () => {
    mockGetCurrentDictionary.mockResolvedValue({
      locale: "en",
      dictionary: { pagination: { previous: "Prev", next: "Next" } },
    });

    render(
      await Pagination(
        paginationProps({ pagination: { hasPreviousPage: false } }),
      ),
    );

    const previous = screen.getByText("Prev").closest("a") as HTMLAnchorElement;
    expect(previous.tabIndex).toBe(-1);
  });
});