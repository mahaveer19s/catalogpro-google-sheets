import Link from "next/link";
import { businessName } from "@/lib/format";
import { getCategories } from "@/lib/products";
import { publicConfig } from "@/lib/public-config";

export async function Footer() {
  const categories = await getCategories();
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="mb-4 text-xl font-bold">{businessName}</div>
          <p className="text-sm leading-6 text-slate-600">Premium product catalogue and lead-generation website powered by Google Sheets.</p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            <Link href="/products">Products</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Categories</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            {categories.slice(0, 6).map((category) => (
              <Link key={category} href={`/categories/${encodeURIComponent(category)}`}>{category}</Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Contact</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            <a href={publicConfig.whatsappNumber ? `https://wa.me/${publicConfig.whatsappNumber}` : "/contact"}>WhatsApp</a>
            <a href={`mailto:${publicConfig.email || "hello@example.com"}`}>{publicConfig.email || "hello@example.com"}</a>
            <a href={`tel:${publicConfig.phoneNumber}`}>{publicConfig.phoneNumber || "+91 99999 99999"}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        Copyright {new Date().getFullYear()} {businessName}. All rights reserved.
      </div>
    </footer>
  );
}
