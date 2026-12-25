
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";
import Pagination from "@/ui/components/Pagination";

const mockGetCurrentDictionary = vi.hoisted(() => vi.fn());

vi.mock("@/ui/lib/i18n/dictionaries", () => ({
    getCurrentDictionary: mockGetCurrentDictionary,
}));

type PaginationData = Parameters<typeof Pagination>[0]["pagination"];

function makePagination(
    overrides: Partial<PaginationData> = {},
): PaginationData {
    return {
        page: 1,
        totalPages: 10,
        hasNextPage: true,
        hasPreviousPage: false,
        ...overrides,
    } as PaginationData;
}

async function renderPagination(
    pagination = makePagination(),
    searchParams: Record<string, string | string[] | undefined> = {},
) {
    const result = await Pagination({ pagination, searchParams });
    return render(result);
}

beforeEach(() => {
    mockGetCurrentDictionary.mockResolvedValue({
        locale: "en",
        dictionary: {
            pagination: {
                previous: "Previous",
                next: "Next",
            },
        },
    });
});

afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

describe("Pagination", () => {
    it("returns null when totalPages is 1 or less", async () => {
        const { container } = await renderPagination(
            makePagination({ totalPages: 1 }),
        );

        expect(container.firstChild).toBeNull();
        expect(mockGetCurrentDictionary).not.toHaveBeenCalled();
    });

    it("renders all pages when totalPages is 5 or fewer", async () => {
        await renderPagination(
            makePagination({ page: 3, totalPages: 5 }),
        );

        const nav = screen.getByRole("navigation", { name: "pagination" });

        for (let page = 1; page <= 5; page++) {
            expect(
                within(nav).getByRole("link", { name: String(page) }),
            ).toBeInTheDocument();
        }

        expect(nav.querySelectorAll('[data-slot="pagination-ellipsis"]'))
            .toHaveLength(0);
    });

    it("renders the initial page range with an ellipsis", async () => {
        await renderPagination(
            makePagination({ page: 2, totalPages: 10 }),
        );

        const nav = screen.getByRole("navigation", { name: "pagination" });

        for (const page of ["1", "2", "3", "4", "10"]) {
            expect(
                within(nav).getByRole("link", { name: page }),
            ).toBeInTheDocument();
        }

        expect(nav.querySelectorAll('[data-slot="pagination-ellipsis"]'))
            .toHaveLength(1);
    });

    it("renders the middle page range with two ellipses", async () => {
        await renderPagination(
            makePagination({ page: 5, totalPages: 10 }),
        );

        const nav = screen.getByRole("navigation", { name: "pagination" });

        for (const page of ["1", "4", "5", "6", "10"]) {
            expect(
                within(nav).getByRole("link", { name: page }),
            ).toBeInTheDocument();
        }

        expect(nav.querySelectorAll('[data-slot="pagination-ellipsis"]'))
            .toHaveLength(2);
    });

    it("renders the final page range with an ellipsis", async () => {
        await renderPagination(
            makePagination({ page: 9, totalPages: 10 }),
        );

        const nav = screen.getByRole("navigation", { name: "pagination" });

        for (const page of ["1", "7", "8", "9", "10"]) {
            expect(
                within(nav).getByRole("link", { name: page }),
            ).toBeInTheDocument();
        }

        expect(nav.querySelectorAll('[data-slot="pagination-ellipsis"]'))
            .toHaveLength(1);
    });

    it("marks the current page with aria-current=page", async () => {
        await renderPagination(
            makePagination({ page: 3, totalPages: 5 }),
        );

        expect(screen.getByRole("link", { name: "3" }))
            .toHaveAttribute("aria-current", "page");

        expect(screen.getByRole("link", { name: "2" }))
            .not.toHaveAttribute("aria-current", "page");
    });

    it("generates correct previous and next page URLs", async () => {
        await renderPagination(
            makePagination({ page: 3, totalPages: 10 }),
        );

        expect(
            screen.getByRole("link", { name: "Go to previous page" }),
        ).toHaveAttribute("href", "?page=2");

        expect(
            screen.getByRole("link", { name: "Go to next page" }),
        ).toHaveAttribute("href", "?page=4");
    });

    it("preserves existing search parameters", async () => {
        await renderPagination(
            makePagination({ page: 2 }),
            {
                search: "beach",
                region: "asia",
                page: "5",
            },
        );

        expect(
            screen.getByRole("link", { name: "Go to next page" }),
        ).toHaveAttribute(
            "href",
            "?search=beach&region=asia&page=3",
        );
    });

    it("preserves repeated query parameters", async () => {
        await renderPagination(
            makePagination({ page: 1 }),
            {
                category: ["beach", "mountain"],
            },
        );

        const href = screen
            .getByRole("link", { name: "Go to next page" })
            .getAttribute("href");

        const params = new URLSearchParams(href?.split("?")[1]);

        expect(params.getAll("category")).toEqual([
            "beach",
            "mountain",
        ]);
    });

    it("does not include undefined search parameters", async () => {
        await renderPagination(
            makePagination(),
            {
                search: undefined,
                region: "asia",
            },
        );

        expect(
            screen.getByRole("link", { name: "Go to next page" }),
        ).toHaveAttribute("href", "?region=asia&page=2");
    });

    it("uses Persian numerals for Persian locale", async () => {
        mockGetCurrentDictionary.mockResolvedValue({
            locale: "fa",
            dictionary: {
                pagination: {
                    previous: "قبلی",
                    next: "بعدی",
                },
            },
        });

        await renderPagination(
            makePagination({ page: 2, totalPages: 3 }),
        );

        expect(screen.getByRole("link", { name: "۲" }))
            .toHaveAttribute("aria-current", "page");

        expect(screen.getByRole("link", { name: "۱" }))
            .toBeInTheDocument();
    });

    it("uses English numerals for non-Persian locale", async () => {
        mockGetCurrentDictionary.mockResolvedValue({
            locale: "en",
            dictionary: {
                pagination: {
                    previous: "Previous",
                    next: "Next",
                },
            },
        });

        await renderPagination(
            makePagination({ page: 2, totalPages: 3 }),
        );

        expect(screen.getByRole("link", { name: "2" }))
            .toHaveAttribute("aria-current", "page");

        expect(screen.getByRole("link", { name: "1" }))
            .toBeInTheDocument();
    });
    
    it("disables the previous button on the first page", async () => {
        await renderPagination(
            makePagination({
                page: 1,
                hasPreviousPage: false,
            }),
        );

        expect(
            screen.getByRole("link", { name: "Go to previous page" }),
        ).toHaveAttribute("aria-disabled", "true");
    });

    it("disables the next button on the last page", async () => {
        await renderPagination(
            makePagination({
                page: 10,
                hasNextPage: false,
            }),
        );

        expect(
            screen.getByRole("link", { name: "Go to next page" }),
        ).toHaveAttribute("aria-disabled", "true");
    });
});
