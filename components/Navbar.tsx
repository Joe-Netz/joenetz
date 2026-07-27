"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/about", label: "About" },
  { href: "/learning", label: "JoeMi TechKith" },
  { href: "/data-bundles", label: "Data Bundles" },
  { href: "/tech-services", label: "Tech Services" },
  { href: "/ai-center", label: "AI Center" },
  { href: "/community", label: "Community" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-muted transition-colors hover:text-electric dark:text-crisp/80 dark:hover:text-electric"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="/login" variant="secondary" className="!px-4 !py-2 text-sm">
            Log In
          </Button>
          <Button href="/signup" variant="primary" className="!px-4 !py-2 text-sm">
            Sign Up
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full text-slate dark:text-crisp lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-white/20 px-5 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-hover hover:text-electric dark:text-crisp/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <Button href="/login" variant="secondary" className="flex-1 text-sm">
              Log In
            </Button>
            <Button href="/signup" variant="primary" className="flex-1 text-sm">
              Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
