"use client";

import { useState } from "react";
import Button from "./Button";
import { CheckCircle2 } from "lucide-react";

export default function NewsletterForm() {
  const [joined, setJoined] = useState(false);

  if (joined) {
    return (
      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-mint">
        <CheckCircle2 size={16} /> You&apos;re subscribed.
      </p>
    );
  }

  return (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setJoined(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@email.com"
        className="w-full rounded-btn border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-crisp/40 focus:border-electric focus:outline-none"
      />
      <Button type="submit" variant="primary" className="!px-4 text-sm">Join</Button>
    </form>
  );
}
