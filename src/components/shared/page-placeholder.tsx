export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="space-y-6" aria-labelledby="page-title">
      <div className="space-y-1">
        <h1 id="page-title" className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="rounded-lg border border-dashed bg-card px-6 py-12 text-center text-sm text-muted-foreground">
        This page is a foundation placeholder and will be developed in a later phase.
      </div>
    </section>
  );
}
