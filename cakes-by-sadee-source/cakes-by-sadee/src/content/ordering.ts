/**
 * ORDERING OPTIONS
 * ------------------------------------------------------------------
 * Cake builder sizes and prices, custom studio choices, small chops
 * packages and delivery areas.
 *
 * Prices: `null` = "Request price". Fill a number (naira) only when confirmed.
 */

import type { PhotoKey } from "./images";

// ── Cake builder (the "Find your cake" section) ────────────────────

export const builderCategories = [
  { id: "celebration", name: "Birthday & celebration", image: "strawberryCelebration" },
  { id: "wedding", name: "Wedding", image: "weddingThreeTier" },
  { id: "custom", name: "Custom design", image: "chocolateGoldMousse" },
] as const satisfies { id: string; name: string; image: PhotoKey }[];

export type BuilderCategoryId = (typeof builderCategories)[number]["id"];

/** Round cake sizes offered in the builder, in inches. */
export const builderSizes = [6, 8, 10, 12] as const;
export type BuilderSize = (typeof builderSizes)[number];

/**
 * Confirmed starting prices per category and size (naira).
 * Example once confirmed: celebration: { 6: 18000, 8: 26000, 10: null, 12: null }
 */
export const builderPrices: Record<BuilderCategoryId, Record<BuilderSize, number | null>> = {
  celebration: { 6: null, 8: null, 10: null, 12: null },
  wedding: { 6: null, 8: null, 10: null, 12: null },
  custom: { 6: null, 8: null, 10: null, 12: null },
};

/** Tiers offered per builder category (1 = single tier) */
export const builderTiers: Record<BuilderCategoryId, number[]> = {
  celebration: [1, 2],
  wedding: [1, 2, 3, 4],
  custom: [1, 2, 3],
};

export const builderFlavours = [
  "Vanilla",
  "Chocolate",
  "Red velvet",
  "Strawberry",
  "Lemon",
  "Marble",
  "Coconut",
  "Fruit cake",
];

export const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Naming ceremony",
  "Graduation",
  "Baby shower",
  "Corporate event",
  "Just because",
];

// ── Custom cake studio ─────────────────────────────────────────────

export const studioEventTypes = [
  "Birthday",
  "Wedding",
  "Introduction / traditional wedding",
  "Anniversary",
  "Baby shower / naming",
  "Graduation",
  "Corporate",
  "Other",
];

export const studioStyles = [
  { id: "elegant", name: "Elegant & minimal", note: "Clean finish, a few refined details" },
  { id: "floral", name: "Floral", note: "Fresh or sugar flowers" },
  { id: "themed", name: "Themed", note: "Characters, hobbies, careers" },
  { id: "luxury", name: "Luxury", note: "Gold detail, drama, height" },
  { id: "fun", name: "Fun & colourful", note: "Bright colours, sprinkles, toppers" },
  { id: "other", name: "I have a picture", note: "You'll send it on WhatsApp" },
];

export const budgetRanges = [
  "Under ₦30,000",
  "₦30,000 – ₦60,000",
  "₦60,000 – ₦120,000",
  "₦120,000 – ₦250,000",
  "Above ₦250,000",
  "Not sure yet",
];

// ── Small chops & desserts showcase ───────────────────────────────

export const smallChopsItems: { name: string; image?: PhotoKey }[] = [
  { name: "Puff-puff" },
  { name: "Samosas", image: "samosas" },
  { name: "Spring rolls", image: "springRolls" },
  { name: "Sausage rolls", image: "pastryRolls" },
  { name: "Cupcakes", image: "cookiesCreamCupcakes" },
  { name: "Dessert cups", image: "dessertGlasses" },
  { name: "Pastries", image: "pastryBoxes" },
  { name: "Doughnuts", image: "doughnuts" },
];

export type Package = {
  id: string;
  name: string;
  forWhom: string;
  includes: string[];
  /** Confirmed price per pack/guest in naira, or null */
  price: number | null;
};

export const packages: Package[] = [
  {
    id: "classic-chops",
    name: "Classic small chops",
    forWhom: "Birthdays and house parties",
    includes: ["Puff-puff", "Samosas", "Spring rolls", "Sausage rolls"],
    price: null,
  },
  {
    id: "celebration-box",
    name: "Celebration box",
    forWhom: "Weddings and big celebrations",
    includes: ["Small chops pack", "Cupcake", "Dessert cup"],
    price: null,
  },
  {
    id: "office-treats",
    name: "Office treats",
    forWhom: "Meetings, launches and staff days",
    includes: ["Pastries", "Sausage rolls", "Cupcakes"],
    price: null,
  },
  {
    id: "sweet-table",
    name: "Sweet table",
    forWhom: "Showers, birthdays and receptions",
    includes: ["Cupcakes", "Dessert cups", "Doughnuts", "Mini cakes"],
    price: null,
  },
];

export const eventTypes = [
  "Birthday",
  "Wedding",
  "Corporate function",
  "Private celebration",
  "Religious / naming ceremony",
  "Other",
];

// ── Delivery & pickup ─────────────────────────────────────────────

/**
 * Delivery areas. These power the suggestions in the delivery-area field.
 * Set `confirmed: true` and a `fee` (naira) only when the bakery confirms them;
 * confirmed areas with a fee are listed in the Delivery section.
 */
export type DeliveryZone = {
  area: string;
  region: "Lagos" | "Ogun";
  confirmed: boolean;
  fee: number | null;
};

export const deliveryZones: DeliveryZone[] = [
  ...[
    "Surulere",
    "Yaba",
    "Ebute Metta",
    "Mushin",
    "Ikeja",
    "Maryland",
    "Gbagada",
    "Lekki",
    "Victoria Island",
    "Ikoyi",
    "Ajah",
    "Festac",
    "Apapa",
    "Ikorodu",
  ].map((area) => ({ area, region: "Lagos" as const, confirmed: false, fee: null })),
  ...["Abeokuta", "Sango-Ota", "Agbara", "Mowe", "Ibafo", "Sagamu", "Ijebu-Ode", "Ifo"].map(
    (area) => ({ area, region: "Ogun" as const, confirmed: false, fee: null }),
  ),
];

export const deliveryFeeMessage = "Delivery fee is confirmed based on your location.";
