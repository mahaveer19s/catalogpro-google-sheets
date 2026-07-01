import { ArrowRight, CheckCircle2, Sparkles, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductsUnavailable } from "@/components/products-unavailable";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { businessName, siteUrl, tagline } from "@/lib/format";
import { getCategories, getFeaturedProducts, getLatestProducts, getProducts } from "@/lib/products";
import { publicConfig } from "@/lib/public-config";

export const revalidate = 300;

const benefits = [
  { title: "No admin panel", text: "Business owners update rows in Google Sheets and the website refreshes automatically.", Icon: Users },
  { title: "Lead focused", text: "Every product drives action through Google Forms, WhatsApp, phone, and share flows.", Icon: TrendingUp },
  { title: "Premium performance", text: "Built with Next.js App Router, ISR, image optimization, metadata, and schema.", Icon: CheckCircle2 }
];

export default async function Home() {
  const products = await getProducts();
  const categories = await getCategories();
  const featured = getFeaturedProducts(products, 6);
  const latest = getLatestProducts(products, 6);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: businessName, url: siteUrl, email: publicConfig.email, address: publicConfig.address, contactPoint: { "@type": "ContactPoint", telephone: publicConfig.phoneNumber, contactType: "sales" } }} />
      <section className="premium-gradient relative overflow-hidden px-4 pb-20 pt-36 md:pt-44">
        <div className="absolute left-10 top-36 h-24 w-24 rounded-full bg-brand-500/20 blur-2xl" />
        <div className="absolute right-16 top-28 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white bg-white/70 px-4 py-2 text-sm font-bold text-brand-700 shadow-sm">
              <Sparkles size={16} /> Google Sheets powered catalog
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-ink md:text-7xl">
              Premium product catalogues for ambitious Indian businesses.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">{tagline}. Update products, pricing, images, categories, and enquiries without touching code.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book Now</ButtonLink>
              <ButtonLink href="/products" variant="light">Explore Products</ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[2rem] bg-white/70 p-3 shadow-premium backdrop-blur-xl">
              <div className="grid gap-3">
                {latest.slice(0, 3).map((product) => (
                  <Link key={product.id} href={`/products/${encodeURIComponent(product.id)}`} className="flex items-center gap-4 rounded-3xl bg-white p-4 transition hover:-translate-y-1">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 font-black text-brand-600">{product.category.slice(0, 2).toUpperCase()}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{product.name}</p>
                      <p className="truncate text-sm text-slate-500">{product.shortDescription}</p>
                    </div>
                    <ArrowRight size={18} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {products.length === 0 ? (
        <section className="px-4 py-20">
          <div className="mx-auto max-w-7xl">
            <ProductsUnavailable />
          </div>
        </section>
      ) : (
        <section className="px-4 py-20">
          <SectionHeading eyebrow="Categories" title="Browse by business line" text="Categories are generated automatically from the connected Google Sheet." />
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category} href={`/categories/${encodeURIComponent(category)}`} className="group rounded-3xl border border-white bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
                <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-ink font-bold text-white">{category.slice(0, 2).toUpperCase()}</div>
                <h3 className="text-xl font-bold">{category}</h3>
                <p className="mt-2 text-sm text-slate-500">View products <ArrowRight className="inline" size={15} /></p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featured.length > 0 && <section className="bg-white px-4 py-20">
        <SectionHeading eyebrow="Featured" title="High-converting product cards" text="Designed for enquiry, booking, WhatsApp conversations, and product discovery." />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>}

      {latest.length > 0 && <section className="px-4 py-20">
        <SectionHeading eyebrow="Latest" title="Recently added products" text="Latest rows from the Google Sheet appear here automatically." />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>}

      <section className="bg-white px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          {benefits.map(({ title, text, Icon }) => (
            <div key={title} className="rounded-3xl bg-white p-8 shadow-sm">
              <Icon className="mb-6 text-brand-600" size={32} />
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink px-4 py-20 text-white">
        <SectionHeading eyebrow="Process" title="From sheet edit to customer enquiry" text="A simple operating model for teams that want speed without technical overhead." />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {["Edit Google Sheet", "Website refreshes", "Customer explores", "Lead reaches you"].map((step, index) => (
            <div key={step} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-8 text-5xl font-black text-white/20">0{index + 1}</div>
              <h3 className="text-xl font-bold">{step}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20">
        <SectionHeading eyebrow="FAQ" title="Built for non-technical teams" />
        <div className="mx-auto grid max-w-4xl gap-4">
          {[
            ["Do I need a database?", "No. Products load from Google Sheets and enquiries can be stored by Google Forms."],
            ["Can I change product images?", "Yes. Paste direct image URLs into Image1 to Image4 columns."],
            ["Will it work on Vercel?", "Yes. Add environment variables and deploy the project as a standard Next.js app."]
          ].map(([question, answer]) => (
            <div key={question} className="rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">{question}</h3>
              <p className="mt-2 text-slate-600">{answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
