import type { Metadata } from "next";
import { ProductFilters } from "@/components/product-filters";
import { ProductsUnavailable } from "@/components/products-unavailable";
import { SectionHeading } from "@/components/section-heading";
import { getCategories, getProducts } from "@/lib/products";

type Props = { params: Promise<{ category: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const name = decodeURIComponent(category);
  return { title: `${name} Products`, description: `Browse ${name} products, pricing, details, and enquiries.` };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const name = decodeURIComponent(category);
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <SectionHeading eyebrow="Category" title={name} text="Filtered instantly from the same Google Sheet catalogue." />
      <div className="mx-auto max-w-7xl">
        {products.length > 0 ? <ProductFilters products={products} categories={categories} initialCategory={name} /> : <ProductsUnavailable />}
      </div>
    </section>
  );
}
