import type { Metadata } from "next";

import "./[lang]/globals.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
        <a
          href="/"
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
        >
          Go home
        </a>
      </body>
    </html>
  );
}

export default GlobalNotFound;