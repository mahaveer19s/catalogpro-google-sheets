import type { Metadata } from "next";
import { ProductFilters } from "@/components/product-filters";
import { ProductsUnavailable } from "@/components/products-unavailable";
import { SectionHeading } from "@/components/section-heading";
import { businessName } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/products";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Products",
  description: `Explore the latest product catalogue from ${businessName}.`
};

export default async function ProductsPage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
      <SectionHeading eyebrow="Catalogue" title="Explore products" text="Search, filter, sort, compare pricing, and send enquiries without page reloads." />
      <div className="mx-auto max-w-7xl">
        {products.length > 0 ? <ProductFilters products={products} categories={categories} /> : <ProductsUnavailable />}
      </div>
    </section>
  );
}
