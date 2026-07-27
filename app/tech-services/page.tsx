import type { Metadata } from "next";
import { SectionHeading, FeatureCard } from "@/components/Shared";
import {
  Code2, Smartphone, Palette, Cloud, Shield, Users, Wrench, Bot,
  Workflow, Megaphone, Search, Server, Globe, Camera, Video,
} from "lucide-react";

export const metadata: Metadata = { title: "Tech Services" };

const services = [
  { icon: Globe, title: "Website Development" },
  { icon: Code2, title: "Software Development" },
  { icon: Smartphone, title: "Mobile Apps" },
  { icon: Palette, title: "Graphic Design" },
  { icon: Palette, title: "UI/UX" },
  { icon: Palette, title: "Brand Identity" },
  { icon: Cloud, title: "Cloud Solutions" },
  { icon: Shield, title: "Cybersecurity" },
  { icon: Users, title: "IT Consulting" },
  { icon: Wrench, title: "Networking" },
  { icon: Wrench, title: "Computer Repairs" },
  { icon: Bot, title: "AI Solutions" },
  { icon: Workflow, title: "Automation" },
  { icon: Megaphone, title: "Digital Marketing" },
  { icon: Search, title: "SEO" },
  { icon: Server, title: "Hosting" },
  { icon: Globe, title: "Domain Registration" },
  { icon: Camera, title: "Photography" },
  { icon: Video, title: "Video Production" },
  { icon: Megaphone, title: "Content Creation" },
];

export default function TechServices() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Tech Services"
        title="Professional technology services"
        description="Everything a person, startup, or business needs to build and grow with technology — delivered by vetted professionals."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <FeatureCard key={s.title} icon={s.icon} title={s.title} description="Request a quote and a JoeNetz specialist will follow up with scope and pricing." />
        ))}
      </div>
    </div>
  );
}
