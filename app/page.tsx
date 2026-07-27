import Image from "next/image";
import {
  ArrowRight, Cpu, ShieldCheck, Smartphone, Wallet, Zap, Gift,
  Code2, Bot, Palette, Cloud, Wrench, Megaphone,
  MessageSquare, Sparkles, Workflow, Newspaper,
  Users, Trophy, Calendar, Mic,
} from "lucide-react";
import Button from "@/components/Button";
import { SectionHeading, FeatureCard, StatsBar, Eyebrow } from "@/components/Shared";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate to-[#0f172a] pb-24 pt-20 text-white sm:pt-28">
        {/* ambient floating shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute -left-24 top-10 h-72 w-72 animate-float rounded-full bg-electric/20 blur-3xl" />
          <div className="absolute -right-16 top-40 h-80 w-80 animate-float rounded-full bg-violet/20 blur-3xl [animation-delay:1.5s]" />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-float rounded-full bg-mint/10 blur-3xl [animation-delay:3s]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 text-center lg:px-8">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
            <Sparkles size={14} className="text-cyber" />
            Bridging Minds. Building Tomorrow. — JoeMi TechKith
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Tech <span className="text-gradient bg-gradient-to-r from-[#60a5fa] to-[#c4b5fd] bg-clip-text text-transparent">Without</span> Stress
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Empowering Africa and the world through Technology, Learning, Innovation,
            AI, Digital Services, and Community.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href="/signup" variant="primary">
              Get Started <ArrowRight size={16} />
            </Button>
            <Button href="/learning" variant="secondary" className="!border-white/20 !bg-white/5 !text-white hover:!bg-white/10">
              Explore Courses
            </Button>
            <Button href="/learning" variant="ghost" className="!text-cyber hover:!bg-cyber/10">
              Join JoeMi TechKith
            </Button>
            <Button href="/data-bundles" variant="ghost" className="!text-mint hover:!bg-mint/10">
              Buy Data Bundle
            </Button>
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-4xl px-5 lg:px-8">
          <StatsBar
            stats={[
              { value: "10,000+", label: "Learners" },
              { value: "500+", label: "Projects" },
              { value: "100+", label: "Tech Resources" },
              { value: "Global", label: "Community" },
            ]}
          />
        </div>
      </section>

      {/* JOEMI TECHKITH */}
      <section id="learning" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="JoeMi TechKith"
              title="The educational heart of JoeNetz"
              description="Inspired by Google Learning, Google Developers, Microsoft Learn, and Coursera — JoeMi TechKith equips children, students, and professionals with practical skills in coding, AI, robotics, cybersecurity, and digital literacy."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "Coding", "Artificial Intelligence", "Robotics", "Cybersecurity",
                "Data Science", "Cloud Computing", "UI/UX", "Web Development",
                "Mobile Apps", "Game Development",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-electric/20 bg-electric/5 px-3.5 py-1.5 text-xs font-medium text-electric"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/learning" variant="primary">
                Explore JoeMi TechKith <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FeatureCard icon={Code2} title="Learning Paths" description="Structured, guided journeys from beginner to job-ready." accent="electric" />
            <FeatureCard icon={Trophy} title="Certificates" description="Verifiable credentials that recognize real skill." accent="mint" />
            <FeatureCard icon={Bot} title="Coding Playground" description="Practice and build directly in the browser." accent="violet" />
            <FeatureCard icon={Users} title="Mentorship" description="Learn alongside mentors and a real community." accent="electric" />
          </div>
        </div>
      </section>

      {/* DATA BUNDLES */}
      <section id="data-bundles" className="bg-hover py-24 dark:bg-white/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="JoeNetz Data Bundle"
            title="Instant mobile data, secure fintech-grade checkout"
            description="Buy data bundles across all major Ghanaian telecom providers in seconds — with a wallet, order history, and receipts, built to feel as trustworthy as a modern fintech app."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={Wallet} title="Wallet & Orders" description="Track balances, order history, and transaction receipts in one place." accent="mint" />
            <FeatureCard icon={Zap} title="Real-Time Delivery" description="Bundles land on your line the moment payment clears." accent="electric" />
            <FeatureCard icon={ShieldCheck} title="Secure Checkout" description="Encrypted transactions with fraud protection and 2FA." accent="violet" />
            <FeatureCard icon={Gift} title="Referrals & Coupons" description="Earn rewards and redeem discount coupons on every purchase." accent="mint" />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-muted dark:text-crisp/60">
            <Smartphone size={16} className="text-electric" />
            Mobile Money · Bank Cards · QR Payments
          </div>
          <div className="mt-8">
            <Button href="/data-bundles" variant="primary">
              Buy Data Bundle <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* TECH SERVICES */}
      <section id="tech-services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Tech Services"
          title="Professional technology services, done right"
          description="From websites to cloud infrastructure — JoeNetz connects you with professional-grade technology services."
          center
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={Code2} title="Web & Software Development" description="Websites, software, and mobile apps built to scale." />
          <FeatureCard icon={Palette} title="UI/UX & Brand Identity" description="Design that looks premium and feels effortless." accent="violet" />
          <FeatureCard icon={Cloud} title="Cloud & Cybersecurity" description="Cloud solutions, IT consulting, and security hardening." accent="mint" />
          <FeatureCard icon={Wrench} title="Networking & Repairs" description="Computer repairs, networking, and on-site IT support." />
          <FeatureCard icon={Bot} title="AI Solutions & Automation" description="Practical automation and AI tools for real businesses." accent="violet" />
          <FeatureCard icon={Megaphone} title="Digital Marketing & SEO" description="Hosting, domains, content, and growth marketing." accent="mint" />
        </div>
      </section>

      {/* AI CENTER */}
      <section id="ai-center" className="bg-gradient-premium relative overflow-hidden py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="AI Center"
            title="The JoeNetz AI hub"
            description="AI chat assistants, prompt libraries, image tools, and automation workflows — for learning, business, and beyond."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: MessageSquare, title: "AI Chat Assistant", desc: "Ask questions, get guided help, any time." },
              { icon: Sparkles, title: "Prompt Library", desc: "Curated prompts for learning and building." },
              { icon: Workflow, title: "Automation Workflows", desc: "Automate repetitive business tasks." },
              { icon: Newspaper, title: "AI News", desc: "Stay current on emerging technology." },
            ].map((f) => (
              <div key={f.title} className="rounded-card border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-white/70">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/ai-center" variant="secondary" className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20">
              Explore AI Center <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Community"
          title="Built with a community, not just for one"
          description="Forums, developer groups, student clubs, hackathons, and live webinars — connect with builders across Africa and the world."
          center
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={Users} title="Forums & Groups" description="Developer groups and student clubs to learn together." />
          <FeatureCard icon={Trophy} title="Tech Challenges" description="Hackathons and challenges that sharpen real skill." accent="mint" />
          <FeatureCard icon={Calendar} title="Events & Webinars" description="Live sessions with practitioners and innovators." accent="violet" />
          <FeatureCard icon={Mic} title="Mentorship" description="An innovation hub for networking and growth." />
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="bg-hover py-24 dark:bg-white/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Blog" title="Technology news, tutorials, and stories" />
            <Button href="/blog" variant="ghost">
              View all articles <ArrowRight size={16} />
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { tag: "AI", title: "How African startups are adopting practical AI tools" },
              { tag: "Career Advice", title: "From JoeMi TechKith graduate to junior developer" },
              { tag: "Cybersecurity", title: "Five habits that keep small businesses safe online" },
            ].map((post) => (
              <article key={post.title} className="rounded-card border border-slate/10 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated dark:border-white/10 dark:bg-white/5">
                <span className="text-xs font-semibold uppercase tracking-wider text-electric">{post.tag}</span>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink dark:text-crisp">
                  {post.title}
                </h3>
                <a href="/blog" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric">
                  Read more <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-primary py-24 text-white">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Image src="/logo.png" alt="JoeNetz" width={64} height={64} className="mx-auto rounded-full" />
          <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">
            JoeNetz is building Africa&apos;s most trusted technology ecosystem
          </h2>
          <p className="mt-4 text-white/80">
            Where anyone can learn, create, connect, and grow through innovative digital
            solutions — starting with JoeMi TechKith.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/signup" variant="secondary" className="!border-white/30 !bg-white !text-electric hover:!bg-white/90">
              Create your account <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
