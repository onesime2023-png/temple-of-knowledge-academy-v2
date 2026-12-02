import { connection } from "next/server";
import { requireRole } from "@/lib/auth/require-role";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const instant = false;

export default async function ParentPage() {
  await connection();
  const { user, profile } = await requireRole("parent");

  return (
    <RoleDashboard
      title="Espace parent"
      description="Suivez les inscriptions, les activités et la progression scolaire de vos enfants."
      fullName={profile.full_name}
      email={user.email}
    />
  );
}
