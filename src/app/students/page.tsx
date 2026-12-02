import type { Metadata } from "next";
import { StudentCard } from "@/components/students/student-card";
import { listStudents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Estudantes",
};

export default async function StudentsPage(): Promise<React.JSX.Element> {
  const students = await listStudents();

  return (
    <main className="px-page mx-auto w-full max-w-6xl flex-1 py-10">
      <header className="mb-8">
        <p className="text-primary text-sm font-semibold tracking-wide">
          ACOMPANHAMENTO ESCOLAR
        </p>
        <h1 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Estudantes
        </h1>
        <p className="text-muted mt-3 max-w-2xl">
          Consulte os dados cadastrais e a situação de cada estudante.
        </p>
      </header>

      {students.length === 0 ? (
        <p
          className="rounded-card border-border bg-surface text-muted border p-6"
          role="status"
        >
          Nenhum estudante cadastrado no momento.
        </p>
      ) : (
        <section aria-label="Lista de estudantes">
          <p className="text-muted mb-4 text-sm">
            {students.length}{" "}
            {students.length === 1
              ? "estudante encontrado"
              : "estudantes encontrados"}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {students.map((student) => (
              <li key={student.id}>
                <StudentCard student={student} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
