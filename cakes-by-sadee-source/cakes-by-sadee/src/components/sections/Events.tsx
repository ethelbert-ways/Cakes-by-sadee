"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import Photo from "../ui/Photo";
import { WhatsAppIcon } from "../ui/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  { name: "Wedding cakes", note: "Tiered cakes for white and traditional weddings" },
  { name: "Multi-tier cakes", note: "Three, four tiers and up, designed around your colours" },
  { name: "Corporate desserts", note: "Treat boxes, cupcakes and dessert cups for the office" },
  { name: "Bulk small chops", note: "Packed per guest for receptions and functions" },
  { name: "Event packages", note: "Cake, small chops and desserts together, one order" },
];

/** Weddings & corporate: an editorial spread for higher-value orders */
export default function Events() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Large image opens like a curtain, then drifts as you scroll
        gsap.fromTo(
          "[data-ev-frame]",
          { clipPath: "inset(14% 10% 14% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: "[data-ev-frame]", start: "top 90%", end: "top 25%", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-ev-img]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.from("[data-ev-row]", {
          x: -24,
          autoAlpha: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-ev-list]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="events" ref={root} aria-labelledby="events-title" className="on-dark grain relative overflow-hidden bg-ganache-2 py-20 text-on-dark md:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <div data-ev-frame className="relative aspect-[4/5] overflow-hidden rounded-[1rem] lg:sticky lg:top-24 lg:aspect-auto lg:h-[calc(100svh-8rem)]">
            <div data-ev-img className="absolute -inset-y-[10%] inset-x-0">
              <Photo photo="weddingGrand" sizes="(min-width:1024px) 46vw, 92vw" fallbackLabel="Wedding cake" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-6 lg:py-10">
          <h2 id="events-title" className="display-lg">
            Weddings, functions and big days
          </h2>
          <p className="lede mt-6 max-w-[34rem] text-on-dark-muted">
            From an intimate introduction to a reception for hundreds, we plan the cake, small chops and desserts with you, so they arrive the way you pictured them.
          </p>

          <ul data-ev-list className="mt-12 border-t border-on-dark/15">
            {services.map((s) => (
              <li key={s.name} data-ev-row className="grid gap-1 border-b border-on-dark/15 py-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
                <span className="font-display text-[1.45rem] leading-tight">{s.name}</span>
                <span className="text-on-dark-muted sm:pt-1">{s.note}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={whatsappUrl(messages.weddingEvent)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <WhatsAppIcon /> Discuss your event
            </a>
            <p className="text-[0.95rem] text-on-dark-muted">Booking early helps us hold your date.</p>
          </div>

          <figure className="mt-16 grid grid-cols-[7rem_1fr] items-center gap-5 sm:grid-cols-[10rem_1fr]">
            <div className="relative aspect-square overflow-hidden rounded-full">
              <Photo photo="pastryBoxes" sizes="10rem" fallbackLabel="Corporate treat boxes" />
            </div>
            <figcaption>
              <p className="font-display text-[1.35rem] leading-tight">Corporate orders</p>
              <p className="mt-1.5 text-[0.97rem] text-on-dark-muted">
                Treat boxes for meetings, product launches and staff celebrations. Tell us your headcount and delivery time.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
