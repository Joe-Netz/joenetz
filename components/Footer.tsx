import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-slate text-crisp/80">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="JoeNetz logo" width={40} height={40} className="rounded-full" />
              <span className="font-display text-lg font-bold text-white">JoeNetz</span>
            </div>
            <p className="mt-3 text-sm text-crisp/60">Tech Without Stress</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-crisp/60">
              Africa&apos;s technology ecosystem for learning, digital services, AI, and
              community — built to serve users worldwide.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="/about" className="hover:text-electric">About</a></li>
              <li><a href="/learning" className="hover:text-electric">JoeMi TechKith</a></li>
              <li><a href="/data-bundles" className="hover:text-electric">Data Bundles</a></li>
              <li><a href="/tech-services" className="hover:text-electric">Tech Services</a></li>
              <li><a href="/ai-center" className="hover:text-electric">AI Center</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="/community" className="hover:text-electric">Forums</a></li>
              <li><a href="/blog" className="hover:text-electric">Blog</a></li>
              <li><a href="/community" className="hover:text-electric">Events</a></li>
              <li><a href="/contact" className="hover:text-electric">Support</a></li>
              <li><a href="/contact" className="hover:text-electric">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-crisp/60">
              Technology news, new courses, and updates — straight to your inbox.
            </p>
            <NewsletterForm />
            <div className="mt-5 flex gap-3">
              {[Twitter, Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="JoeNetz on social media"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:border-electric hover:text-electric"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-crisp/50 sm:flex-row">
          <p>© {new Date().getFullYear()} JoeNetz. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-electric">Privacy Policy</a>
            <a href="#" className="hover:text-electric">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
