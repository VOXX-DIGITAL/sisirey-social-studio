import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import Dashboard from "@/components/dashboard";

export default async function Home() {
  if (!hasSupabaseEnv()) redirect("/login?setup=1");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");

  return <Dashboard email={String(data.claims.email ?? "")} />;
}
