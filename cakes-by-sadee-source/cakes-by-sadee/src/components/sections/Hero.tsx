"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { scrollToId } from "@/lib/scroll";
import Photo from "../ui/Photo";
import SplitText from "../reactbits/SplitText";
import { Sprig, WhatsAppIcon } from "../ui/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

declare global {
  interface Window {
    __heroReady?: boolean;
  }
}

/**
 * The opening: an arched "cake dome" window lifts to reveal the cake while
 * the headline rises line by line. On scroll the photo drifts inside its
 * arch and the type eases away. Content is clickable from the first frame.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      window.__heroReady = true;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.set("[data-reveal='hero']", { visibility: "visible" })
          .fromTo(
            "[data-hero-window]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" },
            0,
          )
          .fromTo("[data-hero-img]", { scale: 1.28 }, { scale: 1, duration: 2.2 }, 0)
          .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.75)
          .fromTo("[data-hero-badge]", { autoAlpha: 0, scale: 0.6, rotate: -40 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4 }, 1.1);

        // Scroll: photo drifts inside the arch, headline floats up a little
        gsap.to("[data-hero-img]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-copy]", {
          y: -60,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "35% top", end: "bottom top", scrub: true },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-reveal='hero']", { visibility: "visible" });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-label={`${site.name}, welcome`}
      className="relative overflow-hidden bg-cream pt-16 md:pt-[72px]"
    >
      {/* Soft blush field behind the arch */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20vw] top-[8%] h-[80vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-blush)_0%,transparent_100%)] opacity-70"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[90rem] grid-cols-1 items-end gap-y-8 px-5 pb-10 pt-4 md:min-h-[calc(100svh-72px)] md:grid-cols-12 md:items-center md:gap-x-8 md:px-8 md:pb-14">
        {/* Photo in an arched window */}
        <div className="relative order-1 md:order-2 md:col-span-5 md:col-start-8 md:self-stretch md:py-6">
          <div className="relative mx-auto h-[38svh] max-h-[26rem] w-[min(100%,22rem)] md:mx-0 md:ml-auto md:h-full md:max-h-[44rem] md:min-h-[30rem] md:w-full">
            <div data-reveal="hero" data-hero-window className="arch absolute inset-0 shadow-[0_40px_80px_-40px_rgba(42,22,17,0.55)]">
              <div data-hero-img className="absolute inset-0 will-change-transform">
                <Photo
                  photo="chocolateGoldMousse"
                  preload
                  sizes="(min-width: 768px) 40vw, 90vw"
                  fallbackLabel="Chocolate and gold"
                />
              </div>
            </div>

            {/* Rotating badge */}
            <div
              data-reveal="hero"
              data-hero-badge
              aria-hidden
              className="absolute -bottom-5 -right-2 size-24 text-ganache md:-left-14 md:bottom-12 md:right-auto md:size-36"
            >
              <svg viewBox="0 0 200 200" className="spin-slow size-full">
                <defs>
                  <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                </defs>
                <circle cx="100" cy="100" r="98" fill="var(--color-cream)" />
                <text className="font-display" fontSize="17" fill="currentColor">
                  <textPath href="#badge-circle" textLength="458" lengthAdjust="spacing">
                    Baked in Surulere ✦ Lagos &amp; Ogun ✦ Cakes by Sadee ✦
                  </textPath>
                </text>
              </svg>
              <Sprig className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 text-gilt md:size-7" />
            </div>
          </div>
        </div>

        {/* Copy */}
        <div data-hero-copy className="order-2 md:order-1 md:col-span-7 md:pb-8">
          <p data-reveal="hero" data-hero-fade className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.95rem] text-cocoa md:mb-8">
            <span className="hidden whitespace-nowrap font-display text-[1.05rem] italic text-ganache sm:inline">{site.name}</span>
            <Sprig className="size-3 text-gilt" />
            Surulere, Lagos and Ogun State
          </p>

          <SplitText
            tag="h1"
            text={site.tagline}
            revealKey="hero"
            trigger="load"
            splitType="lines"
            mask
            delay={110}
            duration={1.3}
            ease="expo.out"
            from={{ yPercent: 105 }}
            to={{ yPercent: 0 }}
            textAlign="left"
            className="display-xl max-w-[12ch] text-ganache"
          />

          <p data-reveal="hero" data-hero-fade className="lede mt-6 max-w-[34rem] text-cocoa md:mt-8">
            {site.intro}
          </p>

          <div data-reveal="hero" data-hero-fade className="mt-7 flex flex-wrap items-center gap-3 md:mt-10">
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("collection");
              }}
              className="btn btn-primary"
            >
              Explore our collection
            </a>
            <a href={whatsappUrl(messages.order)} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-ganache">
              <WhatsAppIcon className="size-[1.15rem]" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
