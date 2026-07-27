import type { Metadata } from "next";
import { SectionHeading, FeatureCard } from "@/components/Shared";
import Button from "@/components/Button";
import { Users, Trophy, Calendar, Mic, Code2, Rocket, Globe2, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Community" };

export default function Community() {
  return (
    <div>
      <section className="bg-slate py-20 text-white">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
            Build alongside the JoeNetz community
          </h1>
          <p className="mt-4 text-white/70">
            Forums, developer groups, student clubs, hackathons, and live webinars —
            connect with builders across Africa and the world.
          </p>
          <div className="mt-8">
            <Button href="/signup" variant="primary">
              Join the community <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading eyebrow="Spaces" title="Where the community lives" center />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={Users} title="Forums" description="Ask questions and share knowledge with fellow learners." />
          <FeatureCard icon={Code2} title="Developer Groups" description="Focused groups for specific stacks and disciplines." accent="violet" />
          <FeatureCard icon={Rocket} title="Student Clubs" description="Local, in-person and virtual clubs led by students." accent="mint" />
          <FeatureCard icon={Trophy} title="Tech Challenges & Hackathons" description="Compete, build, and win recognition for your work." />
          <FeatureCard icon={Calendar} title="Events & Live Webinars" description="Sessions with practitioners, mentors, and founders." accent="violet" />
          <FeatureCard icon={Mic} title="Innovation Hub" description="A space for mentorship, networking, and new ideas." accent="mint" />
        </div>
      </section>

      <section className="bg-hover py-16 dark:bg-white/5">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <Globe2 size={28} className="mx-auto text-electric" />
          <p className="mt-4 text-lg font-medium text-ink dark:text-crisp">
            Rooted in Africa. Open to the world.
          </p>
        </div>
      </section>
    </div>
  );
}
