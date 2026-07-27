# JoeNetz — Tech Without Stress

This is the real, working frontend for the JoeNetz platform: a Next.js 14 (App
Router) + TypeScript + Tailwind CSS site implementing your brand system, homepage,
and every section described in the brief (JoeMi TechKith, Data Bundles, Tech
Services, AI Center, Community, Blog, Dashboard, Auth pages).

**Read this first, honestly:** the original brief asks for a "complete
production-ready" build of an entire ecosystem — a learning management system,
a fintech-grade data-bundle marketplace with real telecom + payment integrations,
an AI hub backed by live models, and a full admin backend. That is genuinely
months of engineering work by a real team (this is exactly why companies like
Coursera and Stripe have hundreds of engineers). No single response, from any
tool, can hand you a truthfully "complete" version of that. What's in this
package is the part that's honest to deliver right now: a fully coded,
launchable, on-brand frontend, with the interactive pieces (data bundle
selector, AI chat demo, contact form, auth forms) working as real client-side
UI — clearly marked where they currently use demo/mock logic instead of a live
backend — plus a clear, concrete roadmap for wiring in the real backend pieces.

---

## What's actually built and working

- Full brand system in Tailwind (`tailwind.config.ts`) — every color, gradient,
  radius, and shadow from your brief, applied consistently.
- Your real logo (extracted from the PDF) used in the navbar, footer, mobile
  menu, favicon, PWA manifest, and auth pages.
- Responsive navbar + mobile menu, footer with newsletter form, dark/light mode.
- Homepage: hero, animated stats, JoeMi TechKith, Data Bundle, Tech Services,
  AI Center, Community, Blog preview, closing CTA.
- Pages: `/about`, `/learning`, `/data-bundles`, `/tech-services`, `/ai-center`,
  `/community`, `/blog`, `/contact`, `/login`, `/signup`, `/dashboard`.
- Interactive UI that genuinely works client-side: data bundle selector,
  AI chat demo (canned responses), contact form, newsletter form, auth forms.
- Accessible: visible keyboard focus, semantic labels, `prefers-reduced-motion`
  respected, PWA manifest, SEO metadata, `robots.txt`.
- The production build has been verified to compile cleanly with `next build`.

## What is intentionally NOT built (and why)

These need real infrastructure decisions only you can make (which payment
provider, which database host, what your Terms of Service says) — building them
with fake credentials would just be theater:

- **Real authentication** (accounts, sessions, password hashing) — auth pages
  are wired to redirect but not yet connected to Clerk/Auth.js.
- **Real payments and telecom delivery** for data bundles (Paystack/Flutterwave,
  MTN/Telecel/AirtelTigo APIs).
- **A real database** (PostgreSQL) for users, courses, orders, blog posts.
- **A real LMS backend** (video hosting, quiz grading, certificate issuance).
- **A live AI model** behind the AI Center (currently canned demo responses).
- **Admin dashboard** with real data and moderation tools.

---

## Launch it locally (5 minutes)

1. Install [Node.js 18+](https://nodejs.org).
2. In a terminal, `cd` into this folder and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open **http://localhost:3000** — the site is live on your machine.

## Deploy it to the real internet (free, ~10 minutes)

The fastest path, used by most Next.js apps in production:

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click
   **"Add New Project"**, and select the repo.
3. Vercel auto-detects Next.js — click **Deploy**. No configuration needed for
   the frontend as it stands.
4. Add a custom domain (e.g. `joenetz.com`) under Project → Settings → Domains.

## Project structure

```
joenetz/
├── app/                  # Pages (Next.js App Router)
│   ├── layout.tsx        # Root layout: fonts, navbar, footer, metadata
│   ├── page.tsx           # Homepage
│   ├── about/ learning/ data-bundles/ tech-services/
│   │   ai-center/ community/ blog/ contact/ login/ signup/ dashboard/
│   └── globals.css
├── components/            # Navbar, Footer, Logo, Button, cards, forms, etc.
├── public/
│   ├── logo.png            # Your real JoeNetz logo, extracted from the brief
│   └── manifest.json        # PWA manifest
├── tailwind.config.ts      # Full brand color/gradient/shadow system
└── package.json
```

---

## The real roadmap: turning this into the full ecosystem

Below is the concrete, phased plan matching the tech stack you specified in the
brief. Each phase is independently shippable.

### Phase 1 — Auth
- Add [Clerk](https://clerk.com) (fastest) or Auth.js/NextAuth.
- Support email, Google, GitHub, Microsoft login as specified.
- Protect `/dashboard` with middleware once real sessions exist.

### Phase 2 — Database
- Provision PostgreSQL (Railway, Render, or Supabase are the fastest to start).
- Add Redis for sessions/caching.
- Recommended ORM: Prisma — model `User`, `Course`, `Lesson`, `Enrollment`,
  `Certificate`, `Order`, `WalletTransaction`, `Post`.

### Phase 3 — Data Bundle Marketplace (fintech-grade)
- Integrate **Paystack** or **Flutterwave** for Mobile Money, cards, and QR.
- Backend service that, on confirmed payment, calls the relevant telecom
  provider's bundle-delivery API (MTN, Telecel, AirtelTigo) — this typically
  requires a business/reseller agreement with each provider.
- Build the wallet, referral, and coupon logic server-side with real DB writes,
  replacing the current `BundleSelector.tsx` demo state.

### Phase 4 — JoeMi TechKith LMS
- Course/lesson content model, video hosting (Cloudflare R2 or AWS S3 +
  signed URLs), a coding playground (e.g. embed [CodeSandbox](https://codesandbox.io)
  or build on [Monaco Editor](https://microsoft.github.io/monaco-editor/)),
  quiz engine, certificate generation (PDF), progress tracking.

### Phase 5 — AI Center
- Backend API route calling the Anthropic or OpenAI API for the chat assistant,
  replacing `AIChatDemo.tsx`'s canned replies with real streamed responses.
- Store prompt library and automation workflow templates in the database.

### Phase 6 — Admin Dashboard
- Internal `/admin` routes (role-gated) for managing users, courses, pricing,
  payments, support tickets, and moderation.

### Phase 7 — Hardening for production
- Rate limiting, CAPTCHA on auth/contact forms, 2FA, audit logs, daily backups,
  HTTPS (handled automatically by Vercel), accessibility and Lighthouse audits.

---

## Notes on the brand system

Every color in `tailwind.config.ts` maps directly to your spec: `electric`
(#2563EB), `violet` (#7C3AED), `mint` (#10B981), `cyber` (#FBBF24), `danger`
(#EF4444), `sky` (#0EA5E9), `slate` (#1E293B), `crisp` (#F8F9FA), plus the text
scale (`ink`, `muted`, `faint`) and the three brand gradients. Buttons, cards,
and radii follow your spacing (10–14px buttons, 16–20px cards) and shadow
guidance. Typography uses **Sora** for display headings and **Inter** for body
text — a technology-forward pairing in the spirit of the Coursera/Stripe/Linear
references, loaded via `next/font/google` so it self-hosts at build time (no
runtime request to Google, good for performance and privacy).
