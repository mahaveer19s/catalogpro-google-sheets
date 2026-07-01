import { unstable_cache } from "next/cache";
import { getSheetConfig } from "@/lib/env";
import type { Product } from "@/lib/types";

const SHEET_HEADERS = [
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

type SheetHeader = (typeof SHEET_HEADERS)[number];
type SheetRecord = Record<SheetHeader, string>;
type SheetsApiResponse = { values?: unknown };
type FetchMode = "cached" | "debug";

export type GoogleSheetsDebugResult = {
  ok: boolean;
  status?: number;
  statusText?: string;
  sheetIdConfigured: boolean;
  apiKeyConfigured: boolean;
  range: string;
  rowCount: number;
  productCount: number;
  headerValid: boolean;
  expectedHeaders: readonly string[];
  receivedHeaders: string[];
  productsPreview: Pick<Product, "id" | "name" | "category" | "price" | "offerPrice" | "featured">[];
  error?: string;
  hint?: string;
};

let lastGoodProducts: Product[] | null = null;

function normalizeMatrix(value: unknown): string[][] | null {
  if (!Array.isArray(value)) return null;
  const rows: string[][] = [];
  for (const row of value) {
    if (!Array.isArray(row)) return null;
    rows.push(row.map((cell) => String(cell ?? "")));
  }
  return rows;
}

function validateHeaders(row: string[], shouldLog = true) {
  const actual = row.slice(0, SHEET_HEADERS.length).map((header) => header.trim());
  const requiredHeaders = SHEET_HEADERS.filter((header) => header !== "SEO Keywords");
  const mismatches = requiredHeaders.filter((header, index) => actual[index] !== header);
  if (!mismatches.length) return true;

  if (shouldLog) {
    console.error(
      `[google-sheets] Invalid Google Sheet headers. Expected exact columns: ${SHEET_HEADERS.join(", ")}. Received: ${actual.join(", ")}`
    );
  }
  return false;
}

function logOptionalHeaderWarnings(row: string[]) {
  if ((row[17] || "").trim() !== "SEO Keywords") {
    console.warn("[google-sheets] Optional header SEO Keywords is missing in column R. Products will still load, but keyword metadata will be empty.");
  }
}

function toRecord(row: string[]): SheetRecord {
  return Object.fromEntries(SHEET_HEADERS.map((header, index) => [header, row[index]?.trim() || ""])) as SheetRecord;
}

function parsePrice(value: string, fieldName: "Price" | "Offer Price", productId: string): number | null {
  if (!value) return null;
  const normalized = value.replace(/,/g, "").replace(/[^\d.]/g, "");
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) {
    console.warn(`[google-sheets] Skipping row ${productId || "(missing id)"} because ${fieldName} is invalid: "${value}"`);
    return null;
  }
  return parsed;
}

function isActive(value: string) {
  return value.trim().toLowerCase() === "active";
}

function parseFeatured(value: string) {
  return value.trim().toLowerCase() === "true";
}

function safeImageUrls(record: SheetRecord) {
  return [record.Image1, record.Image2, record.Image3, record.Image4].filter((image) => {
    if (!image) return false;
    try {
      const url = new URL(image);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      console.warn(`[google-sheets] Ignoring invalid image URL for ${record["Product ID"]}: ${image}`);
      return false;
    }
  });
}

