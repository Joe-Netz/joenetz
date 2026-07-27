"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "./Button";

const networks = ["MTN", "Telecel", "AirtelTigo"] as const;
const bundles = [
  { gb: 1, price: 6 },
  { gb: 2, price: 11 },
  { gb: 5, price: 25 },
  { gb: 10, price: 45 },
  { gb: 20, price: 85 },
];

export default function BundleSelector() {
  const [network, setNetwork] = useState<(typeof networks)[number]>("MTN");
  const [selected, setSelected] = useState(bundles[1]);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  return (
    <div className="rounded-card border border-slate/10 bg-white p-6 shadow-elevated dark:border-white/10 dark:bg-white/5 sm:p-8">
      <div>
        <label className="text-sm font-semibold text-ink dark:text-crisp">Network</label>
        <div className="mt-2 grid grid-cols-3 gap-3">
          {networks.map((n) => (
            <button
              key={n}
              onClick={() => setNetwork(n)}
              className={`rounded-btn border px-4 py-3 text-sm font-semibold transition-colors ${
                network === n
                  ? "border-electric bg-electric/10 text-electric"
                  : "border-slate/15 text-muted hover:bg-hover dark:border-white/15 dark:text-crisp/70"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label className="text-sm font-semibold text-ink dark:text-crisp">Bundle size</label>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {bundles.map((b) => (
            <button
              key={b.gb}
              onClick={() => setSelected(b)}
              className={`rounded-btn border px-3 py-4 text-center transition-colors ${
                selected.gb === b.gb
                  ? "border-electric bg-electric/10"
                  : "border-slate/15 hover:bg-hover dark:border-white/15"
              }`}
            >
              <p className="font-display font-bold text-ink dark:text-crisp">{b.gb}GB</p>
              <p className="mt-0.5 text-xs text-muted dark:text-crisp/60">GH₵{b.price}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="phone" className="text-sm font-semibold text-ink dark:text-crisp">
          Phone number
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="024 000 0000"
          className="mt-2 w-full rounded-btn border border-slate/15 px-4 py-3 text-sm focus:border-electric focus:outline-none dark:border-white/15 dark:bg-transparent dark:text-crisp"
        />
      </div>

      <div className="mt-8 flex items-center justify-between rounded-btn bg-hover px-5 py-4 dark:bg-white/5">
        <span className="text-sm text-muted dark:text-crisp/60">Total</span>
        <span className="font-display text-xl font-bold text-ink dark:text-crisp">
          GH₵{selected.price}
        </span>
      </div>

      <Button
        onClick={() => setStatus(phone.length >= 9 ? "success" : "idle")}
        variant="primary"
        className="mt-6 w-full"
      >
        Buy {selected.gb}GB on {network}
      </Button>

      {status === "success" && (
        <div className="mt-4 flex items-center gap-2 rounded-btn bg-mint/10 px-4 py-3 text-sm font-medium text-mint">
          <CheckCircle2 size={18} />
          Order created — connect a real payment gateway to complete delivery.
        </div>
      )}
    </div>
  );
}
