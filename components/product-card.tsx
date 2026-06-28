import { ArrowUpRight, BadgeCheck, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency, formLink, whatsappLink } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0] || "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80";

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-premium">
      <Link href={`/products/${encodeURIComponent(product.id)}`} className="block overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image src={image} alt={product.name} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(min-width: 1024px) 33vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-700">{product.category}</div>
          {product.featured && (
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
              <BadgeCheck size={14} /> Featured
            </div>
          )}
        </div>
      </Link>
      <div className="p-5">
        <Link href={`/products/${encodeURIComponent(product.id)}`} className="text-xl font-bold tracking-tight text-ink hover:text-brand-600">
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{product.shortDescription}</p>
        <div className="mt-4 flex items-end gap-3">
          <span className="text-2xl font-black text-ink">{formatCurrency(product.offerPrice || product.price)}</span>
          {product.offerPrice && product.price && <span className="pb-1 text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <Link href={`/products/${encodeURIComponent(product.id)}`} className="rounded-full border border-slate-200 px-3 py-2 text-center text-xs font-bold transition hover:border-brand-500">
            Details
          </Link>
          <Link href={formLink(product)} target="_blank" className="rounded-full bg-ink px-3 py-2 text-center text-xs font-bold text-white transition hover:bg-brand-600">
            {product.bookButtonText}
          </Link>
          <Link href={whatsappLink(product)} target="_blank" className="grid place-items-center rounded-full bg-accent/15 text-accent transition hover:bg-accent hover:text-white" aria-label="WhatsApp">
            <MessageCircle size={18} />
          </Link>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 opacity-0 transition group-hover:opacity-100">
        <ArrowUpRight className="text-brand-600" />
      </div>
    </article>
  );
}
