import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import React from "react";

let capturedImageProps: { alt?: string; placeholder?: string } | null = null;
vi.mock("next/image", () => ({
  default: (props: { alt?: string; placeholder?: string }) => {
    capturedImageProps = props;
    return <img alt={props.alt} />;
  },
}));

import Image from "@/ui/components/Image/Image";
import imageLoader from "@/ui/lib/image-loder";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  capturedImageProps = null;
});

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("Image component vulnerabilities", () => {
  it("falls back when thumbnail fetch fails", async () => {
    process.env.NEXT_PUBLIC_STORAGE_CDN_URL = "https://cdn.example";
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 404, statusText: "Not Found" });
    vi.stubGlobal("fetch", fetchMock);

    let threw = false;
    try {
      render(
        await Image({
          src: "uploads/12345678-1234-1234-1234-123456789abc",
          alt: "photo",
          width: 10,
          height: 10,
        } as never),
      );
    } catch {
      threw = true;
    }
    expect(threw).toBe(false);
  });

  it("handles a network error", async () => {
    process.env.NEXT_PUBLIC_STORAGE_CDN_URL = "https://cdn.example";
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));

    let threw = false;
    try {
      render(
        await Image({
          src: "uploads/12345678-1234-1234-1234-123456789abc",
          alt: "photo",
          width: 10,
          height: 10,
        } as never),
      );
    } catch {
      threw = true;
    }
    expect(threw).toBe(false);
  });

  it("handles a missing alt", async () => {
    await expect(async () =>
      render(await Image({ src: undefined, width: 10, height: 10 } as never)),
    ).rejects.toThrow();
  });

  it("keeps a stable layout without dimensions", async () => {
    const { container } = render(
      await Image({ src: undefined, alt: "photo" } as never),
    );
    expect((container.firstChild as HTMLElement).style.aspectRatio).not.toBe(
      undefined,
    );
  });

  it("handles a malformed src", async () => {
    await expect(async () =>
      render(
        await Image({ src: "not-a-path", alt: "photo", width: 10, height: 10 } as never),
      ),
    ).rejects.toThrow();
  });

  it("uses blur placeholder only with a thumbnail", async () => {
    process.env.NEXT_PUBLIC_STORAGE_CDN_URL = "https://cdn.example";
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 404, statusText: "Not Found" }),
    );

    render(
      await Image({
        src: "not-a-path",
        alt: "photo",
        width: 10,
        height: 10,
      } as never),
    );
    expect(capturedImageProps?.placeholder).toBe("blur");
  });

  it("imageLoader returns a usable URL without env", () => {
    const old = process.env.NEXT_PUBLIC_STORAGE_CDN_URL;
    delete process.env.NEXT_PUBLIC_STORAGE_CDN_URL;
    const url = imageLoader({ src: "x", width: 10 });
    expect(url).not.toContain("undefined");
    process.env.NEXT_PUBLIC_STORAGE_CDN_URL = old;
  });

  it("handles an invalid sizes value", async () => {
    await expect(async () =>
      render(
        await Image({
          src: undefined,
          alt: "photo",
          sizes: "bad" as never,
        } as never),
      ),
    ).rejects.toThrow();
  });
});