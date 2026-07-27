import type { Metadata } from "next";
import { SectionHeading, FeatureCard } from "@/components/Shared";
import { Globe2, GraduationCap, Rocket, HeartHandshake } from "lucide-react";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Our Story"
        title="Africa's technology ecosystem, built for the world"
        description="JoeNetz combines technology education, internet and data services, professional tech services, AI solutions, and community learning into one unified platform."
      />

      <div className="mt-14 rounded-card border border-slate/10 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/5">
        <p className="font-display text-xl font-semibold leading-relaxed text-ink dark:text-crisp">
          &ldquo;JoeNetz is building Africa&apos;s most trusted technology ecosystem — where
          anyone can learn, create, connect, and grow through innovative digital
          solutions. Through our flagship education initiative, JoeMi TechKith, we are
          bridging minds across generations and building tomorrow&apos;s innovators.&rdquo;
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        <FeatureCard icon={GraduationCap} title="Education First" description="JoeMi TechKith brings world-class technology education to learners of every age." />
        <FeatureCard icon={Globe2} title="Africa to the World" description="Rooted in Africa, built to serve a global community of learners and builders." accent="mint" />
        <FeatureCard icon={Rocket} title="Innovation-Led" description="AI, robotics, cloud, and emerging technology at the center of everything we build." accent="violet" />
        <FeatureCard icon={HeartHandshake} title="Community-Powered" description="Forums, mentorship, hackathons, and events that connect people, not just courses." />
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-ink dark:text-crisp">Long-Term Vision</h2>
        <p className="mt-4 leading-relaxed text-muted dark:text-crisp/70">
          Build JoeNetz into one of the world&apos;s most trusted technology platforms —
          empowering millions of people through education, innovation, digital services,
          and community. JoeNetz should stand as a global symbol of accessible technology,
          lifelong learning, and digital transformation, with JoeMi TechKith leading the
          mission of preparing the next generation of innovators to shape a smarter, more
          connected future.
        </p>
      </div>
    </div>
  );
}
