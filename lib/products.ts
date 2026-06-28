import { sampleProducts } from "@/lib/sample-data";
import type { Product, ProductFilters } from "@/lib/types";

const headers = [
  "Product ID",
  "Category",
  "Product Name",
  "Short Description",
  "Full Description",
  "Price",
  "Offer Price",
  "WhatsApp Number",
  "Book Button Text",
  "Image1",
  "Image2",
  "Image3",
  "Image4",
  "Status",
  "Featured",
  "SEO Title",
  "SEO Description",
  "SEO Keywords"
] as const;

const toNumber = (value?: string): number | null => {
  if (!value) return null;
  const normalized = value.replace(/[^\d.]/g, "");
  return normalized ? Number(normalized) : null;
};

const truthy = (value?: string) => ["true", "yes", "1", "featured"].includes((value || "").toLowerCase().trim());

const rowToProduct = (row: string[]): Product => {
  const record = Object.fromEntries(headers.map((header, index) => [header, row[index] || ""]));
  return {
    id: record["Product ID"].trim(),
    category: record.Category.trim() || "General",
    name: record["Product Name"].trim(),
    shortDescription: record["Short Description"].trim(),
    fullDescription: record["Full Description"].trim(),
    price: toNumber(record.Price),
    offerPrice: toNumber(record["Offer Price"]),
    whatsappNumber: record["WhatsApp Number"].replace(/[^\d]/g, ""),
    bookButtonText: record["Book Button Text"].trim() || "Book Now",
    images: [record.Image1, record.Image2, record.Image3, record.Image4].map((image) => image.trim()).filter(Boolean),
    status: record.Status.trim() || "Active",
    featured: truthy(record.Featured),
    seoTitle: record["SEO Title"].trim(),
    seoDescription: record["SEO Description"].trim(),
    seoKeywords: record["SEO Keywords"].split(",").map((keyword) => keyword.trim()).filter(Boolean)
  };
};

export async function getProducts(): Promise<Product[]> {
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const range = process.env.GOOGLE_SHEET_RANGE || "Products!A:R";

  if (!apiKey || !sheetId) return sampleProducts;

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
  const response = await fetch(url, { next: { revalidate: 300 } });

  if (!response.ok) return sampleProducts;

  const payload = (await response.json()) as { values?: string[][] };
  const rows = payload.values || [];
  const dataRows = rows[0]?.[0] === "Product ID" ? rows.slice(1) : rows;

  return dataRows.map(rowToProduct).filter((product) => product.id && product.name && product.status.toLowerCase() === "active");
}

export async function getProduct(id: string) {
  const products = await getProducts();
  return products.find((product) => product.id.toLowerCase() === decodeURIComponent(id).toLowerCase());
}

export async function getCategories() {
  const products = await getProducts();
  return Array.from(new Set(products.map((product) => product.category))).sort();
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
