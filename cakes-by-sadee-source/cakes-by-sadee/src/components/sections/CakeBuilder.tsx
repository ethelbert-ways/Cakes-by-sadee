"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  builderCategories,
  builderFlavours,
  builderPrices,
  builderSizes,
  builderTiers,
  occasions,
  type BuilderCategoryId,
  type BuilderSize,
} from "@/content/ordering";
import { site } from "@/content/site";
import { formatDate, formatNaira, whatsappUrl } from "@/lib/whatsapp";
import { prefersReducedMotion } from "@/lib/scroll";
import { useOrder } from "../order/OrderProvider";
import { Choices, Field, Stepper, todayISO } from "../ui/Form";
import Photo from "../ui/Photo";
import { WhatsAppIcon } from "../ui/Icons";

const useLayoutEffectSafe = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const CX = 200;
const MAX_R = 172;
const radiusFor = (inch: number) => (inch / 12) * MAX_R;
const cm = (inch: number) => Math.round(inch * 2.54);

/** The tiers that sit on a base of `size`, each 2 inches smaller */
function tierSizes(base: number, tiers: number) {
  return Array.from({ length: tiers }, (_, i) => base - i * 2).filter((s) => s >= 4);
}

/**
 * "Find your cake": a to-scale, top-down drawing of the cake on its board.
 * Answers the questions customers ask most — what sizes, how big, which
 * flavours, how much — before they message.
 */
