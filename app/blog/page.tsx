import type { Metadata } from "next";
import { SectionHeading } from "@/components/Shared";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Blog" };

const categories = [
  "Technology News", "AI", "Programming", "Business", "Tutorials",
  "Cybersecurity", "Career Advice", "Student Stories", "Innovation", "African Technology",
];

const posts = [
  { tag: "AI", title: "How African startups are adopting practical AI tools", excerpt: "A look at how small teams are using AI to punch above their weight." },
  { tag: "Career Advice", title: "From JoeMi TechKith graduate to junior developer", excerpt: "One learner's path from first course to first job offer." },
  { tag: "Cybersecurity", title: "Five habits that keep small businesses safe online", excerpt: "Practical, low-cost steps every business should take today." },
  { tag: "Tutorials", title: "Getting started with the JoeNetz coding playground", excerpt: "A walkthrough of your first project inside JoeMi TechKith." },
  { tag: "Innovation", title: "Robotics clubs are changing how teens see engineering", excerpt: "Inside a JoeMi TechKith robotics workshop." },
  { tag: "African Technology", title: "Why data affordability matters for digital inclusion", excerpt: "The link between connectivity and opportunity." },
];

export default function Blog() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Blog"
        title="Technology news, tutorials, and stories"
        description="Written by the JoeNetz team and community."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <span key={c} className="rounded-full border border-slate/15 px-3.5 py-1.5 text-xs font-medium text-muted dark:border-white/15 dark:text-crisp/60">
            {c}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-card border border-slate/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated dark:border-white/10 dark:bg-white/5">
            <span className="text-xs font-semibold uppercase tracking-wider text-electric">{post.tag}</span>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink dark:text-crisp">
              {post.title}
            </h3>
            <p className="mt-2 text-sm text-muted dark:text-crisp/60">{post.excerpt}</p>
            <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric">
              Read more <ArrowRight size={14} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
