import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export const metadata: Metadata = {
  title: "Estudantes",
};

export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <>
      <header className="border-border bg-surface border-b">
        <div className="px-page mx-auto flex w-full max-w-6xl items-center justify-between gap-4 py-4">
          <Link
            className="rounded-control text-foreground focus-visible:ring-primary focus-visible:ring-offset-surface font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            href="/students"
          >
            Avaliação Atitudinal
          </Link>
          <ThemeToggle />
        </div>
      </header>
      {children}
    </>
  );
}
