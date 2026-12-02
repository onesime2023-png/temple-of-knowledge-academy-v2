import { connection } from "next/server";
import { requireRole } from "@/lib/auth/require-role";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const instant = false;

export default async function PedagogyPage() {
  await connection();
  const { user, profile } = await requireRole("pedagogy");

  return (
    <RoleDashboard
      title="Espace pédagogique"
      description="Coordonnez les programmes, les enseignants, les formations et le suivi pédagogique."
      fullName={profile.full_name}
      email={user.email}
    />
  );
}
