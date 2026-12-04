"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { gallery, galleryFilters, type GalleryFilter } from "@/content/gallery-and-reviews";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { lockScroll, prefersReducedMotion } from "@/lib/scroll";
import Photo from "../ui/Photo";

gsap.registerPlugin(Flip);

const shapeClass = { tall: "aspect-[3/4]", wide: "aspect-[4/3]", square: "aspect-square" } as const;

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const visible = gallery.filter((g) => filter === "All" || g.category === filter);
  const hasIllustrative = gallery.some((g) => photos[g.photo].kind === "illustrative");

  const choose = (f: GalleryFilter) => {
    if (f === filter) return;
    if (gridRef.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll("[data-tile]"));
    }
    setFilter(f);
  };

  // Smoothly move tiles to their new places after filtering
  useEffect(() => {
    const state = flipState.current;
    if (!state || !gridRef.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: gridRef.current.querySelectorAll("[data-tile]"),
      duration: 0.7,
      ease: "expo.inOut",
      absolute: true,
      stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out", delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.3 }),
    });
  }, [filter]);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-cream py-20 md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="gallery-title" className="display-lg md:col-span-6">
            Gallery
          </h2>
          <p className="max-w-[32rem] text-cocoa md:col-span-6 md:justify-self-end">
            {hasIllustrative ? (
              <>
                Styles we love to make, for ideas and inspiration. For our latest bakes, follow{" "}
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline text-ganache">
                  {site.instagram.handle}
                </a>
                .
              </>
            ) : (
              "Cakes, desserts and small chops from our kitchen."
            )}
          </p>
        </div>

        <div role="group" aria-label="Filter gallery" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:mt-12 md:flex-wrap md:px-0">
          {galleryFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className={`chip shrink-0 text-[0.95rem] ${filter === f ? "!border-ganache bg-ganache text-cream" : "text-ganache"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul ref={gridRef} className="mt-8 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4" aria-live="polite">
          {visible.map((g) => {
            const idx = gallery.indexOf(g);
            return (
              <li key={g.photo} data-tile data-flip-id={g.photo} className="mb-3 break-inside-avoid md:mb-5">
                <button
                  type="button"
                  onClick={() => setOpen(idx)}
                  className={`group relative block w-full overflow-hidden rounded-[0.8rem] ${shapeClass[g.shape ?? "square"]}`}
                >
                  <Photo
                    photo={g.photo}
                    sizes="(min-width:1024px) 23vw, (min-width:768px) 31vw, 47vw"
                    imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
                    fallbackLabel=""
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ganache/70 to-transparent p-3 pt-10 text-left text-cream opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                    <span className="font-display text-[1.02rem] leading-tight md:text-[1.15rem]">{g.title}</span>
                    <Expand className="size-4 shrink-0" aria-hidden />
                  </span>
                  <span className="sr-only">Open larger view</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} list={visible.map((v) => gallery.indexOf(v))} />}
    </section>
  );
}

function Lightbox({ index, onClose, onIndex, list }: { index: number; onClose: () => void; onIndex: (i: number) => void; list: number[] }) {
  const item = gallery[index];
  const photo = photos[item.photo];
  const pos = list.indexOf(index);
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const step = useCallback(
    (d: number) => {
      const next = list[(pos + d + list.length) % list.length];
      onIndex(next);
    },
    [list, pos, onIndex],
  );

  useEffect(() => {
    returnFocus.current = document.activeElement as HTMLElement;
    lockScroll(true);
    ref.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    if (!prefersReducedMotion()) gsap.fromTo(ref.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
    return () => {
      lockScroll(false);
      returnFocus.current?.focus();
    };
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion() && imgRef.current) {
      gsap.fromTo(imgRef.current, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out" });
    }
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && ref.current) {
        const els = Array.from(ref.current.querySelectorAll<HTMLElement>("button, a[href]"));
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, photo ${pos + 1} of ${list.length}`}
      className="fixed inset-0 z-[90] flex flex-col bg-[#140a07]/95 text-cream"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <p className="text-[0.95rem] tabular-nums text-cream/70">
          {pos + 1} / {list.length}
        </p>
        <button data-close type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full hover:bg-cream/10" aria-label="Close gallery">
          <X className="size-6" aria-hidden />
        </button>
      </div>
      <div className="relative min-h-0 flex-1" onClick={onClose}>
        <div ref={imgRef} className="absolute inset-0 mx-4 md:mx-24" onClick={(e) => e.stopPropagation()}>
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
        </div>
        <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream/20 md:grid" aria-label="Previous photo">
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream/20 md:grid" aria-label="Next photo">
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>
      <div className="flex items-end justify-between gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:px-6 md:pb-6">
        <div>
          <p className="font-display text-[1.3rem]">{item.title}</p>
          {photo.kind === "illustrative" && photo.credit && (
            <p className="mt-0.5 text-sm text-cream/65">
              Style reference. Photo by{" "}
              <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                {photo.credit} on Unsplash
              </a>
            </p>
          )}
        </div>
        <div className="flex gap-2 md:hidden">
          <button type="button" onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-cream/10" aria-label="Previous photo">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-cream/10" aria-label="Next photo">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
