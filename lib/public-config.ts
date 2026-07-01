export type PublicAppConfig = {
  siteUrl: string;
  businessName: string;
  businessTagline: string;
  whatsappNumber: string;
  phoneNumber: string;
  email: string;
  address: string;
  googleMapsEmbedUrl: string;
  googleFormUrl: string;
  formEntries: {
    productName: string;
    productId: string;
    price: string;
    category: string;
    productUrl: string;
  };
};

export const publicConfig: PublicAppConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  businessName: process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "CatalogPro India",
  businessTagline: process.env.NEXT_PUBLIC_BUSINESS_TAGLINE?.trim() || "Premium catalogues powered by Google Sheets",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^\d]/g, ""),
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() || "",
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "",
  address: process.env.NEXT_PUBLIC_ADDRESS?.trim() || "",
  googleMapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || "",
  googleFormUrl: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL?.trim() || "",
  formEntries: {
    productName: process.env.NEXT_PUBLIC_FORM_PRODUCT_NAME_ENTRY?.trim() || "",
    productId: process.env.NEXT_PUBLIC_FORM_PRODUCT_ID_ENTRY?.trim() || "",
    price: process.env.NEXT_PUBLIC_FORM_PRICE_ENTRY?.trim() || "",
    category: process.env.NEXT_PUBLIC_FORM_CATEGORY_ENTRY?.trim() || "",
    productUrl: process.env.NEXT_PUBLIC_FORM_PRODUCT_URL_ENTRY?.trim() || ""
  }
};
