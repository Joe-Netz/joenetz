import type { Metadata } from "next";
import { FeatureCard } from "@/components/Shared";
import { BookOpen, Wallet, Award, MessageSquare, Bell, Bookmark } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink dark:text-crisp">
            Welcome back 👋
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-crisp/60">
            Here&apos;s a snapshot of your JoeNetz account.
          </p>
        </div>
        <span className="rounded-full bg-cyber/15 px-4 py-1.5 text-xs font-semibold text-[#92400e]">
          Demo data — connect a backend for live values
        </span>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard icon={BookOpen} title="Course Progress" description="3 courses in progress, 62% average completion." accent="electric" />
        <FeatureCard icon={Wallet} title="Wallet Balance" description="GH₵45.00 available across your data bundle wallet." accent="mint" />
        <FeatureCard icon={Award} title="Certificates" description="2 certificates earned through JoeMi TechKith." accent="violet" />
        <FeatureCard icon={MessageSquare} title="Community Posts" description="5 discussions started, 12 replies received." />
        <FeatureCard icon={Bell} title="Notifications" description="3 unread updates on your courses and orders." accent="mint" />
        <FeatureCard icon={Bookmark} title="Bookmarks" description="8 saved articles and resources." accent="violet" />
      </div>
    </div>
  );
}
