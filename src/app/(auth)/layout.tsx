export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/50 px-4 py-12">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
        <p className="mb-8 text-sm font-semibold tracking-wide">RANDA</p>
        {children}
      </div>
    </main>
  );
}
