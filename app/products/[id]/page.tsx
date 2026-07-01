import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { LeadButtons } from "@/components/lead-buttons";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { ProductsUnavailable } from "@/components/products-unavailable";
import { formatCurrency, productUrl, siteUrl } from "@/lib/format";
import { getProduct, getProducts } from "@/lib/products";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return {};
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    keywords: product.seoKeywords,
    alternates: { canonical: productUrl(product) },
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.shortDescription,
      images: product.images.slice(0, 1),
      url: productUrl(product),
      type: "website"
    }
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  const products = await getProducts();
  if (!product && products.length === 0) {
    return (
      <section className="premium-gradient min-h-screen px-4 pb-20 pt-36">
        <div className="mx-auto max-w-7xl">
          <ProductsUnavailable />
        </div>
      </section>
    );
  }
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const productPageUrl = productUrl(product);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: product.name, sku: product.id, category: product.category, image: product.images, description: product.fullDescription || product.shortDescription, offers: { "@type": "Offer", priceCurrency: "INR", price: product.offerPrice || product.price, availability: "https://schema.org/InStock", url: productPageUrl } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` }, { "@type": "ListItem", position: 3, name: product.name, item: productPageUrl }] }} />
      <section className="premium-gradient px-4 pb-16 pt-36">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <ProductGallery images={product.images} name={product.name} />
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700">{product.category}</div>
            <h1 className="text-4xl font-black tracking-tight text-ink md:text-6xl">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">{product.shortDescription}</p>
            <div className="mt-6 flex items-end gap-3">
              <span className="text-4xl font-black text-ink">{formatCurrency(product.offerPrice || product.price)}</span>
              {product.offerPrice && product.price && <span className="pb-1 text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>}
            </div>
            <div className="mt-8">
              <LeadButtons product={product} />
            </div>
            <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="mb-3 text-xl font-bold">Product details</h2>
              <p className="leading-8 text-slate-600">{product.fullDescription}</p>
              <div className="mt-5 grid gap-3 text-sm">
                <div className="flex justify-between border-t border-slate-100 pt-3"><span>Product ID</span><strong>{product.id}</strong></div>
                <div className="flex justify-between border-t border-slate-100 pt-3"><span>Category</span><strong>{product.category}</strong></div>
                <div className="flex justify-between border-t border-slate-100 pt-3"><span>Status</span><strong>Available</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-8 text-3xl font-bold">Related products</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </div>
        </section>
      )}
      <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
        <LeadButtons product={product} />
      </div>
    </>
  );
}
