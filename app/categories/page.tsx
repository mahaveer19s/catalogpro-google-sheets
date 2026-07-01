import Link from "next/link";
import { ProductsUnavailable } from "@/components/products-unavailable";
import { SectionHeading } from "@/components/section-heading";
import { getCategories, getProducts } from "@/lib/products";

export const revalidate = 300;

export default async function CategoriesPage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <SectionHeading eyebrow="Categories" title="Shop by category" text="Reusable category pages are created automatically from the Google Sheet." />
      {products.length === 0 ? <div className="mx-auto max-w-7xl"><ProductsUnavailable /></div> : <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link key={category} href={`/categories/${encodeURIComponent(category)}`} className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
            <div className="text-4xl font-black text-brand-600">{products.filter((product) => product.category === category).length}</div>
            <h2 className="mt-6 text-2xl font-bold">{category}</h2>
            <p className="mt-2 text-sm text-slate-500">View catalogue</p>
          </Link>
        ))}
      </div>}
    </section>
  );
}
