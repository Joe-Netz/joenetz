"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // NOTE: Wire this up to a real auth provider (Clerk / Auth.js) — see README.
    setTimeout(() => router.push("/dashboard"), 600);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <button className="rounded-btn border border-slate/15 py-2.5 text-sm font-medium text-ink hover:bg-hover dark:border-white/15 dark:text-crisp">
          Google
        </button>
        <button className="rounded-btn border border-slate/15 py-2.5 text-sm font-medium text-ink hover:bg-hover dark:border-white/15 dark:text-crisp">
          GitHub
        </button>
      </div>

      <div className="flex items-center gap-3 text-xs text-faint">
        <div className="h-px flex-1 bg-slate/15 dark:bg-white/15" />
        or continue with email
        <div className="h-px flex-1 bg-slate/15 dark:bg-white/15" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label htmlFor="fullname" className="text-sm font-semibold text-ink dark:text-crisp">Full name</label>
            <input id="fullname" required className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
          </div>
        )}
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink dark:text-crisp">Email</label>
          <input id="email" type="email" required className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-semibold text-ink dark:text-crisp">Password</label>
          <input id="password" type="password" required minLength={8} className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
        </div>
        <Button type="submit" variant="primary" className="w-full">
          {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
        </Button>
      </form>
    </div>
  );
}
