import type { Metadata } from "next";
import { SectionHeading } from "@/components/Shared";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Support"
        title="Get in touch"
        description="Questions about courses, tech services, or data bundles? Send us a message."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start gap-3">
            <Mail size={18} className="mt-0.5 text-electric" />
            <div>
              <p className="text-sm font-semibold text-ink dark:text-crisp">Email</p>
              <p className="text-sm text-muted dark:text-crisp/60">support@joenetz.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="mt-0.5 text-electric" />
            <div>
              <p className="text-sm font-semibold text-ink dark:text-crisp">Phone</p>
              <p className="text-sm text-muted dark:text-crisp/60">+233 00 000 0000</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="mt-0.5 text-electric" />
            <div>
              <p className="text-sm font-semibold text-ink dark:text-crisp">Location</p>
              <p className="text-sm text-muted dark:text-crisp/60">Ghana — serving Africa and the world</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
