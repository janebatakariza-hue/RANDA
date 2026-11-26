import Link from "next/link";

export default function UnauthorizedPage() {
  return <main className="mx-auto max-w-xl space-y-3 px-6 py-20"><h1 className="text-2xl font-semibold">Access unavailable</h1><p className="text-sm text-muted-foreground">Access checks will be connected to backend authorization in a later phase.</p><Link className="text-sm underline" href="/">Return to RANDA</Link></main>;
}
