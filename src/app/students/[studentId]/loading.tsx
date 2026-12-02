export default function StudentDetailLoading(): React.JSX.Element {
  return (
    <section
      aria-label="Carregando detalhes do estudante"
      className="rounded-card border-border bg-surface mt-6 border p-5 shadow-sm sm:p-8"
      role="status"
    >
      <span className="sr-only">Carregando detalhes do estudante...</span>
      <div className="border-border border-b pb-6">
        <div className="rounded-control bg-neutral-bg h-4 w-36 animate-pulse" />
        <div className="rounded-control bg-neutral-bg mt-3 h-8 w-64 animate-pulse" />
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {Array.from({ length: 8 }, (_, index) => (
          <div aria-hidden="true" className="space-y-2" key={index}>
            <div className="rounded-control bg-neutral-bg h-4 w-28 animate-pulse" />
            <div className="rounded-control bg-neutral-bg h-5 w-44 animate-pulse" />
          </div>
        ))}
      </div>
    </section>
  );
}