export default function CakeBuilder() {
  const { addItem, openBasket, details, setDetails } = useOrder();
  const [cat, setCat] = useState<BuilderCategoryId>("celebration");
  const [size, setSize] = useState<BuilderSize>(8);
  const [tiersWanted, setTiers] = useState(1);
  const [flavour, setFlavour] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [occasion, setOccasion] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const allowedTiers = builderTiers[cat];
  // Tiers that fit this category and this base size (small tiers can't stack on a small base)
  const validTiers = allowedTiers.filter((t) => tierSizes(size, t).length === t);
  const tiers = validTiers.includes(tiersWanted) ? tiersWanted : validTiers[validTiers.length - 1] ?? 1;
  const stack = tierSizes(size, tiers);
  const price = builderPrices[cat][size];
  const catName = builderCategories.find((c) => c.id === cat)!.name;
  const catImage = builderCategories.find((c) => c.id === cat)!.image;

  // Animate the drawing to the new size: React renders the final radius,
  // and before paint we tween from the previous radius to it.
  const prevRadii = useRef<number[]>([]);
  useLayoutEffectSafe(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const instant = prefersReducedMotion();
    const circles = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-tier]"));
    circles.forEach((c, i) => {
      const r = Number(c.dataset.r);
      const from = prevRadii.current[i] ?? 0;
      if (!instant && from !== r) {
        gsap.fromTo(c, { attr: { r: from } }, { attr: { r }, duration: 0.9, ease: "elastic.out(1,0.75)" });
      }
    });
    prevRadii.current = circles.map((c) => Number(c.dataset.r));
    if (!instant) {
      gsap.to(svg.querySelector("[data-beads]"), { rotate: "+=40", svgOrigin: "200 200", duration: 1.2, ease: "expo.out" });
    }
  }, [size, tiers]);

  const sizeLabel = `${size}-inch${stack.length > 1 ? ` base, ${stack.length} tiers (${stack.map((s) => `${s}″`).join(" + ")})` : ""}`;
  const optionText = stack.length > 1 ? `${stack.join(" + ")} inch, ${stack.length} tiers` : `${size}-inch`;

  const add = () => {
    if (!flavour) {
      setError("Choose a flavour.");
      return;
    }
    addItem({
      productId: `builder-${cat}`,
      name: `${catName} cake`,
      option: optionText,
      optionLabel: "Size",
      flavour,
      quantity: qty,
      occasion: occasion || null,
      unitPrice: price,
    });
    if (date && !details.date) setDetails({ date });
    setAdded(true);
    openBasket();
  };

  const askMessage = [
    `Hello ${site.name}, how much is a ${optionText} ${catName.toLowerCase()} cake?`,
    flavour ? `Flavour: ${flavour}` : null,
    qty > 1 ? `Quantity: ${qty}` : null,
    occasion ? `Occasion: ${occasion}` : null,
    date ? `Date needed: ${formatDate(date)}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="find-your-cake" aria-labelledby="builder-title" className="beads relative bg-blush py-20 [--bead:var(--color-blush)] md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="builder-title" className="display-lg md:col-span-7">
            Find your cake size
          </h2>
          <p className="max-w-[30rem] text-cocoa md:col-span-5 md:justify-self-end">
            See each size to scale, choose a flavour and get the price. If a price isn&apos;t listed yet, we&apos;ll send it to you on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Drawing */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
              <svg ref={svgRef} viewBox="0 0 400 400" className="size-full" role="img" aria-label={`Top view of a ${sizeLabel} cake, drawn to scale`}>
                {/* cake board */}
                <circle cx={CX} cy={CX} r={MAX_R + 18} fill="var(--color-butter)" />
                <circle cx={CX} cy={CX} r={MAX_R + 18} fill="none" stroke="var(--color-gilt)" strokeOpacity=".55" strokeWidth="1" />
                {/* size guides */}
                {builderSizes.map((s) => (
                  <g key={s}>
                    <circle cx={CX} cy={CX} r={radiusFor(s)} fill="none" stroke="var(--color-cocoa)" strokeOpacity=".28" strokeDasharray="3 5" />
                    <text x={CX} y={CX - radiusFor(s) + 14} textAnchor="middle" fontSize="11" fill="var(--color-cocoa)" fillOpacity=".75" className="font-sans">
                      {s}″
                    </text>
                  </g>
                ))}
                {/* tiers, base first */}
                {stack.map((s, i) => (
                  <circle
                    key={`tier-${i}`}
                    data-tier
                    data-r={radiusFor(s)}
                    cx={CX}
                    cy={CX}
                    r={radiusFor(s)}
                    fill={i % 2 === 0 ? "var(--color-cream)" : "var(--color-blush)"}
                    stroke="var(--color-cocoa)"
                    strokeOpacity=".35"
                    style={{ filter: "drop-shadow(0 6px 10px rgba(42,22,17,.18))" }}
                  />
                ))}
                {/* piped beads around the top tier */}
                <g data-beads>
                  {Array.from({ length: 28 }, (_, i) => {
                    const top = stack[stack.length - 1] ?? size;
                    const r = radiusFor(top) - 9;
                    const a = (i / 28) * Math.PI * 2;
                    return <circle key={i} cx={CX + Math.cos(a) * r} cy={CX + Math.sin(a) * r} r={3.6} fill="var(--color-blush-2)" />;
                  })}
                </g>
              </svg>
              <div className="pointer-events-none absolute bottom-0 right-0 hidden h-32 w-24 overflow-hidden rounded-t-full border-4 border-blush shadow-lg sm:block md:h-40 md:w-28">
                <Photo photo={catImage} sizes="7rem" fallbackLabel="" />
              </div>
            </div>
            <p className="mt-6 text-center text-cocoa" aria-live="polite">
              <span className="font-display text-[1.5rem] text-ganache">{size}-inch</span>
              <span className="mx-2">round, about {cm(size)} cm across</span>
              {stack.length > 1 && <span className="block text-[0.95rem]">{stack.length} tiers: {stack.map((s) => `${s}″`).join(" + ")}</span>}
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-7 lg:col-span-6">
            <Choices
              legend="Type of cake"
              name="builder-cat"
              options={builderCategories.map((c) => c.id)}
              value={cat}
              onChange={setCat}
              render={(v) => builderCategories.find((c) => c.id === v)!.name}
            />
            <Choices
              legend="Size"
              name="builder-size"
              options={builderSizes}
              value={size}
              onChange={setSize}
              render={(v) => `${v}-inch`}
            />
            {validTiers.length > 1 && (
              <Choices
                legend="Tiers"
                name="builder-tiers"
                options={validTiers}
                value={tiers}
                onChange={setTiers}
                render={(v) => (v === 1 ? "Single" : `${v} tiers`)}
              />
            )}
            <Choices
              legend="Flavour"
              name="builder-flavour"
              options={builderFlavours}
              value={flavour}
              onChange={(v) => {
                setFlavour(v);
                setError("");
              }}
              error={error || undefined}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Occasion" optional>
                {(a) => (
                  <select {...a} className="field" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                    <option value="">Choose an occasion</option>
                    {occasions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Date needed" optional>
                {(a) => <input {...a} type="date" min={todayISO()} className="field" value={date} onChange={(e) => setDate(e.target.value)} />}
              </Field>
            </div>
            <div>
              <p className="mb-2 text-[0.95rem] font-medium">Quantity</p>
              <Stepper value={qty} onChange={setQty} label="Number of cakes" />
            </div>

            <div className="flex flex-col gap-4 rounded-[1.1rem] bg-cream p-5 md:flex-row md:items-center md:justify-between md:p-6">
              <div>
                <p className="text-[0.95rem] text-cocoa">{optionText} {catName.toLowerCase()} cake</p>
                <p className="font-display text-[1.9rem] leading-tight">{price ? formatNaira(price * qty) : "Request price"}</p>
              </div>
              <div className="flex flex-col gap-2 md:items-end">
                <button type="button" className="btn btn-primary" onClick={add}>
                  {added ? "Add another" : "Add to order"}
                </button>
                <a href={whatsappUrl(askMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-[0.95rem] text-cocoa link-underline">
                  <WhatsAppIcon className="size-4" /> Just ask the price on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
