import Link from "next/link";

type RoleDashboardProps = {
  title: string;
  description: string;
  fullName: string | null;
  email: string | undefined;
};

export default function RoleDashboard({
  title,
  description,
  fullName,
  email,
}: RoleDashboardProps) {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f6fa",
        padding: "32px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <header
          style={{
            background: "#10264b",
            color: "#ffffff",
            padding: "32px",
            borderRadius: "16px",
            marginBottom: "28px",
          }}
        >
          <p
            style={{
              color: "#d8b45a",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            TEMPLE OF KNOWLEDGE ACADEMY
          </p>

          <h1 style={{ fontSize: "32px", margin: "12px 0" }}>
            {title}
          </h1>

          <p style={{ color: "#e2e8f0" }}>
            Bienvenue, {fullName || email || "Utilisateur"}
          </p>
        </header>

        <section
          style={{
            background: "#ffffff",
            padding: "28px",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ color: "#10264b", marginBottom: "12px" }}>
            Bienvenue dans votre espace
          </h2>

          <p style={{ color: "#64748b", lineHeight: 1.7 }}>
            {description}
          </p>

          <p style={{ color: "#b38b35", marginTop: "20px" }}>
            Espace en cours de développement.
          </p>
        </section>

        <footer style={{ marginTop: "32px", textAlign: "center" }}>
          <Link href="/" style={{ color: "#10264b", fontWeight: 600 }}>
            Retour au site
          </Link>
        </footer>
      </div>
    </main>
  );
}