function rowToProduct(row: string[], rowNumber: number): Product | null {
  const record = toRecord(row);
  const id = record["Product ID"];

  if (!isActive(record.Status)) return null;
  if (!id || !record["Product Name"] || !record.Category) {
    console.warn(`[google-sheets] Skipping row ${rowNumber} because Product ID, Product Name, or Category is missing.`);
    return null;
  }

  const price = parsePrice(record.Price, "Price", id);
  if (price === null) return null;
  const offerPrice = record["Offer Price"] ? parsePrice(record["Offer Price"], "Offer Price", id) : null;
  if (record["Offer Price"] && offerPrice === null) return null;

  return {
    id,
    category: record.Category,
    name: record["Product Name"],
    shortDescription: record["Short Description"],
    fullDescription: record["Full Description"],
    price,
    offerPrice,
    whatsappNumber: record["WhatsApp Number"].replace(/[^\d]/g, ""),
    bookButtonText: record["Book Button Text"] || "Book Now",
    images: safeImageUrls(record),
    status: "Active",
    featured: parseFeatured(record.Featured),
    seoTitle: record["SEO Title"],
    seoDescription: record["SEO Description"],
    seoKeywords: record["SEO Keywords"].split(",").map((keyword) => keyword.trim()).filter(Boolean)
  };
}

