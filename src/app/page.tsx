import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Choir management system</p>
      <h1 className="text-4xl font-semibold tracking-tight">RANDA</h1>
      <p className="max-w-xl text-muted-foreground">The frontend foundation is ready for incremental development. Choose a prepared area to view its Phase 1 placeholder.</p>
      <div className="flex flex-wrap gap-3 text-sm underline underline-offset-4">
        <Link href="/login">Authentication</Link>
        <Link href="/dashboard">Choir workspace</Link>
        <Link href="/admin/dashboard">Super Admin workspace</Link>
      </div>
    </main>
  );
}
