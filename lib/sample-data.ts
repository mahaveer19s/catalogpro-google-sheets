import type { Product } from "@/lib/types";

export const sampleProducts: Product[] = [
  {
    id: "MOD-SOFA-001",
    category: "Furniture",
    name: "Modular Lounge Sofa",
    shortDescription: "Premium sectional sofa for showrooms, homes, and offices.",
    fullDescription:
      "A made-to-order modular lounge sofa with durable upholstery, deep seating, premium cushioning, and custom color options for interior projects.",
    price: 145000,
    offerPrice: 119000,
    whatsappNumber: "919999999999",
    bookButtonText: "Book Consultation",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80"
    ],
    status: "Active",
    featured: true,
    seoTitle: "Premium Modular Lounge Sofa",
    seoDescription: "Custom modular sofa for Indian homes, offices, and interior projects.",
    seoKeywords: ["modular sofa", "furniture", "interiors"]
  },
  {
    id: "CNC-450",
    category: "Machinery",
    name: "CNC Router 450",
    shortDescription: "Industrial CNC router for wood, acrylic, and signage work.",
    fullDescription:
      "High-rigidity CNC router with precision spindle, dust extraction compatibility, installation support, and training for manufacturing teams.",
    price: 675000,
    offerPrice: 629000,
    whatsappNumber: "919999999999",
    bookButtonText: "Request Demo",
    images: [
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80"
    ],
    status: "Active",
    featured: true,
    seoTitle: "CNC Router 450 for Indian Manufacturers",
    seoDescription: "Industrial CNC router with demo, installation, and support.",
    seoKeywords: ["cnc router", "machinery", "manufacturing"]
  },
  {
    id: "LED-WALL-P3",
    category: "Electronics",
    name: "Indoor LED Video Wall P3",
    shortDescription: "Seamless LED wall solution for retail, events, and offices.",
    fullDescription:
      "High-brightness indoor LED display panels with controller, mounting structure, installation, calibration, and maintenance support.",
    price: 250000,
    offerPrice: 219000,
    whatsappNumber: "919999999999",
    bookButtonText: "Get Quote",
    images: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1400&q=80"
    ],
    status: "Active",
    featured: false,
    seoTitle: "Indoor LED Video Wall P3",
    seoDescription: "Premium indoor LED display panels for retail and corporate projects.",
    seoKeywords: ["led video wall", "display", "electronics"]
  }
];
