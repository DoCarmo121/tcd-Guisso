export default function StudentsLoading(): React.JSX.Element {
  return (
    <main
      aria-label="Carregando estudantes"
      className="px-page mx-auto w-full max-w-6xl flex-1 py-10"
      role="status"
    >
      <span className="sr-only">Carregando estudantes...</span>
      <div className="rounded-control bg-neutral-bg h-8 w-56 animate-pulse" />
      <div className="rounded-control bg-neutral-bg mt-3 h-5 w-full max-w-md animate-pulse" />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <li
            aria-hidden="true"
            className="rounded-card border-border bg-surface h-36 animate-pulse border"
            key={index}
          />
        ))}
      </ul>
    </main>
  );
}
