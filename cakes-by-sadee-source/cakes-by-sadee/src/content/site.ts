/**
 * BUSINESS DETAILS
 * ------------------------------------------------------------------
 * Contact details, branches and brand copy used across the whole site.
 * Anything set to `null` is treated as "not confirmed yet": the site hides it
 * or asks the customer to enquire on WhatsApp instead of guessing.
 */

export type Branch = {
  id: "lagos" | "ogun";
  name: string;
  area: string;
  /** Full street address. Leave null until confirmed. */
  address: string | null;
  /** Opening hours, e.g. "Mon–Sat, 9am–7pm". Leave null until confirmed. */
  hours: string | null;
  instagram: string | null;
  /** Google Maps link, once the address is confirmed */
  mapUrl: string | null;
  pickup: boolean;
};

export const site = {
  name: "Cakes by Sadee",
  shortName: "Sadee",
  tagline: "Made to make every moment sweeter.",
  intro:
    "Beautifully crafted cakes, delightful desserts and irresistible treats for life's special moments.",
  description:
    "Cakes by Sadee is a bakery in Surulere, Lagos, with a branch in Ogun State. Birthday, wedding and custom cakes, desserts, small chops and event orders, ordered on WhatsApp.",

  /** Shown to customers. Keep both in sync. */
  phoneDisplay: "0904 903 2642",
  /** International format, digits only — used for wa.me and tel: links */
  phoneIntl: "2349049032642",

  instagram: {
    handle: "@cakes_by_sadee",
    url: "https://instagram.com/cakes_by_sadee",
  },

  branches: [
    {
      id: "lagos",
      name: "Lagos",
      area: "Surulere, Lagos",
      address: null,
      hours: null,
      instagram: "@cakes_by_sadee",
      mapUrl: null,
      pickup: true,
    },
    {
      id: "ogun",
      name: "Ogun",
      area: "Ogun State",
      address: null,
      hours: null,
      instagram: "@cbs_ogun",
      mapUrl: null,
      pickup: true,
    },
  ] satisfies Branch[],

  /**
   * Same-day cakes are possible "subject to availability". Keep wording
   * conditional unless the bakery confirms a firm promise.
   */
  sameDayNote: "Same-day cakes may be possible. Ask on WhatsApp and we'll check what can be made today.",

  /** Production URL. Vercel fills VERCEL_PROJECT_PRODUCTION_URL automatically. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const telHref = `tel:+${site.phoneIntl}`;
export const igHandleUrl = (handle: string) =>
  `https://instagram.com/${handle.replace(/^@/, "")}`;
