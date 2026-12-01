import Link from "next/link";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import StudentsList from "@/modules/learners/components/students-list";

export const instant = false;

export default async function StudentsPage() {
  await connection();

  const { supabase } = await requireAdmin();

  const { data: students, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, created_at, english_level, training_program, enrollment_status")
    .eq("role", "learner")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Unable to load students.");
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f4f6fa", padding: "32px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <header style={{ background: "#10264b", color: "#fff", padding: "28px", borderRadius: "16px" }}>
          <p style={{ color: "#d8b45a", fontWeight: 700 }}>
            TEMPLE OF KNOWLEDGE ACADEMY
          </p>
          <h1 style={{ fontSize: "30px", margin: "12px 0" }}>
            Student Management
          </h1>
          <p>Manage and consult registered learners.</p>
        </header>

        <section style={{ background: "#fff", padding: "24px", borderRadius: "12px", marginTop: "24px" }}>
          <h2 style={{ color: "#10264b", marginBottom: "18px" }}>
            Registered Students ({students?.length ?? 0})
          </h2>

          <StudentsList students={students ?? []} />
        </section>

        <footer style={{ marginTop: "28px" }}>
          <Link href="/admin" style={{ color: "#10264b", fontWeight: 600 }}>
            Back to Administration Dashboard
          </Link>
        </footer>
      </div>
    </main>
  );
}
