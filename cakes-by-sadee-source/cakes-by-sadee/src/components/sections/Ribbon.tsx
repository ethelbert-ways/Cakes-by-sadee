"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories } from "@/content/products";
import { scrollToId } from "@/lib/scroll";
import { Sprig } from "../ui/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A ganache band between the hero and the collection. It drifts sideways as
 * you scroll (tied to scroll position, never on its own), and each word
 * jumps to that category.
 */
export default function Ribbon() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-ribbon-track]",
          { xPercent: 0 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  const pick = (id: string) => {
    window.dispatchEvent(new CustomEvent("cbs:category", { detail: id }));
    scrollToId("collection");
  };

  const row = [...categories, ...categories];

  return (
    <div ref={root} className="on-dark grain relative overflow-hidden bg-ganache py-5 text-on-dark md:py-7">
      <nav aria-label="Shop by category">
        <ul data-ribbon-track className="flex w-max items-center gap-8 whitespace-nowrap pl-6 md:gap-12">
          {row.map((c, i) => (
            <li key={`${c.id}-${i}`} className="flex items-center gap-8 md:gap-12" aria-hidden={i >= categories.length || undefined}>
              <button
                type="button"
                tabIndex={i >= categories.length ? -1 : 0}
                onClick={() => pick(c.id)}
                className="font-display text-[1.6rem] italic tracking-[-0.01em] text-on-dark transition-colors hover:text-gilt-2 md:text-[2.4rem]"
              >
                {c.name}
              </button>
              <Sprig className="size-4 text-gilt md:size-5" />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
