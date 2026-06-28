export type Product = {
  id: string;
  category: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number | null;
  offerPrice: number | null;
  whatsappNumber: string;
  bookButtonText: string;
  images: string[];
  status: "Active" | "Inactive" | string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
};

export type ProductFilters = {
  search?: string;
  category?: string;
  sort?: "newest" | "price-low" | "price-high" | "name";
  featured?: boolean;
  maxPrice?: number;
};
