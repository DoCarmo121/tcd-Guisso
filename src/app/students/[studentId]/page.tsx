import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";
import type { StudentStatus } from "@/types/domain";

type StudentDetailPageProps = {
  params: Promise<{ studentId: string }>;
};

export const metadata: Metadata = {
  title: "Detalhes do estudante",
};

const STATUS_LABELS = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
} satisfies Record<StudentStatus, string>;

function formatDate(value: string | null, includeTime = false): string {
  if (value === null) {
    return "Não informada";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Não informada";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    includeTime
      ? { dateStyle: "long", timeStyle: "short", timeZone: "UTC" }
      : { dateStyle: "long", timeZone: "UTC" },
  ).format(parsed);
}

export default async function StudentDetailPage({
  params,
}: StudentDetailPageProps): Promise<React.JSX.Element> {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (student === null) {
    notFound();
  }

  const details = [
    { label: "Nome", value: student.name },
    { label: "Matrícula", value: student.registration },
    { label: "Situação", value: STATUS_LABELS[student.status] },
    { label: "Identificador", value: student.id },
    { label: "Turma", value: student.classroomId },
    { label: "Data de nascimento", value: formatDate(student.birthDate) },
    { label: "Cadastrado em", value: formatDate(student.createdAt, true) },
    { label: "Atualizado em", value: formatDate(student.updatedAt, true) },
  ];

  return (
    <main className="px-page mx-auto w-full max-w-4xl flex-1 py-10">
      <Link
        className="rounded-control text-primary focus-visible:ring-primary focus-visible:ring-offset-background inline-flex min-h-10 items-center text-sm font-semibold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        href="/students"
      >
        ← Voltar para estudantes
      </Link>
      <article className="rounded-card border-border bg-surface mt-6 border p-5 shadow-sm sm:p-8">
        <header className="border-border border-b pb-6">
          <p className="text-primary text-sm font-semibold tracking-wide uppercase">
            Detalhes do estudante
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight break-words sm:text-3xl">
            {student.name}
          </h1>
        </header>
        <dl className="grid gap-x-8 md:grid-cols-2">
          {details.map(({ label, value }) => (
            <div
              className="border-border border-b py-4 last:border-b-0 sm:even:border-b-0"
              key={label}
            >
              <dt className="text-muted text-sm font-medium">{label}</dt>
              <dd className="text-foreground mt-1 font-medium break-all">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </main>
  );
}
