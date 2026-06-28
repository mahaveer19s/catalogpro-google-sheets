# Sheet-Powered Product Catalog

A premium Next.js 15 product catalogue and lead-generation website for Indian businesses. Products are managed from Google Sheets; enquiries go to WhatsApp and Google Forms.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Google Sheet Columns

Use this exact header order in the first row:

`Product ID, Category, Product Name, Short Description, Full Description, Price, Offer Price, WhatsApp Number, Book Button Text, Image1, Image2, Image3, Image4, Status, Featured, SEO Title, SEO Description, SEO Keywords`

Rows with `Status` set to `Active` are shown. `Featured` accepts `yes`, `true`, or `1`.

## Google Form Prefill

Create a Google Form with hidden or regular fields for product details, then inspect its prefilled URL to collect each `entry.xxxxx` key. Add those keys to `.env.local`.

## Deploy

Deploy to Vercel and add the environment variables above. The app uses ISR (`revalidate = 300`) so the catalogue refreshes automatically after sheet edits.
