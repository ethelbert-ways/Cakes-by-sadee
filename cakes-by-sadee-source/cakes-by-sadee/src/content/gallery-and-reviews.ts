import type { PhotoKey } from "./images";

/**
 * GALLERY
 * ------------------------------------------------------------------
 * Each tile points at a photo in content/images.ts. When you add real
 * Cakes by Sadee photos (kind: "portfolio"), list them first.
 */

export const galleryFilters = [
  "All",
  "Birthday cakes",
  "Wedding cakes",
  "Custom designs",
  "Desserts",
  "Small chops",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

export type GalleryItem = {
  photo: PhotoKey;
  category: Exclude<GalleryFilter, "All">;
  title: string;
  /** Tile shape in the grid */
  shape?: "tall" | "wide" | "square";
};

export const gallery: GalleryItem[] = [
  { photo: "weddingGrand", category: "Wedding cakes", title: "Three tiers, all white", shape: "tall" },
  { photo: "strawberryCelebration", category: "Birthday cakes", title: "Strawberries and cream", shape: "square" },
  { photo: "chocolateGoldMousse", category: "Custom designs", title: "Chocolate and gold", shape: "square" },
  { photo: "redVelvetCupcakes", category: "Desserts", title: "Red velvet cupcakes", shape: "wide" },
  { photo: "samosas", category: "Small chops", title: "Golden samosas", shape: "square" },
  { photo: "weddingWhiteIcing", category: "Wedding cakes", title: "Flowers on white icing", shape: "tall" },
  { photo: "cakeAndCupcakes", category: "Birthday cakes", title: "Cake with matching cupcakes", shape: "square" },
  { photo: "candyChocolateCake", category: "Custom designs", title: "Sweet-shop chocolate cake", shape: "tall" },
  { photo: "chocolateParfait", category: "Desserts", title: "Chocolate dessert cup", shape: "square" },
  { photo: "springRolls", category: "Small chops", title: "Spring rolls", shape: "wide" },
  { photo: "bowCake", category: "Wedding cakes", title: "Satin bow tiers", shape: "square" },
  { photo: "buttercreamBirthday", category: "Birthday cakes", title: "Piped buttercream", shape: "square" },
  { photo: "doughnuts", category: "Desserts", title: "Glazed doughnuts", shape: "square" },
  { photo: "pastryRolls", category: "Small chops", title: "Pastry rolls", shape: "square" },
  { photo: "oreoCaramelCake", category: "Custom designs", title: "Cookies and caramel", shape: "wide" },
];

/**
 * CUSTOMER REVIEWS
 * ------------------------------------------------------------------
 * Only add genuine reviews you have permission to publish.
 * Leave the list empty and the section points customers to Instagram instead.
 *
 * Example:
 * { quote: "The cake was beautiful and tasted even better.",
 *   name: "Adaeze O.", occasion: "Birthday cake", source: "Instagram DM" }
 */
export type Review = {
  quote: string;
  name: string;
  occasion?: string;
  source?: string;
};

export const reviews: Review[] = [];
