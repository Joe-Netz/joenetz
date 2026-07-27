import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "success" | "warning" | "danger" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white hover:bg-[#1d4ed8] shadow-soft hover:shadow-elevated",
  secondary:
    "bg-white text-slate border border-slate/20 hover:bg-hover dark:bg-transparent dark:text-crisp dark:border-white/20",
  success: "bg-mint text-white hover:brightness-95",
  warning: "bg-cyber text-ink hover:brightness-95",
  danger: "bg-danger text-white hover:brightness-95",
  ghost: "bg-transparent text-electric hover:bg-electric/10",
};

export default function Button({
  href,
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-btn px-6 py-3 font-semibold text-sm transition-all duration-200 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
