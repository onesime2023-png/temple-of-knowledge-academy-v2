import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const roleDestinations: Record<string, string> = {
  admin: "/admin",
  teacher: "/teacher",
  learner: "/learner",
  student: "/learner",
  parent: "/parent",
  finance: "/finance",
  pedagogy: "/pedagogy",
};

export async function requireRole(expectedRole: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile?.role) {
    redirect("/login");
  }

  const actualRole =
    profile.role === "student" ? "learner" : profile.role;

  if (actualRole !== expectedRole) {
    redirect(roleDestinations[profile.role] || "/");
  }

  return { supabase, user, profile };
}
