# Sheet-Powered Product Catalog

Next.js 15 product catalogue and lead-generation website for businesses that want to manage products from Google Sheets and collect enquiries through Google Forms.

The browser never calls the Google Sheets API. Product data is fetched on the server, cached with ISR for 5 minutes, and rendered into the app safely.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis smooth scroll
- Lucide icons
- React Hook Form
- Google Sheets API
- Google Forms prefilled URLs
- Vercel-ready ISR

## Quick Start

```bash
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `.env.local` in the project root.

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_BUSINESS_NAME=
NEXT_PUBLIC_BUSINESS_TAGLINE=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_PHONE_NUMBER=
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_ADDRESS=
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=

GOOGLE_SHEETS_API_KEY=
GOOGLE_SHEET_ID=
GOOGLE_SHEET_RANGE=Products!A:R

NEXT_PUBLIC_GOOGLE_FORM_URL=
NEXT_PUBLIC_FORM_PRODUCT_NAME_ENTRY=
NEXT_PUBLIC_FORM_PRODUCT_ID_ENTRY=
NEXT_PUBLIC_FORM_PRICE_ENTRY=
NEXT_PUBLIC_FORM_CATEGORY_ENTRY=
NEXT_PUBLIC_FORM_PRODUCT_URL_ENTRY=
```

`GOOGLE_SHEETS_API_KEY` is server-only. Do not rename it with `NEXT_PUBLIC_`.

## Google Sheets Setup

Create a Google Sheet with a tab named `Products`. Put these exact headers in row 1:

```text
Product ID
Category
Product Name
Short Description
Full Description
Price
Offer Price
WhatsApp Number
Book Button Text
Image1
Image2
Image3
Image4
Status
Featured
SEO Title
SEO Description
SEO Keywords
```

Rules:

- `Status` must be `Active` to appear on the site.
- `Featured` supports `TRUE` or `FALSE`.
- `Price` must be a valid number. Rows with invalid price are skipped.
- `Offer Price` is optional, but if filled it must be valid.
- `Image1` to `Image4` must be direct `http` or `https` image URLs.
- `SEO Keywords` should be comma-separated.

Clients update products only by editing this Sheet.

## Google API Setup

1. Open Google Cloud Console.
2. Create or select a project.
3. Enable the Google Sheets API.
4. Create an API key.
5. Add the key to `.env.local` as `GOOGLE_SHEETS_API_KEY`.
6. Copy the Sheet ID from the Google Sheet URL.

Example Sheet URL:

```text
https://docs.google.com/spreadsheets/d/1abcDEFghiJKLmnopQRstuVWxyz/edit#gid=0
```

Use only:

```text
1abcDEFghiJKLmnopQRstuVWxyz
```

Set:

```env
GOOGLE_SHEET_ID=1abcDEFghiJKLmnopQRstuVWxyz
GOOGLE_SHEET_RANGE=Products!A:R
```

## Google Forms Setup

Create a Google Form that asks customers for:

- Name
- Phone
- Email
- City
- Requirement

Also add fields for product data:

- Product Name
- Product ID
- Price
- Category
- Product URL

Generate a prefilled form URL, inspect the URL, and copy each `entry.xxxxx` ID into `.env.local`.

When a user clicks the enquiry button, the form opens with product details already filled. The user only needs to enter their contact details and requirement.

## Data Architecture

`lib/google-sheets.ts`

- Fetches Google Sheets data.
- Validates headers.
- Converts rows to typed `Product` objects.
- Skips invalid rows.
- Filters inactive rows.
- Handles Google API failures gracefully.
- Keeps the last good in-memory data during runtime if the API fails.

`lib/products.ts`

- Exposes product lookup helpers.
- Filters products.
- Gets categories.
- Gets featured products.
- Gets latest products.
- Does not call Google Sheets directly from pages.

## Caching and Performance

The app uses:

- `revalidate = 300` on product routes.
- `unstable_cache` around the Google Sheets fetcher.
- Server-side fetch caching.

This means the app avoids browser API calls and reduces Google API requests to roughly one cached fetch per 5 minutes per deployment/runtime.

## Error Handling

If Google Sheets is unavailable:

- The app logs a clear server-side error.
- If a previous successful fetch exists in memory, it is reused.
- Otherwise the UI shows `Products temporarily unavailable`.
- The website does not crash.

If headers are incorrect:

- A clear developer error is logged.
- Cached data is reused when available.

If image URLs are invalid:

- Invalid URLs are ignored.
- A local placeholder image is displayed.

If price is invalid:

- The row is skipped.

## SEO

The app generates:

- Dynamic page metadata.
- Product title and description from Sheet columns.
- Keywords from `SEO Keywords`.
- Canonical URLs.
- Open Graph metadata.
- Twitter card metadata.
- Product Schema.org JSON-LD.
- Breadcrumb Schema.org JSON-LD.
- Dynamic sitemap.
- Robots config.

## Deployment to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add all environment variables in Vercel Project Settings.
4. Deploy.
5. Test `/products`, a product detail page, `/sitemap.xml`, and enquiry buttons.

## Troubleshooting

`Products temporarily unavailable`

- Check `GOOGLE_SHEETS_API_KEY`.
- Check `GOOGLE_SHEET_ID`.
- Check Google Sheets API is enabled.
- Check the Sheet tab and range.
- Check the first row headers match exactly.

Products missing

- Confirm `Status` is `Active`.
- Confirm `Price` is a valid number.
- Confirm required fields are filled: Product ID, Category, Product Name, Price.

Form is not prefilled

- Check `NEXT_PUBLIC_GOOGLE_FORM_URL`.
- Check every `NEXT_PUBLIC_FORM_*_ENTRY` value.
- Regenerate a Google Forms prefilled link and copy the correct `entry.xxxxx` values.

Images not showing

- Use direct image URLs.
- Prefer public CDN or Google Drive direct image URLs.
- Invalid image URLs are replaced by the placeholder.

## Client Editing Workflow

Clients should only edit the Google Sheet:

1. Add or remove rows.
2. Change price or offer price.
3. Change image URLs.
4. Change category.
5. Change descriptions.
6. Set `Status` to `Active` or anything else to hide.
7. Set `Featured` to `TRUE` or `FALSE`.

No admin panel, database, backend dashboard, or code change is required.
