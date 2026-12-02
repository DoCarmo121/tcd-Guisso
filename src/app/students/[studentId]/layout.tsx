import Link from "next/link";
import type { ReactNode } from "react";

export default function StudentDetailLayout({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element {
  return (
    <main className="px-page mx-auto w-full max-w-4xl flex-1 py-10">
      <Link
        className="rounded-control text-primary focus-visible:ring-primary focus-visible:ring-offset-background inline-flex min-h-10 items-center text-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        href="/students"
      >
        ← Voltar para estudantes
      </Link>
      {children}
    </main>
  );
}
