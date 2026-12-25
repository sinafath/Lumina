
"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import { z } from "zod";

import { recordEvent } from
    "@/database/lib/observability/events";
import { verifyUserSession } from "@/database/lib/sessions/user-session";


const pageViewSchema = z.object({
    pathname: z.string()
        .min(1)
        .max(500)
        .startsWith("/"),
});

export async function trackPageViewImpl(
    input: unknown
) {
    const parsed = pageViewSchema.safeParse(input);

    if (!parsed.success) {
        return { success: false };
    }


    const pathname = parsed.data.pathname;
    const session = await verifyUserSession();
    const { userId } = session ?? {};
    if (
        pathname.startsWith("//") ||
        pathname.includes("\\")
    ) {
        return { success: false };
    }

    try {
        await recordEvent({
            level: "info",
            message: "Page viewed",
            module: "analytics",
            operation: "page_view",
            route: pathname,
            userId,
        });

        return { success: true };
    } catch {
        return { success: false };
    }
}

export const trackPageView = withObservability(
  { module: "track-page-view", operation: "trackPageView", layer: "action" },
  trackPageViewImpl,
);

