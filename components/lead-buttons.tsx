"use client";

import { Copy, MessageCircle, Phone, Send, Share2 } from "lucide-react";
import Link from "next/link";
import { formLink, whatsappLink } from "@/lib/format";
import type { Product } from "@/lib/types";
import { publicConfig } from "@/lib/public-config";

export function LeadButtons({ product }: { product: Product }) {
  const copy = async () => {
    await navigator.clipboard.writeText(window.location.href);
  };

  const share = async () => {
    if (navigator.share) await navigator.share({ title: product.name, url: window.location.href });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Link href={formLink(product)} target="_blank" className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-4 text-sm font-bold text-white shadow-glow">
        <Send size={18} /> {product.bookButtonText}
      </Link>
      <Link href={whatsappLink(product)} target="_blank" className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 text-sm font-bold text-white">
        <MessageCircle size={18} /> WhatsApp
      </Link>
      <Link href={`tel:${publicConfig.phoneNumber}`} className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-4 text-sm font-bold">
        <Phone size={18} /> Call
      </Link>
      <div className="grid grid-cols-2 gap-3">
        <button onClick={share} className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-4 text-sm font-bold">
          <Share2 size={18} /> Share
        </button>
        <button onClick={copy} className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-4 text-sm font-bold">
          <Copy size={18} /> Copy
        </button>
      </div>
    </div>
  );
}
