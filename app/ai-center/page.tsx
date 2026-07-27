import type { Metadata } from "next";
import { SectionHeading, FeatureCard } from "@/components/Shared";
import AIChatDemo from "@/components/AIChatDemo";
import { MessageSquare, Sparkles, ImageIcon, Workflow, Bot, GraduationCap, Newspaper, Rocket } from "lucide-react";

export const metadata: Metadata = { title: "AI Center" };

export default function AICenter() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="AI Center"
        title="The JoeNetz AI hub"
        description="AI tools for learning, building, and running a business — all in one place."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard icon={MessageSquare} title="AI Chat Assistant" description="Ask questions and get guided help, any time." accent="electric" />
        <FeatureCard icon={Sparkles} title="Prompt Library" description="Curated prompts for learning and building faster." accent="violet" />
        <FeatureCard icon={ImageIcon} title="AI Image Tools" description="Generate and edit visuals for projects and content." accent="mint" />
        <FeatureCard icon={Workflow} title="Automation Workflows" description="Automate repetitive tasks across your work." accent="electric" />
        <FeatureCard icon={Bot} title="Business AI" description="Practical AI tools built for small businesses." accent="violet" />
        <FeatureCard icon={GraduationCap} title="Learning AI" description="An AI tutor that adapts to how you learn." accent="mint" />
        <FeatureCard icon={Newspaper} title="AI News" description="Curated updates on emerging technology." accent="electric" />
        <FeatureCard icon={Rocket} title="Future Technologies" description="Explore what's next in AI and computing." accent="violet" />
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold text-ink dark:text-crisp">Try the AI Chat Assistant</h2>
        <p className="mt-2 text-sm text-muted dark:text-crisp/60">
          This is a working front-end demo with canned responses. Connecting a live model
          takes one backend API route — see the README.
        </p>
        <div className="mt-6">
          <AIChatDemo />
        </div>
      </div>
    </div>
  );
}
