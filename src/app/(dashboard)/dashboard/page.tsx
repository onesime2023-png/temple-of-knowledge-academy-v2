import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function DashboardRedirect() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !profile) {
    redirect("/");
  }

  switch (profile.role) {
    case "admin":
      redirect("/admin");
    case "teacher":
      redirect("/teacher");
    case "learner":
      redirect("/learner");
    default:
      redirect("/");
  }
}
