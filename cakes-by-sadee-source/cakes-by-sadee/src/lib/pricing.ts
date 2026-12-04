import type { Product } from "@/content/products";
import { formatNaira } from "./whatsapp";

/** "From ₦18,000" when any option has a confirmed price, otherwise "Request price" */
export function productPriceLabel(p: Product) {
  const prices = (p.options ?? []).map((o) => o.price).filter((n): n is number => typeof n === "number");
  if (typeof p.price === "number") prices.push(p.price);
  if (!prices.length) return p.mode === "order" ? "Request price" : "Get a quote";
  const min = Math.min(...prices);
  return prices.length > 1 ? `From ${formatNaira(min)}` : formatNaira(min);
}

export function optionRange(p: Product) {
  if (!p.options?.length) return null;
  if (p.options.length === 1) return p.options[0].label;
  return `${p.options[0].label} to ${p.options[p.options.length - 1].label}`;
}
