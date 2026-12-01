import Link from "next/link";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth/require-admin";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const { user, profile } = await requireAdmin();

  return (
    <main style={{ minHeight: "100vh", background: "#f4f6fa", padding: "32px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <header style={{ background: "#10264b", color: "#ffffff", padding: "32px", borderRadius: "16px", marginBottom: "28px" }}>
          <p style={{ color: "#d8b45a", fontWeight: 700, letterSpacing: "2px" }}>
            TEMPLE OF KNOWLEDGE ACADEMY
          </p>
          <h1 style={{ fontSize: "32px", margin: "12px 0" }}>
            Administration Dashboard
          </h1>
          <p style={{ color: "#e2e8f0" }}>
            Welcome, {profile.full_name || user.email}
          </p>
          <p style={{ color: "#d8b45a", marginTop: "8px" }}>
            Administrator
          </p>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
          {[
            { title: "Students", description: "Manage learner accounts." },
            { title: "Courses", description: "Manage training programmes." },
            { title: "Payments", description: "Monitor student payments." },
            { title: "Assessments", description: "Manage tests and evaluations." },
            { title: "Certificates", description: "Manage learner certificates." },
            { title: "Website Settings", description: "Manage website content and appearance." },
          ].map((item) => (
            <article key={item.title} style={{ background: "#ffffff", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
              <h2 style={{ color: "#10264b", fontSize: "19px", marginBottom: "10px" }}>
                {item.title}
              </h2>
              <p style={{ color: "#64748b", lineHeight: 1.6 }}>
                {item.description}
              </p>
              {item.title === "Students" ? (
                <Link
                  href="/admin/students"
                  style={{ color: "#b38b35", fontSize: "13px", fontWeight: 700, display: "inline-block", marginTop: "14px" }}
                >
                  Manage students →
                </Link>
              ) : (
                <p style={{ color: "#b38b35", fontSize: "13px", marginTop: "14px" }}>
                  Coming soon
                </p>
              )}
            </article>
          ))}
        </section>

        <footer style={{ marginTop: "32px", textAlign: "center" }}>
          <Link href="/" style={{ color: "#10264b", fontWeight: 600 }}>
            Back to website
          </Link>
        </footer>
      </div>
    </main>
  );
}
