# Cakes by Sadee website

The website for Cakes by Sadee (Surulere, Lagos and Ogun State). Customers browse the menu, choose sizes and flavours, and send their order or enquiry to the bakery on WhatsApp. The bakery then confirms availability, the final price and delivery there.

It's a static site. There's no server, database or login. Each order is turned into a WhatsApp message and opened in the customer's WhatsApp.

- **Stack:** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4, GSAP 3 with ScrollTrigger, SplitText and Flip, Lenis smooth scrolling, adapted React Bits components and Lucide icons.
- **Hosting:** any static host. Vercel is the recommended option (see Deploying below).

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, writes the static site to /out
npm run lint
```

---

## Editing the content

Everything the business is likely to change is in `src/content/`. You shouldn't need to touch any component files.

| File | What's in it |
| --- | --- |
| `src/content/site.ts` | Business name, tagline, phone/WhatsApp number, Instagram handles, **branch addresses, opening hours and map links**, the same-day note, and the site URL |
| `src/content/products.ts` | Categories, every product, sizes and options, flavour lists, **prices**, and which button each product shows |
| `src/content/ordering.ts` | Cake-size picker (sizes, tiers, flavours, **prices**), custom-cake form choices, budget ranges, small-chops items, event packages, **delivery zones and fees** |
| `src/content/gallery-and-reviews.ts` | Gallery photos and filters, and **customer reviews** |
| `src/content/images.ts` | The photo library (every image the site uses, with its description and credit) |

### Prices

There are no prices on the site yet. Anything without a price shows **"Request price"** or **"Get a quote"**, and the customer is asked to confirm the price on WhatsApp.

To add a price, set the `price` (in Naira, as a plain number) on that option:

```ts
// src/content/products.ts
options: [
  { label: "6-inch", price: 25000 },   // shows "₦25,000"
  { label: "8-inch", price: null },    // still shows "Request price"
],
```

The size picker reads its prices from `builderPrices` in `src/content/ordering.ts`. Prices are stored per category and size. Event packages have their own `price` field.

### Product buttons

Each product has a `mode`:

- `"order"`: the customer picks options and adds the item to their order. The button reads **Choose options**.
- `"design"`: the button reads **Design yours** and opens the custom cake form, prefilled.
- `"enquire"`: the button reads **Get a quote** and opens the event enquiry form, prefilled.

To remove a product, delete its entry. To hide a whole category, remove it from `categories`.

### Branch addresses, hours and map links

In `src/content/site.ts`, fill in `address`, `hours` and `mapUrl` for each branch. While a field is `null`, the site says the pickup address and times are shared on WhatsApp.

### Delivery fees and zones

`deliveryZones` in `src/content/ordering.ts` lists Lagos and Ogun areas. Customers see them as suggestions when typing their area. Fees stay `null` and `confirmed: false` until the bakery confirms them. Once a zone has `confirmed: true` and a `fee`, it appears in the delivery section's price list. Until then the site shows: "Delivery fee is confirmed based on your location."

### Reviews

`reviews` in `src/content/gallery-and-reviews.ts` is empty, so the site invites people to Instagram instead. Only add reviews that customers have given and agreed to share. There's a commented example in the file.

### Photos: replacing the style references with your own

The current photos are **licensed stock images from Unsplash**. They stand in to show the style until the bakery's own photos are added. They are credited in the gallery lightbox and in the footer, and they're marked `kind: "illustrative"` in `images.ts`.

To use your own photos:

1. Put the photos in `public/photos/`, for example `public/photos/birthday-gold.jpg`. Use JPG or WebP, at roughly 1600–2000 px on the long side.
2. In `src/content/images.ts`, change the photo's `src` to `/photos/birthday-gold.jpg`. Update the `alt` text to describe it, set `kind: "portfolio"`, and remove the `credit` and `creditUrl` fields.
3. When every photo is your own, delete the "style references from Unsplash" line in `src/components/sections/Footer.tsx`. Also edit the note at the top of the Gallery section in `src/components/sections/Gallery.tsx`.

The image loader is `src/lib/image-loader.ts`. It resizes Unsplash photos through Unsplash's own image service, and it serves your own `/photos/...` files as they are. If an image ever fails to load, a soft branded panel appears in its place, so the layout never breaks.

---

## How ordering works

All WhatsApp messages are built in one file: `src/lib/whatsapp.ts`. It covers product orders, custom cakes, small chops and event enquiries, general chats and delivery checks.

- The number is `phoneIntl` in `site.ts`, in international format without the `+`: `2349049032642`. Links take the form `https://wa.me/2349049032642?text=…`, and every message is URL-encoded.
- **Product orders:**
  1. Items go into a basket that's saved in the visitor's browser (localStorage key `cbs-order-v1`). Only the order and the date, delivery area and first name the customer types are kept.
  2. The customer reviews a summary of the message before opening WhatsApp.
  3. Every message ends by asking the bakery to confirm availability and the final price.
- **Custom cake form:** the customer can choose an inspiration picture. It is only previewed on their phone and is never uploaded. The review screen and the message tell them to attach it in the WhatsApp chat. The form draft is saved locally (`cbs-studio-draft-v1`) so a half-filled form survives a refresh.

---

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repo. Vercel detects Next.js; keep the default build command (`npm run build`).
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with the final address, for example `https://cakesbysadee.com`. It's used for the canonical URL, the sitemap and social sharing previews.
4. Deploy. To use a custom domain, add it under **Settings → Domains**.

The site is a static export (`output: "export"` in `next.config.ts`). You can also upload the `out/` folder from `npm run build` to any static host, such as Netlify or Cloudflare Pages.

---

## Project structure

```
src/
  app/            layout (SEO, structured data), page, icon, Open Graph image, robots, sitemap, global styles
  content/        all editable business content (see above)
  lib/            whatsapp messages, scrolling helpers, price labels, image loader
  components/
    sections/     one file per page section (Hero, Collection, CakeBuilder, CustomStudio, SmallChops,
                  Events, Gallery, Delivery, AboutAndReviews, Footer)
    order/        basket state, product options sheet, order basket, mobile order bar
    ui/           Photo, Sheet (accessible dialog), form fields, icons
    reactbits/    SplitText and ScrollReveal, adapted from React Bits
    providers/    Lenis + GSAP smooth-scroll setup
scripts/make-og.py  regenerates the social sharing image (src/app/opengraph-image.png)
```

### Motion and accessibility

- Animations run on GSAP. Lenis is driven by GSAP's ticker and keeps ScrollTrigger in sync.
- If a visitor has "reduce motion" turned on, smooth scrolling and decorative motion are switched off and content shows immediately.
- If the scripts fail to load, all content stays visible: a failsafe reveals the hero after 2.5 seconds.
- Dialogs trap keyboard focus, close with Escape and return focus to where it was.
- The gallery lightbox supports the arrow keys and swiping.

---

## Credits

- Stock photography from [Unsplash](https://unsplash.com) under the Unsplash License. Photographers are credited in `src/content/images.ts` and in the gallery.
- `SplitText` and `ScrollReveal` are adapted from [React Bits](https://github.com/DavidHDev/react-bits) by David Haz (MIT + Commons Clause). The licence header is kept in each file.
- Fonts: Fraunces and Instrument Sans (SIL Open Font License), self-hosted through Fontsource.
