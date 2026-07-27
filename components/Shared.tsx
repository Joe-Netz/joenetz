import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-electric/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-electric">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink dark:text-crisp sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted dark:text-crisp/60">
          {description}
        </p>
      )}
    </div>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  accent = "electric",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: "electric" | "violet" | "mint";
}) {
  const accentClasses = {
    electric: "bg-electric/10 text-electric",
    violet: "bg-violet/10 text-violet",
    mint: "bg-mint/10 text-mint",
  }[accent];

  return (
    <div className="group rounded-card border border-slate/10 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:border-white/10 dark:bg-white/5">
      <div className={`grid h-12 w-12 place-items-center rounded-xl ${accentClasses}`}>
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink dark:text-crisp">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted dark:text-crisp/60">
        {description}
      </p>
    </div>
  );
}

export function StatsBar({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <p className="font-display text-3xl font-bold text-white sm:text-4xl">{s.value}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/60 sm:text-sm">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
