"use client";

import { motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { businessName } from "@/lib/format";
import { publicConfig } from "@/lib/public-config";

const nav = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Categories", "/categories"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const whatsapp = publicConfig.whatsappNumber;

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-3">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 shadow-sm">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">CP</span>
          <span>{businessName}</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="relative transition hover:text-brand-600">
              {label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Link href={whatsapp ? `https://wa.me/${whatsapp}` : "/contact"} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold hover:border-brand-500">
            WhatsApp
          </Link>
          <Link href="/contact" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-glow">
            Book Now
          </Link>
        </div>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="glass mx-4 mt-2 rounded-2xl p-4 md:hidden">
          <div className="grid gap-2">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-medium hover:bg-white">
                {label}
              </Link>
            ))}
            <Link href={`tel:${publicConfig.phoneNumber}`} className="mt-2 flex items-center gap-2 rounded-xl bg-ink px-3 py-3 font-semibold text-white">
              <Phone size={18} /> Call Now
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
