"use client";

import { useEffect } from "react";
import Link from "@/components/ui/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";

/**
 * Route-level fallback. Without it, any uncaught client error (e.g. a page whose
 * live data the backend couldn't serve) replaced the whole document with Next's
 * bare "Application error". This keeps the root layout -- providers, sign-in,
 * header -- alive and offers a retry.
 */
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[RouteError]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="container mx-auto px-4 py-24 max-w-lg text-center space-y-4">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">This page couldn&apos;t load</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Some live data is temporarily unavailable. Articles, the wiki and sign-in still work.
        </p>
        <div className="flex justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Button variant="outline" asChild>
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
