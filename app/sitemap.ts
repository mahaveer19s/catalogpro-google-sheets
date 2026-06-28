import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/format";
import { getCategories, getProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const categories = await getCategories();
  const staticRoutes = ["", "/products", "/categories", "/about", "/contact"];

  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date() })),
    ...products.map((product) => ({ url: `${siteUrl}/products/${encodeURIComponent(product.id)}`, lastModified: new Date() })),
    ...categories.map((category) => ({ url: `${siteUrl}/categories/${encodeURIComponent(category)}`, lastModified: new Date() }))
  ];
}
