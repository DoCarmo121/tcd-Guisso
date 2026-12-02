import Link from "next/link";

export default function NotFound(): React.JSX.Element {
  return (
    <main className="px-page mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-16 text-center">
      <p className="text-primary text-sm font-semibold tracking-wide">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-muted mt-3 max-w-md">
        O endereço não existe ou o estudante não está disponível.
      </p>
      <Link
        className="rounded-control text-primary focus-visible:ring-primary focus-visible:ring-offset-background mt-8 inline-flex min-h-10 items-center px-2 font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        href="/students"
      >
        Voltar à lista de estudantes
      </Link>
    </main>
  );
}
