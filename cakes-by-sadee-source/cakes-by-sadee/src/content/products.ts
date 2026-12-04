import type { PhotoKey } from "./images";

/**
 * PRODUCT CATALOGUE
 * ------------------------------------------------------------------
 * Categories and products shown in "The collection".
 *
 * PRICES: set `price` to a number in naira (e.g. 25000) ONLY when the bakery
 * has confirmed it. `null` shows "Request price" and the customer gets the
 * price on WhatsApp. Never put estimated prices here.
 *
 * mode:
 *  - "order"   → customer chooses options and adds it to their order
 *  - "design"  → sends the customer to the Custom Cake Studio
 *  - "enquire" → opens the event enquiry on WhatsApp
 */

export type CategoryId =
  | "celebration"
  | "wedding"
  | "custom"
  | "desserts"
  | "small-chops"
  | "events";

export type Category = { id: CategoryId; name: string; blurb: string };

export const categories: Category[] = [
  {
    id: "celebration",
    name: "Birthday & celebration",
    blurb: "Cakes for birthdays, anniversaries, naming ceremonies and every reason to gather.",
  },
  {
    id: "wedding",
    name: "Wedding cakes",
    blurb: "Tiered cakes for introductions, traditional and white weddings.",
  },
  {
    id: "custom",
    name: "Custom cakes",
    blurb: "Your theme, your colours, your idea. Designed with you.",
  },
  {
    id: "desserts",
    name: "Desserts",
    blurb: "Cupcakes, dessert cups and sweet boxes for gifting or sharing.",
  },
  {
    id: "small-chops",
    name: "Small chops",
    blurb: "The party favourites, freshly fried and packed for your guests.",
  },
  {
    id: "events",
    name: "Event & corporate",
    blurb: "Packages for parties, weddings and office functions.",
  },
];

export type ProductOption = {
  id: string;
  label: string;
  /** Confirmed price in naira, or null for "Request price" */
  price: number | null;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image?: PhotoKey;
  mode: "order" | "design" | "enquire";
  /** e.g. "Size", "Pack", "Tiers" */
  optionLabel?: string;
  options?: ProductOption[];
  /** Flavour list id from `flavourSets`, if flavours apply */
  flavours?: keyof typeof flavourSets;
  /** Price when there are no options; null = Request price */
  price?: number | null;
  /** Highlight as a feature tile in the collection grid */
  feature?: boolean;
};

/** Flavour menus. Availability of each flavour is confirmed on WhatsApp. */
export const flavourSets = {
  cake: ["Vanilla", "Chocolate", "Red velvet", "Strawberry", "Lemon", "Marble", "Coconut"],
  wedding: ["Vanilla", "Chocolate", "Red velvet", "Fruit cake", "Marble", "Lemon"],
  cupcake: ["Vanilla", "Chocolate", "Red velvet", "Lemon", "Cookies & cream"],
  dessertCup: ["Chocolate", "Red velvet", "Fruit & cream", "Cookies & cream"],
} as const;

const inchSizes = (sizes: number[]): ProductOption[] =>
  sizes.map((s) => ({ id: `${s}in`, label: `${s}-inch`, price: null }));

