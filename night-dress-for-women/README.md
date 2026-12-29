# Night Dress for Women

Homepage, shop, product, checkout, About and Contact pages for a women's nightwear store selling in Pakistan. React, Vite, TypeScript and Tailwind CSS.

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
- Checkout: delivery details for Pakistan, payment choice, order summary and a confirmation page. It is a **preview** until everything under "Taking orders" is in place, and sends nothing before then.
- Orders by email: `order-script/Code.gs`, a script for your own Google account that checks each order and emails it to you. Setup is under "Taking orders".
- About and Contact. The contact form writes the message and opens it in WhatsApp or the customer's email app, so it needs no server.
- The cart page, which shares its lines and totals with the cart drawer.
- Shipping Information, with a city checker that uses the same rates as checkout, and Returns & Exchanges with a request form. Rules you have not decided yet are marked as placeholders.
- Order Tracking. It sends you the customer's order number on WhatsApp or by email, and you reply with the status. It is not live tracking.

To add a page, list its address in `src/config/routes.ts` and in `fixedPages` (`src/lib/seo.ts`), give it a title in `getSeo`, and show it in `CurrentPage` (`src/App.tsx`).

## Where to change things

| To change | Edit |
| --- | --- |
| Products, rupee prices, colours, sizes, stock | `src/data/products.ts` |
| Contact details, hours, WhatsApp number, social links, your story for the About page | `src/config/site.ts` |
| Payment methods, delivery charges, trust strip | `src/config/commerce.ts` |
| Shipping and returns rules, courier tracking link | `src/config/policies.ts` |
| Provinces and cities | `src/data/pakistan.ts` |
| Size measurements | `src/data/size-guide.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Colours, type and spacing | `src/styles/index.css` |

Prices are whole rupees: `price: 2499` shows as Rs. 2,499. Sizes and stock belong to each colour, so a colour can come in fewer sizes. Stock `0` is sold out and `null` is not counted. `family` is the colour group used by the shop filter, and `alsoIn` lists a product in more than one category. Price bands for the filter are in `src/lib/shop-filters.ts`.

Components only read products through `src/lib/catalog.ts`. To use a backend, rewrite the functions in that file. The backend must check prices and stock itself, and never trust the ones a browser sends.

## Before launch

- [ ] Replace the sample products, prices, sizes, stock and photos, then set `demoCatalogue` to `false`. Until then, shop and product pages stay out of search engines.
- [ ] Remove `isSample` from each real product and add its `fabricAndCare` text.
- [ ] Add the WhatsApp number (digits only, starting with 92), email, phone, address, hours and social links. The Contact page stays out of search engines until customers can reach you.
- [ ] Add your story for the About page (`story` in `src/config/site.ts`) and check that its text describes your shop.
- [ ] Fill in the size guide and the trust strip.
- [ ] Answer the shipping and returns questions in `src/config/policies.ts`, and add your courier's tracking page if it has one.
- [ ] Replace each `pending` note in the FAQs with the real policy, then delete the note.
- [ ] Set up an order system and open checkout (see "Taking orders").
- [ ] Set `VITE_SITE_URL` and `VITE_NEWSLETTER_ENDPOINT` (see `.env.example`).
- [ ] Search the code for `PendingNote` and "to be added" to catch anything left.

## Photos

The photos are stock images from Pexels, listed by ID in `images/sources.json`. They are stand-ins: they do not show your products, and the people in them have not endorsed the shop. Replace them with your own photography before selling. Licence: https://www.pexels.com/license/

## Taking orders

Checkout opens by itself once all four are true. Until then it is a preview while `demoCatalogue` is on, and closed once it is off.

1. `demoCatalogue` is `false` in `src/config/site.ts`.
2. `VITE_ORDER_ENDPOINT` is the address of an order system, such as the email script below.
3. At least one payment method is `enabled` in `src/config/commerce.ts`. The email script handles Cash on Delivery and Bank Transfer. Cards, Easypaisa and JazzCash need an approved merchant account and their own backend.
4. `delivery.standard.charge` is set in the same file (`0` means free).

### Orders by email

`order-script/Code.gs` runs in your own Google account and emails you each order. It costs nothing, and customers' details go only to your Google account.

Try it now, before the website is online:

1. Sign in to the Google account that should receive orders. Go to https://script.google.com and press **New project**.
2. Delete what is there, paste in everything from `order-script/Code.gs`, and save. Orders go to the account you are signed in to. To use another address, put it in `ORDER_EMAIL` at the top, but only in Google, not in this repository.
3. Choose `sendTestEmail` in the toolbar and press **Run**. Google asks for permission to send email, see your email address and connect to your website. It may warn that the app is not verified, because you made it yourself: choose **Advanced**, then continue.
4. The execution log under the code says which address the test email went to, and a made-up order arrives there. If it does not, look in Spam. A red line in the log means that nothing was sent.

Connect it once the website is online:

1. Put your website's address in `SITE_URL` at the top of the script, save, and run `sendTestEmail` again. The log should say how many products it read.
2. Press **Deploy**, then **New deployment**, and choose **Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
3. Copy the web app address, which ends in `/exec`, into `VITE_ORDER_ENDPOINT`, then build and upload the website again.
4. Place a real order yourself and check that the email arrives.

Good to know:

- Prices, stock and delivery charges come from `/order-data.json`, which every build writes. Change them in the website as usual and leave the script alone.
- If you do edit the script, use **Deploy**, **Manage deployments**, **Edit**, **New version**. The address then stays the same.
- Stock does not go down by itself. Lower it in `src/data/products.ts` as you sell, then build and upload again.
- The email is the only record of an order, so do not delete it. Customers see their order number on screen but are not emailed.
- An ordinary Gmail account can send about 100 of these emails a day. After that, customers are told their order could not be confirmed.
- Anyone can fill in a checkout form. Confirm Cash on Delivery orders by phone or WhatsApp before sending a parcel.

### Using another order system

It receives each order as a `POST` in the shape of `OrderRequest` in `src/lib/orders.ts`. The body is JSON, sent with the type `text/plain` so that browsers do not ask for permission first. If it runs on another domain, it must allow requests from the site (CORS).

| It answers | The customer sees |
| --- | --- |
| `2xx` with `{ "orderNumber": "..." }` | The confirmation page |
| The same plus `"redirectUrl": "https://..."` | The payment provider's page |
| `409`, or `{ "error": "changed" }` | A price or stock level changed, nothing was ordered |
| Any other `4xx`, or `{ "error": "rejected" }` | The order was not accepted |
| Anything else, or no answer | The order could not be confirmed, try again |

It must also:

- Work out prices, stock and delivery itself. The browser only sends what the customer chose, and `expectedTotal` to compare with.
- Treat a repeated `requestId` as the same order and return the same order number.
- Check every field again, and confirm online payments with the provider rather than from the customer's browser.
- Keep passwords and merchant keys on the server. Anything named `VITE_` is public.
