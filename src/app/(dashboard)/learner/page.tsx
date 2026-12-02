import { connection } from "next/server";
import { requireRole } from "@/lib/auth/require-role";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const instant = false;

export default async function LearnerPage() {
  await connection();
  const { user, profile } = await requireRole("learner");

  return (
    <RoleDashboard
      title="Espace apprenant"
      description="Retrouvez vos formations, vos cours, vos exercices, vos évaluations et votre progression."
      fullName={profile.full_name}
      email={user.email}
    />
  );
}
