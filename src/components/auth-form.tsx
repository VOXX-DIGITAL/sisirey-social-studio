"use client";

import { useActionState, useState } from "react";
import { ArrowUpRight, Eye, EyeOff, Instagram, Sparkles } from "lucide-react";
import { signIn, signUp, type AuthState } from "@/app/actions";

const initialState: AuthState = {};

export default function AuthForm({ configured, showSetup }: { configured: boolean; showSetup: boolean }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [visible, setVisible] = useState(false);
  const action = mode === "signin" ? signIn : signUp;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand"><span className="brand-mark">S</span><span>SISIREY <i>SOCIAL STUDIO</i></span></div>
        <div className="auth-art">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card">
            <div className="art-card-head"><span className="tiny-dot" /> THE NEXT POST</div>
            <div className="art-title">Make the<br /><em>work</em> speak.</div>
            <div className="art-line" /><div className="art-card-foot"><span>WEB DESIGN · 01</span><ArrowUpRight size={17} /></div>
          </div>
          <div className="floating-tag"><Instagram size={15} /> Your studio, in focus</div>
          <div className="floating-spark"><Sparkles size={18} /></div>
        </div>
        <div className="auth-caption"><span>YOUR WORK DESERVES</span><strong>A GOOD STORY.</strong><p>One calm place to plan, shape and share what you build.</p></div>
        <div className="auth-visual-foot"><span>BUILT FOR SISIREY</span><span>01 — 05</span></div>
      </section>
      <section className="auth-panel">
        <div className="auth-panel-top"><span>PRIVATE WORKSPACE</span><span className="status-pill"><span /> {configured ? "READY" : "SETUP NEEDED"}</span></div>
        <div className="auth-box">
          <div className="eyebrow">{mode === "signin" ? "WELCOME BACK" : "GET STARTED"}</div>
          <h1>{mode === "signin" ? <>Good to see<br />you again.</> : <>Make room<br />for good work.</>}</h1>
          <p className="auth-intro">{mode === "signin" ? "Sign in to your private content studio." : "Create the account for your private studio."}</p>
          {!configured && <div className="setup-callout"><strong>{showSetup ? "Connect Supabase to get started." : "Supabase connection needed."}</strong><span>Copy .env.example to .env.local and add the Project URL and publishable key from Supabase.</span></div>}
          {configured && <form action={formAction} className="auth-form">
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label>Password<div className="password-wrap"><input name="password" type={visible ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"} placeholder="At least 8 characters" minLength={8} required /><button type="button" className="visibility-button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            {state.error && <p className="form-message error" role="alert">{state.error}</p>}
            {state.message && <p className="form-message success" role="status">{state.message}</p>}
            <button className="primary-button" type="submit" disabled={pending}>{pending ? "One moment…" : mode === "signin" ? "Sign in to your studio" : "Create your account"}<ArrowUpRight size={17} /></button>
          </form>}
          {configured && <div className="auth-switch">{mode === "signin" ? "New to the studio?" : "Already have an account?"}<button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); }}> {mode === "signin" ? "Create account" : "Sign in"}</button></div>}
        </div>
        <div className="auth-panel-foot"><span>YOUR SPACE. YOUR PACE.</span><span>© SISIREY SOCIAL STUDIO</span></div>
      </section>
    </main>
  );
}
