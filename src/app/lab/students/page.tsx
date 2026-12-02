import { redirect } from "next/navigation";

export default function LegacyStudentsPage(): never {
  redirect("/students");
}
