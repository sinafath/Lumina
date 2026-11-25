"use client";

import NextLink from "next/link";
import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";

const SEARCH_PARAMS_KEYS = ["a", "c", "from", "to"] as const;

type LinkProps = ComponentProps<typeof NextLink>;

function Link({ href, children, ...props }: LinkProps) {
    const searchParams = useSearchParams();

    let updatedHref = href;

    if (searchParams) {
        const params = new URLSearchParams();
        for (const key of SEARCH_PARAMS_KEYS) {
            const val = searchParams.get(key);
            if (val) {
                params.set(key, val);
            }
        }
        const query = params.toString();
        if (query) {
            if (typeof href === "string") {
                updatedHref = `${href}?${query}`;
            } else if (typeof href === "object" && href !== null) {
                updatedHref = {
                    ...href,
                    query
                };
            }
        }
    }

    return (
        <NextLink href={updatedHref} {...props}>
            {children}
        </NextLink>
    );
}

export default Link;
