import { useState } from "react";
import type { FormEvent } from "react";

interface Props {
  onAuthenticated: (user: { id: string; email: string }) => void;
}

export default function LoginPage({ onAuthenticated }: Props) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`/api/auth/${isRegistering ? "register" : "login"}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const payload = await response.json() as { user?: { id: string; email: string }; error?: string };
      if (!response.ok || !payload.user) throw new Error(payload.error ?? "Unable to sign in.");
      onAuthenticated(payload.user);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="mark"><i></i></div>
        <p className="eyebrow">Triage - AI Organizer</p>
        <h1 id="auth-title">{isRegistering ? "Create your workspace" : "Welcome back"}</h1>
        <p className="auth-copy">{isRegistering ? "Start with a private workspace for your notes, plans, and goals." : "Sign in to continue organising what matters."}</p>
        <form onSubmit={submit}>
          <label>Email<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Password<input type="password" autoComplete={isRegistering ? "new-password" : "current-password"} minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="btn-ink auth-submit" disabled={submitting}>{submitting ? "Please wait…" : isRegistering ? "Create account" : "Sign in"}</button>
        </form>
        <button className="auth-switch" onClick={() => { setIsRegistering((value) => !value); setError(""); }}>
          {isRegistering ? "Already have an account? Sign in" : "New to Triage? Create an account"}
        </button>
      </section>
    </main>
  );
}
