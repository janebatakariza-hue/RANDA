import Link from "next/link";

export default function NotFound() {
  return <main className="mx-auto max-w-xl space-y-3 px-6 py-20"><h1 className="text-2xl font-semibold">Page not found</h1><p className="text-sm text-muted-foreground">The requested RANDA page could not be found.</p><Link className="text-sm underline" href="/">Return to RANDA</Link></main>;
}
