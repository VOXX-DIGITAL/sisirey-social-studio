"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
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

type GitHubRepository = {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  topics: string[];
  pushed_at: string | null;
  fork: boolean;
  archived: boolean;
};

export async function importGitHubProjects(_state: AuthState, _formData: FormData): Promise<AuthState> {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || typeof userId !== "string") return { error: "Please sign in again before importing projects." };

  let repositories: GitHubRepository[];
  try {
    const response = await fetch("https://api.github.com/users/VOXX-DIGITAL/repos?type=owner&sort=updated&per_page=100", {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      cache: "no-store",
    });
    if (!response.ok) return { error: "GitHub couldn’t load the public projects right now. Try again shortly." };
    repositories = await response.json() as GitHubRepository[];
  } catch {
    return { error: "Couldn’t reach GitHub right now. Check your connection and try again." };
  }

  const projects = repositories
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => ({
      user_id: userId,
      name: repo.name,
      summary: repo.description,
      website_url: repo.homepage || null,
      source_url: repo.html_url,
      primary_language: repo.language,
      stars_count: repo.stargazers_count,
      repo_topics: repo.topics ?? [],
      last_pushed_at: repo.pushed_at,
      status: "active" as const,
      updated_at: new Date().toISOString(),
    }));

  if (projects.length === 0) return { message: "No public, non-fork projects were found on VOXX-DIGITAL." };

  const { error } = await supabase
    .from("projects")
    .upsert(projects, { onConflict: "user_id,source_url" });

  if (error) {
    if (error.code === "42703" || error.code === "42P10") {
      return { error: "Run the GitHub projects update in supabase/migrations, then try the import again." };
    }
    return { error: "Projects couldn’t be saved. Check that the Supabase schema is up to date, then retry." };
  }

  revalidatePath("/");
  return { message: `Imported ${projects.length} public projects from VOXX-DIGITAL. You can edit or archive them later.` };
}
