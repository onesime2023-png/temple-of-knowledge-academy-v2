import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import StudentEditForm from "@/modules/learners/components/student-edit-form";

export const instant = false;

type StudentPageProps = {
  params: Promise<{ id: string }>;
};

export default async function StudentDetailsPage({
  params,
}: StudentPageProps) {
  await connection();

  const { id } = await params;
  const { supabase } = await requireAdmin();

  const { data: student, error } = await supabase
    .from("profiles")
    .select(`
      id,
      full_name,
      email,
      role,
      created_at,
      updated_at,
      phone,
      birth_date,
      address,
      city,
      english_level,
      training_program,
      enrollment_status
    `)
    .eq("id", id)
    .eq("role", "learner")
    .maybeSingle();

  if (error || !student) {
    notFound();
  }

  return (
    <main style={{ minHeight: "100vh", background: "#f4f6fa", padding: "32px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <header
          style={{
            background: "#10264b",
            color: "#fff",
            padding: "28px",
            borderRadius: "16px",
          }}
        >
          <p style={{ color: "#d8b45a", fontWeight: 700 }}>
            TEMPLE OF KNOWLEDGE ACADEMY
          </p>
          <h1 style={{ fontSize: "30px", margin: "12px 0" }}>
            Student Profile
          </h1>
          <p>Individual learner information.</p>
        </header>

        <section
          style={{
            background: "#fff",
            padding: "28px",
            borderRadius: "12px",
            marginTop: "24px",
          }}
        >
          <h2 style={{ color: "#10264b", marginBottom: "24px" }}>
            Account Information
          </h2>

          <div style={{ display: "grid", gap: "20px" }}>
            <div>
              <p style={{ color: "#64748b", fontSize: "13px" }}>Email address</p>
              <p style={{ color: "#10264b", fontWeight: 600 }}>
                {student.email || "Not provided"}
              </p>
            </div>

            <div>
              <p style={{ color: "#64748b", fontSize: "13px" }}>Account role</p>
              <p style={{ color: "#10264b", fontWeight: 600 }}>Learner</p>
            </div>

            <div>
              <p style={{ color: "#64748b", fontSize: "13px" }}>Registration date</p>
              <p style={{ color: "#10264b", fontWeight: 600 }}>
                {new Date(student.created_at).toLocaleDateString("en-GB")}
              </p>
            </div>

            <div>
              <p style={{ color: "#64748b", fontSize: "13px" }}>Last profile update</p>
              <p style={{ color: "#10264b", fontWeight: 600 }}>
                {new Date(student.updated_at).toLocaleDateString("en-GB")}
              </p>
            </div>

            <div>
              <p style={{ color: "#64748b", fontSize: "13px" }}>Student ID</p>
              <p style={{ color: "#64748b", fontSize: "13px", overflowWrap: "anywhere" }}>
                {student.id}
              </p>
            </div>
          </div>
        </section>

        <section
          style={{
            background: "#fff",
            padding: "28px",
            borderRadius: "12px",
            marginTop: "24px",
          }}
        >
          <h2 style={{ color: "#10264b", marginBottom: "24px" }}>
            Edit Student Information
          </h2>

          <StudentEditForm student={student} />
        </section>

        <footer style={{ marginTop: "28px" }}>
          <Link
            href="/admin/students"
            style={{ color: "#10264b", fontWeight: 600 }}
          >
            ← Back to Student Management
          </Link>
        </footer>
      </div>
    </main>
  );
}