function buildSheetsUrl(sheetId: string, range: string, apiKey: string) {
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(range)}`);
  url.searchParams.set("key", apiKey);
  return url;
}

function getGoogleSheetsHint(status?: number) {
  if (status === 400) return "Check GOOGLE_SHEET_RANGE and the tab name. The tab should usually be Products and the range Products!A:R.";
  if (status === 403) {
    return "Google rejected access. Enable Google Sheets API, make the Sheet Anyone with link -> Viewer, or remove/fix API key restrictions.";
  }
  if (status === 404) return "The Sheet ID was not found. Check GOOGLE_SHEET_ID and make sure only the ID between /d/ and /edit is used.";
  if (status === 429) return "Google Sheets quota or rate limit was reached. Wait and retry, or reduce refresh frequency.";
  return "Check Google Sheets API key, Sheet sharing, Sheet ID, and range.";
}

function logProducts(products: Product[]) {
  console.info(`[google-sheets] Parsed ${products.length} active product(s) from Google Sheets.`);
  if (products.length) {
    console.table(
      products.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        offerPrice: product.offerPrice ?? "",
        stockStatus: product.status,
        featured: product.featured
      }))
    );
  }
}

async function readProductsFromGoogleSheets(mode: FetchMode): Promise<{ products: Product[]; debug: GoogleSheetsDebugResult }> {
  const { config, errors } = getSheetConfig();
  if (!config) {
    const error = `Missing env: ${errors.join(", ")}`;
    console.error(`[google-sheets] Cannot fetch products. ${error}`);
    return {
      products: lastGoodProducts ?? [],
      debug: {
        ok: false,
        sheetIdConfigured: Boolean(process.env.GOOGLE_SHEET_ID),
        apiKeyConfigured: Boolean(process.env.GOOGLE_SHEETS_API_KEY),
        range: process.env.GOOGLE_SHEET_RANGE || "Products!A:R",
        rowCount: 0,
        productCount: lastGoodProducts?.length ?? 0,
        headerValid: false,
        expectedHeaders: SHEET_HEADERS,
        receivedHeaders: [],
        productsPreview: [],
        error,
        hint: "Fill GOOGLE_SHEETS_API_KEY and GOOGLE_SHEET_ID in .env.local, then restart the dev server."
      }
    };
  }

  const url = buildSheetsUrl(config.sheetId, config.range, config.apiKey);
  console.info(`[google-sheets] Fetching products. sheetId=${config.sheetId}, range=${config.range}, mode=${mode}`);

  try {
    const response = await fetch(url, mode === "cached" ? { next: { revalidate: 300 } } : { cache: "no-store" });
    if (!response.ok) {
      const body = await response.text();
      const safeBody = body.slice(0, 600);
      const hint = getGoogleSheetsHint(response.status);
      console.error(`[google-sheets] Google Sheets API failed with ${response.status}: ${response.statusText}. ${hint}`);
      console.error(`[google-sheets] Google response body: ${safeBody}`);
      return {
        products: lastGoodProducts ?? [],
        debug: {
          ok: false,
          status: response.status,
          statusText: response.statusText,
          sheetIdConfigured: true,
          apiKeyConfigured: true,
          range: config.range,
          rowCount: 0,
          productCount: lastGoodProducts?.length ?? 0,
          headerValid: false,
          expectedHeaders: SHEET_HEADERS,
          receivedHeaders: [],
          productsPreview: [],
          error: safeBody || `${response.status} ${response.statusText}`,
          hint
        }
      };
    }

    const payload = (await response.json()) as SheetsApiResponse;
    const rows = normalizeMatrix(payload.values);
    if (!rows) {
      console.error("[google-sheets] Malformed Google Sheets API response. Expected values to be a string matrix.");
      return {
        products: lastGoodProducts ?? [],
        debug: {
          ok: false,
          status: response.status,
          statusText: response.statusText,
          sheetIdConfigured: true,
          apiKeyConfigured: true,
          range: config.range,
          rowCount: 0,
          productCount: lastGoodProducts?.length ?? 0,
          headerValid: false,
          expectedHeaders: SHEET_HEADERS,
          receivedHeaders: [],
          productsPreview: [],
          error: "Malformed Google Sheets API response. Expected values array.",
          hint: "Check that the range points to a normal Google Sheet tab with row data."
        }
      };
    }

    const headerValid = rows.length > 0 && validateHeaders(rows[0]);
    if (headerValid) logOptionalHeaderWarnings(rows[0]);
    if (!rows.length || !headerValid) {
      return {
        products: lastGoodProducts ?? [],
        debug: {
          ok: false,
          status: response.status,
          statusText: response.statusText,
          sheetIdConfigured: true,
          apiKeyConfigured: true,
          range: config.range,
          rowCount: rows.length,
          productCount: lastGoodProducts?.length ?? 0,
          headerValid: false,
          expectedHeaders: SHEET_HEADERS,
          receivedHeaders: rows[0] ?? [],
          productsPreview: [],
          error: rows.length ? "Invalid Google Sheet headers." : "No rows returned from Google Sheets.",
          hint: "Row 1 must contain the exact required headers in the same order."
        }
      };
    }

    const products = rows
      .slice(1)
      .map((row, index) => rowToProduct(row, index + 2))
      .filter((product): product is Product => Boolean(product));

    lastGoodProducts = products;
    logProducts(products);
    return {
      products,
      debug: {
        ok: true,
        status: response.status,
        statusText: response.statusText,
        sheetIdConfigured: true,
        apiKeyConfigured: true,
        range: config.range,
        rowCount: rows.length,
        productCount: products.length,
        headerValid: true,
        expectedHeaders: SHEET_HEADERS,
        receivedHeaders: rows[0],
        productsPreview: products.slice(0, 10).map((product) => ({
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          offerPrice: product.offerPrice,
          featured: product.featured
        }))
      }
    };
  } catch (error) {
    console.error("[google-sheets] Failed to fetch products from Google Sheets.", error);
    return {
      products: lastGoodProducts ?? [],
      debug: {
        ok: false,
        sheetIdConfigured: true,
        apiKeyConfigured: true,
        range: config.range,
        rowCount: 0,
        productCount: lastGoodProducts?.length ?? 0,
        headerValid: false,
        expectedHeaders: SHEET_HEADERS,
        receivedHeaders: [],
        productsPreview: [],
        error: error instanceof Error ? error.message : "Unknown Google Sheets fetch error.",
        hint: "If this only happens locally, the sandbox/network may be blocking outbound requests. On Vercel it should work after Google permissions are fixed."
      }
    };
  }
}

async function fetchProductsFromGoogleSheets(): Promise<Product[]> {
  const result = await readProductsFromGoogleSheets("cached");
  return result.products;
}

export async function debugGoogleSheetsConnection() {
  return readProductsFromGoogleSheets("debug");
}

export const getSheetProducts = unstable_cache(fetchProductsFromGoogleSheets, ["google-sheet-products"], {
  revalidate: 300,
  tags: ["products"]
});

export { SHEET_HEADERS };
