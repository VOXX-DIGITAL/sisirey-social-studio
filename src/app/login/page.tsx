import { hasSupabaseEnv } from "@/lib/supabase/env";
import AuthForm from "@/components/auth-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ setup?: string }> }) {
  const params = await searchParams;
  return <AuthForm configured={hasSupabaseEnv()} showSetup={params.setup === "1"} />;
}
