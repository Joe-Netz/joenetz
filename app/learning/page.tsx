import type { Metadata } from "next";
import { SectionHeading, FeatureCard } from "@/components/Shared";
import Button from "@/components/Button";
import {
  Code2, Bot, Shield, Database, Cloud, Palette, Globe, Smartphone,
  Gamepad2, BookOpen, Award, ListChecks, PenTool, Trophy, Video,
  MessageCircle, User, TrendingUp,
} from "lucide-react";

export const metadata: Metadata = { title: "JoeMi TechKith" };

const subjects = [
  { icon: Code2, label: "Coding" },
  { icon: Bot, label: "Artificial Intelligence" },
  { icon: Gamepad2, label: "Robotics" },
  { icon: Shield, label: "Cybersecurity" },
  { icon: Database, label: "Data Science" },
  { icon: Cloud, label: "Cloud Computing" },
  { icon: Palette, label: "UI/UX & Graphic Design" },
  { icon: Globe, label: "Web Development" },
  { icon: Smartphone, label: "Mobile Apps" },
];

const programs = [
  { title: "Children Coding Programs", desc: "Playful, age-appropriate first steps into technology." },
  { title: "Teen Bootcamps", desc: "Intensive, project-based skill building for teenagers." },
  { title: "Adult Digital Skills", desc: "Practical technology skills for the modern workplace." },
  { title: "Mentorship Programs", desc: "One-on-one guidance from working professionals." },
  { title: "STEM Workshops", desc: "Hands-on science, technology, engineering, and math." },
  { title: "Community Innovation Labs", desc: "Collaborative spaces to build real projects." },
];

const features = [
  { icon: ListChecks, label: "Learning Paths" },
  { icon: Award, label: "Certificates" },
  { icon: Trophy, label: "Achievements" },
  { icon: PenTool, label: "Quizzes" },
  { icon: Code2, label: "Projects" },
  { icon: BookOpen, label: "Coding Playground" },
  { icon: Video, label: "Video Lessons" },
  { icon: ListChecks, label: "Assignments" },
  { icon: Trophy, label: "Leaderboards" },
  { icon: User, label: "Mentorship" },
  { icon: MessageCircle, label: "Discussion Forums" },
  { icon: TrendingUp, label: "Progress Tracking" },
];

export default function Learning() {
  return (
    <div>
      <section className="bg-gradient-primary py-20 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
            JoeMi TechKith
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
            Bridging Minds. Building Tomorrow.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            The educational heart of JoeNetz — inspired by Google Learning, Google
            Developers, Microsoft Learn, and Coursera.
          </p>
          <div className="mt-8">
            <Button href="/signup" variant="secondary" className="!border-white/30 !bg-white !text-electric">
              Start Learning Today
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="Subjects" title="What you can learn" center />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {subjects.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3 rounded-card border border-slate/10 bg-white p-6 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-electric/10 text-electric">
                <s.icon size={20} />
              </div>
              <span className="text-sm font-medium text-ink dark:text-crisp">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-hover py-20 dark:bg-white/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Programs" title="Programs for every stage of life" center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <div key={p.title} className="rounded-card border border-slate/10 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-slate/40">
                <h3 className="font-display font-semibold text-ink dark:text-crisp">{p.title}</h3>
                <p className="mt-2 text-sm text-muted dark:text-crisp/60">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="Learning Experience" title="Everything you need to actually learn" center />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-xl border border-slate/10 bg-white px-4 py-3.5 dark:border-white/10 dark:bg-white/5">
              <f.icon size={18} className="shrink-0 text-electric" />
              <span className="text-sm font-medium text-ink dark:text-crisp">{f.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
