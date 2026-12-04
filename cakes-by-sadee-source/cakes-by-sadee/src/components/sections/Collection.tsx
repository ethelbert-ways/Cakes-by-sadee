"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories, products, type CategoryId, type Product } from "@/content/products";
import { productPriceLabel, optionRange } from "@/lib/pricing";
import { prefersReducedMotion, scrollToId } from "@/lib/scroll";
import { useOrder } from "../order/OrderProvider";
import Photo from "../ui/Photo";
import { Sprig } from "../ui/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Collection() {
  const root = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<CategoryId>("celebration");
  const first = useRef(true);

  const list = products.filter((p) => p.category === active);
  const current = categories.find((c) => c.id === active)!;

  // Let the ribbon links (and anything else) pick a category: #collection?cat
  useEffect(() => {
    const onPick = (e: Event) => setActive((e as CustomEvent<CategoryId>).detail);
    window.addEventListener("cbs:category", onPick);
    return () => window.removeEventListener("cbs:category", onPick);
  }, []);

  // Slide the underline under the active tab and keep it scrolled into view
  useIso(() => {
    const tabs = tabsRef.current;
    const btn = tabs?.querySelector<HTMLButtonElement>(`[data-cat="${active}"]`);
    if (!tabs || !btn || !indicator.current) return;
    const place = () => {
      gsap.to(indicator.current, {
        x: btn.offsetLeft,
        width: btn.offsetWidth,
        duration: first.current || prefersReducedMotion() ? 0 : 0.6,
        ease: "expo.out",
      });
    };
    place();
    const left = btn.offsetLeft - tabs.clientWidth / 2 + btn.offsetWidth / 2;
    tabs.scrollTo({ left, behavior: first.current || prefersReducedMotion() ? "auto" : "smooth" });
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Cards rise in when the category changes
  useIso(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion() || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.querySelectorAll("[data-card]"),
      { autoAlpha: 0, y: 36 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.07 },
    );
    ScrollTrigger.refresh();
  }, [active]);

  // Section heading reveal on first scroll into view
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-coll-head] > *", {
          y: 40,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });
        gsap.from("[data-card]", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: gridRef.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  const onTabKey = (e: React.KeyboardEvent) => {
    const idx = categories.findIndex((c) => c.id === active);
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % categories.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    else return;
    e.preventDefault();
    setActive(categories[next].id);
    tabsRef.current?.querySelector<HTMLButtonElement>(`[data-cat="${categories[next].id}"]`)?.focus();
  };

  return (
    <section id="collection" ref={root} aria-labelledby="collection-title" className="relative bg-cream py-20 md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div data-coll-head className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="collection-title" className="display-lg md:col-span-7">
            The collection
          </h2>
          <p className="max-w-[30rem] text-cocoa md:col-span-5 md:justify-self-end">
            Choose a cake or treat, pick your size and flavour, and send the order to us on WhatsApp. We confirm availability and the final price there.
          </p>
        </div>

        {/* Category tabs */}
        <div className="relative mt-12 border-b border-cocoa/15 md:mt-16">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Product categories"
            className="no-scrollbar relative -mx-5 flex gap-7 overflow-x-auto px-5 md:mx-0 md:gap-10 md:px-0"
            onKeyDown={onTabKey}
          >
            {categories.map((c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  data-cat={c.id}
                  aria-selected={selected}
                  aria-controls="collection-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  className={`shrink-0 whitespace-nowrap pb-4 pt-1 font-display text-[1.2rem] tracking-[-0.01em] transition-colors md:text-[1.45rem] ${
                    selected ? "text-ganache" : "text-cocoa-2 hover:text-ganache"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
            <span
              ref={indicator}
              aria-hidden
              className="absolute bottom-0 left-0 h-[2px] w-0 bg-ganache"
            />
          </div>
        </div>

        <div id="collection-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="pt-8 md:pt-10">
          <p className="mb-8 max-w-[40rem] text-cocoa md:mb-10">{current.blurb}</p>
          <div ref={gridRef} className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} feature={i === 0 && p.feature === true} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p, feature }: { product: Product; feature: boolean }) {
  const { openProduct, prefillStudio, prefillEvent } = useOrder();

  const action = () => {
    if (p.mode === "order") return openProduct(p.id);
    if (p.mode === "design") {
      prefillStudio({ design: p.name, eventType: p.category === "wedding" ? "Wedding" : "" });
      return scrollToId("custom-studio");
    }
    prefillEvent({ packageName: p.name });
    scrollToId("event-enquiry");
  };

  const cta = p.mode === "order" ? "Choose options" : p.mode === "design" ? "Design yours" : "Get a quote";
  const range = optionRange(p);

  return (
    <article
      data-card
      className={`group relative flex flex-col ${feature ? "sm:col-span-2 lg:row-span-2" : ""}`}
    >
      <div
        className={`relative overflow-hidden ${
          feature ? "arch aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[34rem] lg:flex-1" : "aspect-[4/5] rounded-[0.9rem]"
        }`}
      >
        {p.image ? (
          <Photo
            photo={p.image}
            sizes={feature ? "(min-width:1024px) 48vw, (min-width:640px) 96vw, 92vw" : "(min-width:1024px) 23vw, (min-width:640px) 46vw, 92vw"}
            imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.045]"
            fallbackLabel={p.name}
          />
        ) : (
          <MenuTile name={p.name} />
        )}
      </div>
      <div className={`flex flex-col pt-5 ${feature ? "" : "flex-1"}`}>
        <h3 className={`font-display tracking-[-0.015em] ${feature ? "text-[1.85rem] leading-[1.1]" : "text-[1.4rem] leading-[1.15]"}`}>
          {p.name}
        </h3>
        <p className="mt-2 max-w-[36rem] text-[0.98rem] text-cocoa">{p.description}</p>
        <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.92rem]">
          {range && (
            <div className="flex gap-1.5">
              <dt className="sr-only">{p.optionLabel ?? "Options"}</dt>
              <dd className="text-cocoa-2">{range}</dd>
            </div>
          )}
          <div className="flex gap-1.5">
            <dt className="sr-only">Price</dt>
            <dd className="font-medium text-ganache">{productPriceLabel(p)}</dd>
          </div>
        </dl>
        <div className="mt-auto pt-5">
          <button type="button" onClick={action} className="btn btn-outline !min-h-11 text-ganache after:absolute after:inset-0 after:content-['']">
            {cta}
            <span className="sr-only">: {p.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

/** For products without a photo: a typographic "menu card" tile */
function MenuTile({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-blush p-6 text-center">
      <Sprig className="size-5 text-gilt" />
      <span className="font-display text-[2rem] italic leading-none text-ganache">{name}</span>
      <span className="text-sm text-cocoa">Freshly fried for your order</span>
      <div aria-hidden className="absolute inset-3 rounded-[0.6rem] border border-gilt/50" />
    </div>
  );
}
