import "server-only";

export type ServerSheetConfig = {
  apiKey: string;
  sheetId: string;
  range: string;
};

const missing = (name: string, value?: string) => (!value || value.trim() === "" ? name : null);

export function getSheetConfig(): { config: ServerSheetConfig | null; errors: string[] } {
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY?.trim();
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim();
  const range = process.env.GOOGLE_SHEET_RANGE?.trim() || "Products!A:R";
  const errors = [missing("GOOGLE_SHEETS_API_KEY", apiKey), missing("GOOGLE_SHEET_ID", sheetId)].filter(Boolean) as string[];

  if (errors.length) return { config: null, errors };
  return { config: { apiKey: apiKey as string, sheetId: sheetId as string, range }, errors: [] };
}

export function getPublicConfigWarnings() {
  return [
    missing("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL),
    missing("NEXT_PUBLIC_BUSINESS_NAME", process.env.NEXT_PUBLIC_BUSINESS_NAME),
    missing("NEXT_PUBLIC_BUSINESS_TAGLINE", process.env.NEXT_PUBLIC_BUSINESS_TAGLINE),
    missing("NEXT_PUBLIC_WHATSAPP_NUMBER", process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    missing("NEXT_PUBLIC_GOOGLE_FORM_URL", process.env.NEXT_PUBLIC_GOOGLE_FORM_URL),
    missing("NEXT_PUBLIC_FORM_PRODUCT_NAME_ENTRY", process.env.NEXT_PUBLIC_FORM_PRODUCT_NAME_ENTRY),
    missing("NEXT_PUBLIC_FORM_PRODUCT_ID_ENTRY", process.env.NEXT_PUBLIC_FORM_PRODUCT_ID_ENTRY),
    missing("NEXT_PUBLIC_FORM_PRICE_ENTRY", process.env.NEXT_PUBLIC_FORM_PRICE_ENTRY),
    missing("NEXT_PUBLIC_FORM_CATEGORY_ENTRY", process.env.NEXT_PUBLIC_FORM_CATEGORY_ENTRY),
    missing("NEXT_PUBLIC_FORM_PRODUCT_URL_ENTRY", process.env.NEXT_PUBLIC_FORM_PRODUCT_URL_ENTRY)
  ].filter(Boolean) as string[];
}

export function logStartupValidation() {
  const { errors } = getSheetConfig();
  const warnings = getPublicConfigWarnings();
  if (errors.length) {
    console.error(`[env] Missing required Google Sheets variables: ${errors.join(", ")}. Products will be temporarily unavailable until configured.`);
  }
  if (warnings.length) {
    console.warn(`[env] Missing public configuration variables: ${warnings.join(", ")}. Safe defaults or disabled links will be used.`);
  }
}
