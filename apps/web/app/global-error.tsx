"use client";

import { useEffect } from "react";

import "./[lang]/globals.css";

export function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-foreground">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        {error.digest ? (
          <p className="text-sm text-muted-foreground">Error ID: {error.digest}</p>
        ) : null}
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
          Try again
        </button>
      </body>
    </html>
  );
}

export default GlobalError;