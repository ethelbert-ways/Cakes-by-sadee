import { site } from "@/content/site";

/**
 * Shared WhatsApp utility. Every order and enquiry button on the site
 * builds its message here, so formatting stays consistent.
 *
 * WhatsApp formatting: *bold*, _italic_. Lines are joined with \n and the
 * whole message is URL-encoded once, by encodeURIComponent.
 */

export const WHATSAPP_BASE = `https://wa.me/${site.phoneIntl}`;

export function whatsappUrl(message?: string) {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

type Line = string | false | null | undefined;

/** Adds "Label: value" only when there is a value */
export const field = (label: string, value?: string | number | null) =>
  value === undefined || value === null || String(value).trim() === ""
    ? null
    : `${label}: ${String(value).trim()}`;

function compose(lines: Line[]) {
  return (
    lines
      .filter((l): l is string => typeof l === "string")
      .join("\n")
      // collapse 3+ newlines left by empty blocks
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

const CLOSING =
  "Please confirm availability, the final price and delivery or pickup. Thank you!";

export function formatDate(iso?: string) {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

// ── Standard product orders ─────────────────────────────────────────

export type OrderLine = {
  name: string;
  option?: string | null;
  optionLabel?: string | null;
  flavour?: string | null;
  quantity: number;
  occasion?: string | null;
  message?: string | null;
  unitPrice?: number | null;
};

export type Fulfilment = {
  date?: string;
  method: "pickup" | "delivery";
  branch: "Lagos" | "Ogun";
  area?: string;
  name?: string;
  notes?: string;
};

export function orderMessage(lines: OrderLine[], f: Fulfilment) {
  const items = lines.map((l, i) => {
    const details = [
      l.option ? `${l.optionLabel ?? "Option"}: ${l.option}` : null,
      l.flavour ? `Flavour: ${l.flavour}` : null,
      `Qty: ${l.quantity}`,
    ]
      .filter(Boolean)
      .join(", ");
    return compose([
      `${i + 1}. ${l.name}`,
      `   ${details}`,
      l.occasion ? `   Occasion: ${l.occasion}` : null,
      l.message ? `   Message on cake: "${l.message}"` : null,
      l.unitPrice ? `   Listed price: ${formatNaira(l.unitPrice)} each` : null,
    ]);
  });

  return compose([
    `Hello ${site.name}, I'd like to place an order.`,
    "",
    "*My order*",
    ...items,
    "",
    "*Details*",
    field("Date needed", formatDate(f.date)),
    field("Collection", f.method === "pickup" ? `Pickup from ${f.branch} branch` : "Delivery"),
    f.method === "delivery" ? field("Delivery area", f.area) : null,
    f.method === "delivery" ? field("Nearest branch", f.branch) : null,
    field("Name", f.name),
    field("Notes", f.notes),
    "",
    CLOSING,
  ]);
}

// ── Custom cake enquiries ───────────────────────────────────────────

export type CustomEnquiry = {
  eventType: string;
  style: string;
  size: string;
  tiers: string;
  flavour: string;
  date: string;
  budget: string;
  method: "pickup" | "delivery";
  area?: string;
  branch: "Lagos" | "Ogun";
  details?: string;
  name?: string;
  hasImage: boolean;
};

export function customCakeMessage(e: CustomEnquiry) {
  return compose([
    `Hello ${site.name}, I'd like a custom cake.`,
    "",
    "*Custom cake enquiry*",
    field("Event", e.eventType),
    field("Design style", e.style),
    field("Size", e.size),
    field("Tiers", e.tiers),
    field("Flavour", e.flavour),
    field("Event date", formatDate(e.date)),
    field("Budget", e.budget),
    field("Collection", e.method === "pickup" ? `Pickup from ${e.branch} branch` : "Delivery"),
    e.method === "delivery" ? field("Delivery area", e.area) : null,
    field("Name", e.name),
    e.details ? "" : null,
    e.details ? `*Design notes*\n${e.details.trim()}` : null,
    "",
    e.hasImage ? "I'll attach my inspiration picture in this chat." : null,
    "Please let me know if this is possible and what it would cost. Thank you!",
  ]);
}

// ── Small chops & event orders ──────────────────────────────────────

export type EventEnquiry = {
  packageName: string;
  quantity: string;
  eventType: string;
  date: string;
  location: string;
  notes?: string;
  name?: string;
};

export function eventMessage(e: EventEnquiry, heading = "Small chops / event enquiry") {
  return compose([
    `Hello ${site.name}, I'm planning an event and would like a quote.`,
    "",
    `*${heading}*`,
    field("Package / item", e.packageName),
    field("Quantity / guests", e.quantity),
    field("Event", e.eventType),
    field("Event date", formatDate(e.date)),
    field("Location", e.location),
    field("Name", e.name),
    field("Notes", e.notes),
    "",
    "Please share availability and pricing. Thank you!",
  ]);
}

// ── Pre-written conversation starters ──────────────────────────────

export const messages = {
  general: `Hello ${site.name}, I'd like to make an enquiry.`,
  order: `Hello ${site.name}, I'd like to order a cake.`,
  weddingEvent: compose([
    `Hello ${site.name}, I'd like to discuss my event.`,
    "",
    "Event type: ",
    "Date: ",
    "Guests (approx.): ",
    "What I'm looking for: ",
  ]),
  delivery: (area?: string) =>
    compose([
      `Hello ${site.name}, do you deliver to ${area?.trim() || "my area"}?`,
      "Please let me know the delivery fee. Thank you!",
    ]),
  sameDay: `Hello ${site.name}, is a same-day cake possible today? Here's what I'm looking for: `,
  product: (name: string) =>
    `Hello ${site.name}, I'd like to ask about the ${name}. Could you share the price and availability?`,
};
