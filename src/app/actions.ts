"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string };

function readCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !email.includes("@")) return { error: "Enter a valid email address." } as const;
  if (password.length < 8) return { error: "Use a password with at least 8 characters." } as const;
  return { email, password } as const;
}

export async function signIn(_state: AuthState, formData: FormData): Promise<AuthState> {
  const credentials = readCredentials(formData);
  if ("error" in credentials) return credentials;

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(credentials);
    if (error) return { error: "Those sign-in details didn’t work. Check them and try again." };
  } catch {
    return { error: "Supabase isn’t connected yet. Add the two values in .env.local and restart the app." };
  }

  redirect("/");
}

export async function signUp(_state: AuthState, formData: FormData): Promise<AuthState> {
  const credentials = readCredentials(formData);
  if ("error" in credentials) return credentials;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp(credentials);
    if (error) return { error: "We couldn’t create that account. Check the details and try again." };
    if (!data.session) {
      return { message: "Check your inbox for a confirmation link, then come back to sign in." };
    }
  } catch {
    return { error: "Supabase isn’t connected yet. Add the two values in .env.local and restart the app." };
  }

  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
