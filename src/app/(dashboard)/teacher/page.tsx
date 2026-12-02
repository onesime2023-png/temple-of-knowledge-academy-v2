import { connection } from "next/server";
import { requireRole } from "@/lib/auth/require-role";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const instant = false;

export default async function TeacherPage() {
  await connection();
  const { user, profile } = await requireRole("teacher");

  return (
    <RoleDashboard
      title="Espace enseignant"
      description="Gérez vos cours, vos apprenants, vos évaluations et vos activités pédagogiques."
      fullName={profile.full_name}
      email={user.email}
    />
  );
}
