"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-6 py-20">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">An unexpected error occurred while loading this page.</p>
      <button className="rounded-md border px-4 py-2 text-sm" onClick={() => reset()}>Try again</button>
    </main>
  );
}