export const products: Product[] = [
  // ── Birthday & celebration ───────────────────────────────────────
  {
    id: "signature-celebration",
    name: "Signature celebration cake",
    category: "celebration",
    description:
      "Soft sponge, smooth cream and fresh fruit, finished with a message of your choice.",
    image: "strawberryCelebration",
    mode: "order",
    optionLabel: "Size",
    options: inchSizes([6, 8, 10, 12]),
    flavours: "cake",
    feature: true,
  },
  {
    id: "buttercream-birthday",
    name: "Buttercream birthday cake",
    category: "celebration",
    description: "Piped buttercream in your colours, ready for candles and a crowd.",
    image: "buttercreamBirthday",
    mode: "order",
    optionLabel: "Size",
    options: inchSizes([6, 8, 10, 12]),
    flavours: "cake",
  },
  {
    id: "chocolate-indulgence",
    name: "Chocolate indulgence cake",
    category: "celebration",
    description: "Deep chocolate layers with cookies, caramel or ganache. Made for chocolate lovers.",
    image: "oreoCaramelCake",
    mode: "order",
    optionLabel: "Size",
    options: inchSizes([6, 8, 10]),
    flavours: "cake",
  },
  {
    id: "cake-cupcake-set",
    name: "Cake and cupcake set",
    category: "celebration",
    description: "A matching cake and cupcakes, so the celebration travels round the room.",
    image: "cakeAndCupcakes",
    mode: "order",
    optionLabel: "Set",
    options: [
      { id: "6in-6", label: "6-inch cake + 6 cupcakes", price: null },
      { id: "8in-12", label: "8-inch cake + 12 cupcakes", price: null },
    ],
    flavours: "cake",
  },

  // ── Wedding ──────────────────────────────────────────────────────
  {
    id: "three-tier-wedding",
    name: "Three-tier wedding cake",
    category: "wedding",
    description: "Clean, classic tiers for the reception table. Finish and flowers chosen with you.",
    image: "weddingThreeTier",
    mode: "order",
    optionLabel: "Tiers",
    options: [
      { id: "6-8-10", label: "6 + 8 + 10 inch", price: null },
      { id: "8-10-12", label: "8 + 10 + 12 inch", price: null },
    ],
    flavours: "wedding",
    feature: true,
  },
  {
    id: "two-tier-wedding",
    name: "Two-tier wedding cake",
    category: "wedding",
    description: "An elegant two-tier cake for intimate weddings and introductions.",
    image: "bowCake",
    mode: "order",
    optionLabel: "Tiers",
    options: [
      { id: "6-8", label: "6 + 8 inch", price: null },
      { id: "8-10", label: "8 + 10 inch", price: null },
    ],
    flavours: "wedding",
  },
  {
    id: "floral-wedding",
    name: "Floral statement cake",
    category: "wedding",
    description: "Fresh or sugar flowers cascading over the tiers, matched to your colours.",
    image: "weddingFloral",
    mode: "design",
  },

  // ── Custom ───────────────────────────────────────────────────────
  {
    id: "themed-custom",
    name: "Themed custom cake",
    category: "custom",
    description: "Characters, hobbies, careers or colours. Share your idea and we'll design around it.",
    image: "candyChocolateCake",
    mode: "design",
    feature: true,
  },
  {
    id: "luxury-finish",
    name: "Luxury finish cake",
    category: "custom",
    description: "Sculpted chocolate, gold detail and a finish made for photographs.",
    image: "chocolateGoldMousse",
    mode: "design",
  },

  // ── Desserts ─────────────────────────────────────────────────────
  {
    id: "cupcake-box",
    name: "Cupcake box",
    category: "desserts",
    description: "Swirled frosting on soft cupcakes. Mix flavours across the box.",
    image: "cupcakeTable",
    mode: "order",
    optionLabel: "Box",
    options: [
      { id: "6", label: "Box of 6", price: null },
      { id: "12", label: "Box of 12", price: null },
      { id: "24", label: "Box of 24", price: null },
    ],
    flavours: "cupcake",
    feature: true,
  },
  {
    id: "red-velvet-cupcakes",
    name: "Red velvet cupcakes",
    category: "desserts",
    description: "Velvety red sponge under cream cheese frosting.",
    image: "redVelvetCupcakes",
    mode: "order",
    optionLabel: "Box",
    options: [
      { id: "6", label: "Box of 6", price: null },
      { id: "12", label: "Box of 12", price: null },
    ],
  },
  {
    id: "dessert-cups",
    name: "Dessert cups",
    category: "desserts",
    description: "Layered cake, cream and toppings in a cup. Easy to share at parties.",
    image: "chocolateParfait",
    mode: "order",
    optionLabel: "Pack",
    options: [
      { id: "6", label: "Pack of 6", price: null },
      { id: "12", label: "Pack of 12", price: null },
      { id: "24", label: "Pack of 24", price: null },
    ],
    flavours: "dessertCup",
  },
  {
    id: "doughnuts",
    name: "Glazed doughnuts",
    category: "desserts",
    description: "Soft doughnuts with glaze and sprinkles.",
    image: "doughnuts",
    mode: "order",
    optionLabel: "Box",
    options: [
      { id: "6", label: "Box of 6", price: null },
      { id: "12", label: "Box of 12", price: null },
    ],
  },

  // ── Small chops ──────────────────────────────────────────────────
  {
    id: "small-chops-pack",
    name: "Small chops pack",
    category: "small-chops",
    description: "Puff-puff, samosa, spring rolls and more, packed per guest.",
    image: "samosas",
    mode: "order",
    optionLabel: "Pack",
    options: [
      { id: "single", label: "Individual pack", price: null },
      { id: "tray", label: "Party tray", price: null },
    ],
    feature: true,
  },
  {
    id: "spring-rolls",
    name: "Spring rolls",
    category: "small-chops",
    description: "Crisp, golden and filled with seasoned vegetables.",
    image: "springRolls",
    mode: "order",
    optionLabel: "Quantity",
    options: [
      { id: "12", label: "12 pieces", price: null },
      { id: "25", label: "25 pieces", price: null },
      { id: "50", label: "50 pieces", price: null },
    ],
  },
  {
    id: "sausage-rolls",
    name: "Sausage rolls",
    category: "small-chops",
    description: "Flaky pastry around a well-seasoned filling.",
    image: "pastryRolls",
    mode: "order",
    optionLabel: "Quantity",
    options: [
      { id: "12", label: "12 pieces", price: null },
      { id: "25", label: "25 pieces", price: null },
      { id: "50", label: "50 pieces", price: null },
    ],
  },
  {
    id: "puff-puff",
    name: "Puff-puff",
    category: "small-chops",
    description: "Soft, sweet and golden. The first tray to empty at every party.",
    mode: "order",
    optionLabel: "Quantity",
    options: [
      { id: "25", label: "25 pieces", price: null },
      { id: "50", label: "50 pieces", price: null },
      { id: "100", label: "100 pieces", price: null },
    ],
  },

  // ── Event & corporate ────────────────────────────────────────────
  {
    id: "party-small-chops",
    name: "Small chops for your party",
    category: "events",
    description: "Packed small chops for your guest list, delivered or ready for pickup.",
    image: "eventBuffet",
    mode: "enquire",
    feature: true,
  },
  {
    id: "dessert-table",
    name: "Dessert table",
    category: "events",
    description: "Cake, cupcakes and dessert cups styled together for your event.",
    image: "dessertGlasses",
    mode: "enquire",
  },
  {
    id: "corporate-boxes",
    name: "Corporate treat boxes",
    category: "events",
    description: "Boxed pastries and desserts for meetings, launches and staff celebrations.",
    image: "pastryBoxes",
    mode: "enquire",
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);
