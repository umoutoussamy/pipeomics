"use client";

import { useState, type ReactNode } from "react";
import type { SignInMethod } from "@/lib/auth-config"; // type only: the module itself stays on the server

const button = "min-h-12 w-full px-4 rounded-xl border border-bd bg-sf font-semibold cursor-pointer hover:bg-sf2 inline-flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-wait";

/** Calls the sign-in API directly, so that its limits on repeated requests apply. */
async function post(path: string, body: object): Promise<Response> {
  return fetch(`/api/auth/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}

function problem(status: number): string {
  if (status === 429) return "Too many attempts. Wait a minute, then try again.";
  if (status === 400) return "Enter a full address, for example you@university.edu.";
  return "Sign-in is not available right now. Please try again in a few minutes.";
}

/** `children` is the heading, replaced once the email is sent. */
export function SignInForm({ methods, next, children }: { methods: SignInMethod[]; next: string; children: ReactNode }) {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [again, setAgain] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await work();
    } catch {
      setError(problem(0));
    } finally {
      setBusy(false);
    }
  }

  const google = () =>
    run(async () => {
      const r = await post("sign-in/social", {
        provider: "google",
        callbackURL: next,
        newUserCallbackURL: `/welcome?next=${encodeURIComponent(next)}`,
        errorCallbackURL: `/sign-in?next=${encodeURIComponent(next)}`,
      });
      if (!r.ok) return setError(problem(r.status === 429 ? 429 : 0));
      window.location.href = ((await r.json()) as { url: string }).url;
    });

  const sendLink = () =>
    run(async () => {
      const address = email.trim();
      const r = await post("sign-in/magic-link", { email: address, callbackURL: next });
      if (!r.ok) return setError(problem(r.status));
      setAgain(sentTo === address);
      setSentTo(address);
    });

  if (sentTo) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-3xl font-bold m-0">Check your inbox</h1>
        <p className="m-0 text-mu" role="status">
          We sent a sign-in link to <strong className="text-tx break-all">{sentTo}</strong>
          {again ? " again" : ""}. It works once and expires after one hour.
        </p>
        <p className="m-0 text-mu">Nothing after a few minutes? Look in your spam folder, or send it again.</p>
        {error && <p role="alert" className="m-0 text-sm text-rd">{error}</p>}
        <button type="button" disabled={busy} onClick={sendLink} className={button}>
          Send it again
        </button>
        <button type="button" onClick={() => setSentTo(null)} className="text-ac underline cursor-pointer self-start min-h-11">
          Use another address
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">{children}</div>
      {methods.includes("google") && (
        <button type="button" disabled={busy} onClick={google} className={button}>
          <GoogleIcon />
          Continue with Google
        </button>
      )}
      {methods.length > 1 && <p className="m-0 text-center text-sm text-mu">or by email</p>}
      {methods.includes("email") && (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            sendLink();
          }}
        >
          <label htmlFor="email" className="font-medium text-sm">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 px-3 rounded-xl border border-bd bg-sf"
          />
          <button type="submit" disabled={busy} className="min-h-12 px-4 rounded-xl bg-ac text-sf font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-wait">
            Email me a sign-in link
          </button>
          <p className="m-0 text-sm text-mu">No password to remember: the link signs you in.</p>
        </form>
      )}
      {error && <p role="alert" className="m-0 text-sm text-rd">{error}</p>}
      <p className="m-0 text-sm text-mu">
        By continuing, you accept the <a className="link" href="/terms" target="_blank">Terms of use</a> and the{" "}
        <a className="link" href="/privacy" target="_blank">Privacy policy</a>.
      </p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10 10 0 0 1-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1z" />
      <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.9-12.3-9H4.4v5.7A22 22 0 0 0 24 46z" />
      <path fill="#FBBC05" d="M11.7 28.2a13.2 13.2 0 0 1 0-8.4v-5.7H4.4a22 22 0 0 0 0 19.8z" />
      <path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3A22 22 0 0 0 4.4 14.1l7.3 5.7c1.8-5.2 6.6-9 12.3-9z" />
    </svg>
  );
}
