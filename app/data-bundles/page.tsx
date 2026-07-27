import type { Metadata } from "next";
import { SectionHeading } from "@/components/Shared";
import BundleSelector from "@/components/BundleSelector";
import { ShieldCheck, Zap, Wallet } from "lucide-react";

export const metadata: Metadata = { title: "Data Bundles" };

export default function DataBundles() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <SectionHeading
        eyebrow="JoeNetz Data Bundle"
        title="Buy mobile data in seconds"
        description="Supporting MTN, Telecel, and AirtelTigo — with instant delivery and secure checkout."
      />

      <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted dark:text-crisp/60">
        <span className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-mint" /> Encrypted checkout</span>
        <span className="inline-flex items-center gap-1.5"><Zap size={16} className="text-electric" /> Real-time delivery</span>
        <span className="inline-flex items-center gap-1.5"><Wallet size={16} className="text-violet" /> Wallet & receipts</span>
      </div>

      <div className="mt-10">
        <BundleSelector />
      </div>

      <p className="mt-10 rounded-card border border-cyber/30 bg-cyber/10 p-4 text-sm text-ink dark:text-crisp">
        This is a front-end interface demo. Connecting real Mobile Money, card, and QR
        payments requires a licensed payment gateway (e.g. Paystack or Flutterwave) and a
        backend that talks to telecom APIs — see the README for the integration plan.
      </p>
    </div>
  );
}
