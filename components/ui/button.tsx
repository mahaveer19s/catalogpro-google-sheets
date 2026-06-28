import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, children, variant = "dark" }: { href: string; children: ReactNode; variant?: "dark" | "light" | "outline" }) {
  const styles = {
    dark: "bg-ink text-white shadow-glow hover:-translate-y-0.5",
    light: "bg-white text-ink shadow-premium hover:-translate-y-0.5",
    outline: "border border-slate-300 bg-white/70 text-ink hover:border-brand-500"
  };

  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition ${styles[variant]}`}>
      {children}
    </Link>
  );
}
