import type { Product } from "@/lib/types";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const businessName = process.env.NEXT_PUBLIC_BUSINESS_NAME || "CatalogPro India";
export const tagline = process.env.NEXT_PUBLIC_BUSINESS_TAGLINE || "Premium catalogues powered by Google Sheets";

export function formatCurrency(value: number | null) {
  if (!value) return "Price on request";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function productUrl(product: Product) {
  return `${siteUrl}/products/${encodeURIComponent(product.id)}`;
}

export function whatsappLink(product: Product) {
  const number = product.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const message = `Hello,\nI am interested in\n${product.name}\nProduct ID: ${product.id}\nPlease contact me.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formLink(product: Product) {
  const formUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "";
  if (!formUrl) return "#contact";

  const url = new URL(formUrl);
  const entries = {
    [process.env.NEXT_PUBLIC_FORM_PRODUCT_NAME_ENTRY || "product_name"]: product.name,
    [process.env.NEXT_PUBLIC_FORM_PRODUCT_ID_ENTRY || "product_id"]: product.id,
    [process.env.NEXT_PUBLIC_FORM_PRICE_ENTRY || "price"]: String(product.offerPrice || product.price || ""),
    [process.env.NEXT_PUBLIC_FORM_CATEGORY_ENTRY || "category"]: product.category,
    [process.env.NEXT_PUBLIC_FORM_PRODUCT_URL_ENTRY || "product_url"]: productUrl(product)
  };

  Object.entries(entries).forEach(([key, value]) => {
    if (key && value) url.searchParams.set(key, value);
  });
  return url.toString();
}
