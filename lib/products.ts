import { getSheetProducts } from "@/lib/google-sheets";
import type { Product, ProductFilters } from "@/lib/types";

export async function getProducts(): Promise<Product[]> {
  return getSheetProducts();
}

export async function getProduct(id: string) {
  const products = await getProducts();
  return products.find((product) => product.id.toLowerCase() === decodeURIComponent(id).toLowerCase());
}

export async function getCategories() {
  const products = await getProducts();
  return Array.from(new Set(products.map((product) => product.category))).sort();
}

export function getFeaturedProducts(products: Product[], limit?: number) {
  const featured = products.filter((product) => product.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getLatestProducts(products: Product[], limit?: number) {
  const latest = [...products].reverse();
  return typeof limit === "number" ? latest.slice(0, limit) : latest;
}

export function getProductsByCategory(products: Product[], category: string, limit?: number) {
  const matches = products.filter((product) => product.category.toLowerCase() === category.toLowerCase());
  return typeof limit === "number" ? matches.slice(0, limit) : matches;
}

export function filterProducts(products: Product[], filters: ProductFilters) {
  const query = (filters.search || "").toLowerCase();
  let result = products.filter((product) => {
    const searchable = `${product.name} ${product.category} ${product.shortDescription} ${product.id}`.toLowerCase();
    const price = product.offerPrice || product.price || 0;
    return (
      (!query || searchable.includes(query)) &&
      (!filters.category || product.category === filters.category) &&
      (!filters.featured || product.featured) &&
      (!filters.maxPrice || price <= filters.maxPrice)
    );
  });

  if (filters.sort === "price-low") result = result.sort((a, b) => (a.offerPrice || a.price || 0) - (b.offerPrice || b.price || 0));
  if (filters.sort === "price-high") result = result.sort((a, b) => (b.offerPrice || b.price || 0) - (a.offerPrice || a.price || 0));
  if (filters.sort === "name") result = result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
