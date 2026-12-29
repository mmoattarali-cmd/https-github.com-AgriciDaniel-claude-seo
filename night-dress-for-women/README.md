# Night Dress for Women

Homepage, shop and product pages for a women's nightwear store selling in Pakistan. React, Vite, TypeScript and Tailwind CSS.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
```

```bash
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Tests for cart, stock, prices, filters, search data, checkout rules and WhatsApp links |
| `npm run build` | Type check, then finished HTML for every page in `dist/` |
| `npm run preview` | Serves the built site at http://localhost:4173 |
| `npm run images` | Downloads and resizes the photos listed in `images/sources.json` |

`dist/` is a static site. The host should serve `404.html` for unknown addresses.

## What is built

- The full homepage, cart drawer, search, Quick View, size guide and WhatsApp button.
- The shop page with size, colour and price filters and sorting. Choices are kept in the address, so a filtered page can be shared.
- A page for each category and each product. New entries in the data files get their pages at the next build.
- The rules for checkout (`src/lib/checkout.ts`): address fields, validation, Pakistani mobile numbers, payment methods and delivery rates. There is no checkout page yet, and nothing takes orders or money.
- The remaining pages (about, contact, cart, checkout and so on) show a "next stage" page that search engines are told to skip. To build one, give it a page type in `getPage` and `getSeo` (`src/lib/seo.ts`), show it in `CurrentPage` (`src/App.tsx`) and drop it from `plannedPages` (`src/config/routes.ts`).

## Where to change things

| To change | Edit |
| --- | --- |
| Products, rupee prices, colours, sizes, stock | `src/data/products.ts` |
| Contact details, WhatsApp number, social links | `src/config/site.ts` |
| Payment methods, delivery charges, trust strip | `src/config/commerce.ts` |
| Provinces and cities | `src/data/pakistan.ts` |
| Size measurements | `src/data/size-guide.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Colours, type and spacing | `src/styles/index.css` |

Prices are whole rupees: `price: 2499` shows as Rs. 2,499. Sizes and stock belong to each colour, so a colour can come in fewer sizes. Stock `0` is sold out and `null` is not counted. `family` is the colour group used by the shop filter, and `alsoIn` lists a product in more than one category. Price bands for the filter are in `src/lib/shop-filters.ts`.

Components only read products through `src/lib/catalog.ts`. To use a backend, rewrite the functions in that file. The backend must check prices and stock itself, and never trust the ones a browser sends.

## Before launch

- [ ] Replace the sample products, prices, sizes, stock and photos, then set `demoCatalogue` to `false`. Until then, shop and product pages stay out of search engines.
- [ ] Remove `isSample` from each real product and add its `fabricAndCare` text.
- [ ] Add the WhatsApp number (digits only, starting with 92), email, phone, address and social links.
- [ ] Fill in the size guide and the trust strip.
- [ ] Replace each `pending` note in the FAQs with the real policy, then delete the note.
- [ ] Build checkout and its backend. Enable each payment method only once it works, then set `features.checkout` to `true`. Cards, Easypaisa and JazzCash need an approved merchant account.
- [ ] Set `VITE_SITE_URL` and `VITE_NEWSLETTER_ENDPOINT` (see `.env.example`).
- [ ] Search the code for `PendingNote` and "to be added" to catch anything left.

## Photos

The photos are stock images from Pexels, listed by ID in `images/sources.json`. They are stand-ins: they do not show your products, and the people in them have not endorsed the shop. Replace them with your own photography before selling. Licence: https://www.pexels.com/license/
