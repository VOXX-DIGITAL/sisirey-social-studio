"use client";

import { useActionState } from "react";
import { ArrowDownToLine, LoaderCircle } from "lucide-react";
import { importGitHubProjects, type AuthState } from "@/app/actions";

const initialState: AuthState = {};

export default function GitHubProjectImporter() {
  const [state, action, pending] = useActionState(importGitHubProjects, initialState);

  return (
    <div className="github-import">
      <form action={action}>
        <button className="import-button" type="submit" disabled={pending}>
          {pending ? <LoaderCircle size={15} className="spin" /> : <ArrowDownToLine size={15} />}
          {pending ? "Loading public projects…" : "Import from GitHub"}
        </button>
      </form>
      <span className="import-note">VOXX-DIGITAL · public projects only</span>
      {state.error && <p className="import-feedback error" role="alert">{state.error}</p>}
      {state.message && <p className="import-feedback success" role="status">{state.message}</p>}
    </div>
  );
}
