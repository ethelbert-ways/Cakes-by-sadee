import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { OrderProvider } from "@/components/order/OrderProvider";

const title = `${site.name} | Cakes, desserts and small chops in Surulere, Lagos`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    "cakes in Surulere",
    "birthday cakes Lagos",
    "wedding cakes Lagos",
    "custom cakes Lagos",
    "small chops Lagos",
    "cakes Ogun State",
    "bakery Surulere",
    "Cakes by Sadee",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#f8f1e9",
  width: "device-width",
  initialScale: 1,
};

/** schema.org data so search engines understand this is a local bakery */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: `+${site.phoneIntl}`,
  sameAs: [site.instagram.url, "https://instagram.com/cbs_ogun"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surulere",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  areaServed: ["Lagos", "Ogun State"],
  servesCuisine: ["Cakes", "Desserts", "Small chops"],
};

/*
 * Adds `.js` before first paint so hero elements can wait for their entrance
 * animation. If the animation hasn't started after 2.5s (slow or failed
 * script), `.anim-off` makes everything visible regardless.
 */
const bootScript = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__heroReady)document.documentElement.classList.add('anim-off')},2500);`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ganache px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <OrderProvider>
          <SmoothScroll />
          {children}
        </OrderProvider>
      </body>
    </html>
  );
}
