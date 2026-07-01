import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { SmoothScroll } from "@/components/smooth-scroll";
import { businessName, siteUrl, tagline } from "@/lib/format";
import { logStartupValidation } from "@/lib/env";

logStartupValidation();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${businessName} | Product Catalogue`,
    template: `%s | ${businessName}`
  },
  description: tagline,
  openGraph: {
    title: businessName,
    description: tagline,
    url: siteUrl,
    siteName: businessName,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: businessName,
    description: tagline
  },
  alternates: { canonical: siteUrl }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SmoothScroll />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
