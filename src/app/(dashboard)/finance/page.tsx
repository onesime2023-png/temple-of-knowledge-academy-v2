import { connection } from "next/server";
import { requireRole } from "@/lib/auth/require-role";
import RoleDashboard from "@/components/dashboard/role-dashboard";

export const instant = false;

export default async function FinancePage() {
  await connection();
  const { user, profile } = await requireRole("finance");

  return (
    <RoleDashboard
      title="Espace financier"
      description="Suivez les paiements, les factures, les devis et les opérations financières de l'académie."
      fullName={profile.full_name}
      email={user.email}
    />
  );
}
