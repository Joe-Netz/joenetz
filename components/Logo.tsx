import Image from "next/image";
import Link from "next/link";

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="JoeNetz home">
      <Image
        src="/logo.png"
        alt="JoeNetz logo"
        width={size}
        height={size}
        priority
        className="rounded-full"
      />
      <span className="font-display font-bold text-lg tracking-tight hidden sm:inline">
        <span className="text-ink dark:text-crisp">Joe</span>
        <span className="text-electric">Netz</span>
      </span>
    </Link>
  );
}
