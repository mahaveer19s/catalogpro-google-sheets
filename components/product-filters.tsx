"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/types";

function filterClientProducts(
  products: Product[],
  filters: { search?: string; category?: string; sort?: "newest" | "price-low" | "price-high" | "name"; featured?: boolean; maxPrice?: number }
) {
  const query = (filters.search || "").toLowerCase();
  let result = products.filter((product) => {
    const searchable = `${product.name} ${product.category} ${product.shortDescription} ${product.id}`.toLowerCase();
    const price = product.offerPrice || product.price;
    return (
      (!query || searchable.includes(query)) &&
      (!filters.category || product.category === filters.category) &&
      (!filters.featured || product.featured) &&
      (!filters.maxPrice || price <= filters.maxPrice)
    );
  });

  if (filters.sort === "price-low") result = [...result].sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
  if (filters.sort === "price-high") result = [...result].sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
  if (filters.sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  return result;
}

export function ProductFilters({ products, categories, initialCategory }: { products: Product[]; categories: string[]; initialCategory?: string }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory || "");
  const [sort, setSort] = useState<"newest" | "price-low" | "price-high" | "name">("newest");
  const [featured, setFeatured] = useState(false);
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = useMemo(
    () => filterClientProducts(products, { search, category, sort, featured, maxPrice: maxPrice ? Number(maxPrice) : undefined }),
    [products, search, category, sort, featured, maxPrice]
  );

  const clear = () => {
    setSearch("");
    setCategory(initialCategory || "");
    setSort("newest");
    setFeatured(false);
    setMaxPrice("");
  };

  return (
    <div>
      <div className="sticky top-24 z-30 mb-8 rounded-3xl border border-white/70 bg-white/85 p-3 shadow-lg backdrop-blur-xl">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto_auto]">
          <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <Search size={18} className="text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="w-full bg-transparent text-sm outline-none" />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none">
            <option value="">All categories</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none">
            <option value="newest">Newest</option>
            <option value="price-low">Price low to high</option>
            <option value="price-high">Price high to low</option>
            <option value="name">Name A-Z</option>
          </select>
          <input value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} inputMode="numeric" placeholder="Max price" className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none" />
          <button onClick={() => setFeatured(!featured)} className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${featured ? "bg-brand-600 text-white" : "bg-slate-100 text-ink"}`}>
            <SlidersHorizontal size={17} /> Featured
          </button>
          <button onClick={clear} className="grid place-items-center rounded-2xl bg-slate-100 px-4 py-3 text-slate-600" aria-label="Clear filters">
            <X size={18} />
          </button>
        </div>
      </div>

      {filtered.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-3xl">?</div>
          <h3 className="text-2xl font-bold">No products found</h3>
          <p className="mt-2 text-slate-600">Try clearing filters or changing the search term.</p>
        </div>
      )}
    </div>
  );
}
