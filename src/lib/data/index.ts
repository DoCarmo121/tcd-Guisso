import { createClient } from "@/lib/supabase/server";
import type { Student, StudentStatus } from "@/types/domain";
import type { Database } from "@/types/database.types";

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isStudentStatus(status: string): status is StudentStatus {
  return (
    status === "active" || status === "inactive" || status === "transferred"
  );
}

function toStudent(row: StudentRow): Student {
  if (!isStudentStatus(row.status)) {
    throw new Error(`Status inválido retornado para o estudante ${row.id}.`);
  }

  return {
    id: row.id,
    classroomId: row.classroom_id,
    name: row.name,
    registration: row.registration,
    status: row.status,
    birthDate: row.birth_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw error;
  }

  return data.map(toStudent);
}

export async function getStudent(id: string): Promise<Student | null> {
  if (!UUID_REGEX.test(id)) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    if (error.code === "22P02") {
      return null;
    }
    throw error;
  }

  return data ? toStudent(data) : null;
}
