"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "./Button";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex items-center gap-3 rounded-card border border-mint/30 bg-mint/10 p-6 text-mint">
        <CheckCircle2 size={22} />
        <p className="font-medium">
          Message received. A JoeNetz team member will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-5 rounded-card border border-slate/10 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-ink dark:text-crisp">Full name</label>
          <input id="name" required className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink dark:text-crisp">Email</label>
          <input id="email" type="email" required className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-semibold text-ink dark:text-crisp">Subject</label>
        <input id="subject" required className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink dark:text-crisp">Message</label>
        <textarea id="message" required rows={5} className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-2.5 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp" />
      </div>
      <Button type="submit" variant="primary" className="w-full">Send Message</Button>
    </form>
  );
}
