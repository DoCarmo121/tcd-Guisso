import Link from "next/link";
import type { Student, StudentStatus } from "@/types/domain";

const STATUS_LABELS = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
} satisfies Record<StudentStatus, string>;

const STATUS_STYLES = {
  active: "bg-success-bg text-success-text",
  inactive: "bg-neutral-bg text-neutral-text",
  transferred: "bg-warning-bg text-warning-text",
} satisfies Record<StudentStatus, string>;

function formatBirthDate(birthDate: string | null): string {
  if (birthDate === null) {
    return "Não informada";
  }

  const parsed = new Date(birthDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Não informada";
  }

  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(parsed);
}

export type StudentCardProps = {
  student: Student;
};

export function StudentCard({ student }: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABELS[student.status];

  return (
    <Link
      aria-label={`Ver detalhes de ${student.name}`}
      className="group rounded-card focus-visible:ring-primary focus-visible:ring-offset-background block h-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      href={`/students/${student.id}`}
    >
      <article className="rounded-card border-border bg-surface h-full border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-muted text-xs font-medium tracking-wide uppercase">
              Matrícula {student.registration}
            </p>
            <h2 className="text-foreground group-hover:text-primary mt-2 truncate text-lg font-semibold">
              {student.name}
            </h2>
          </div>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[student.status]}`}
          >
            {statusLabel}
          </span>
        </header>

        <dl className="border-border mt-5 border-t pt-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Nascimento</dt>
            <dd className="text-foreground text-right font-medium">
              {formatBirthDate(student.birthDate)}
            </dd>
          </div>
        </dl>
      </article>
    </Link>
  );
}
