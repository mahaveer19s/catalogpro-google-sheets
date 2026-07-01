import type { Product } from "@/lib/types";
import { publicConfig } from "@/lib/public-config";

export const siteUrl = publicConfig.siteUrl;
export const businessName = publicConfig.businessName;
export const tagline = publicConfig.businessTagline;
export const placeholderImage = "/placeholder-product.svg";

export function formatCurrency(value: number | null) {
  if (!value) return "Price on request";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function productUrl(product: Product) {
  return `${siteUrl}/products/${encodeURIComponent(product.id)}`;
}

export function whatsappLink(product: Product) {
  const number = product.whatsappNumber || publicConfig.whatsappNumber;
  const message = `Hello,\nI am interested in\n${product.name}\nProduct ID: ${product.id}\nPlease contact me.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formLink(product: Product) {
  const formUrl = publicConfig.googleFormUrl;
  if (!formUrl) return "#contact";
  const entries = publicConfig.formEntries;
  if (!entries.productName || !entries.productId || !entries.price || !entries.category || !entries.productUrl) return "#contact";

  const url = new URL(formUrl);
  url.searchParams.set(entries.productName, product.name);
  url.searchParams.set(entries.productId, product.id);
  url.searchParams.set(entries.price, String(product.offerPrice || product.price));
  url.searchParams.set(entries.category, product.category);
  url.searchParams.set(entries.productUrl, productUrl(product));
  return url.toString();
}

export function getProductImage(product: Product) {
  return product.images[0] || placeholderImage;
}
