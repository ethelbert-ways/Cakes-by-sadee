"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Menu, ShoppingBag, X } from "lucide-react";
import { site } from "@/content/site";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { lockScroll, prefersReducedMotion, scrollToId } from "@/lib/scroll";
import { useOrder } from "./order/OrderProvider";
import { InstagramIcon, WhatsAppIcon } from "./ui/Icons";

export const navLinks = [
  { id: "collection", label: "Collection" },
  { id: "find-your-cake", label: "Cake sizes" },
  { id: "custom-studio", label: "Custom cakes" },
  { id: "small-chops", label: "Small chops" },
  { id: "events", label: "Weddings & events" },
  { id: "gallery", label: "Gallery" },
  { id: "delivery", label: "Delivery" },
];

export default function Nav() {
  const { count, openBasket } = useOrder();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: staggered entrance, Escape to close, focus handling
  useEffect(() => {
    const menu = menuRef.current;
    if (!menuOpen || !menu) return;
    lockScroll(true);
    if (!prefersReducedMotion()) {
      gsap.fromTo(menu, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "expo.inOut" });
      gsap.fromTo(
        menu.querySelectorAll("[data-menu-item]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.045, delay: 0.18 },
      );
    }
    menu.querySelector<HTMLElement>("a,button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [menuOpen]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    // wait a frame so the scroll lock is released first
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          menuOpen
            ? "bg-transparent text-on-dark"
            : scrolled
              ? "bg-cream/88 shadow-[0_1px_0_rgba(91,59,47,0.12)] backdrop-blur-md"
              : "bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[90rem] items-center gap-4 px-5 md:h-[72px] md:px-8">
          <a href="#top" onClick={go("top")} className="-my-3 inline-block py-3 font-display text-[1.35rem] leading-none tracking-[-0.02em] md:text-[1.5rem]">
            Cakes <span className="italic opacity-70">by</span> Sadee
          </a>

          <ul className="ml-auto hidden items-center gap-6 xl:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)} className="text-[0.95rem] text-cocoa transition-colors hover:text-ganache">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1.5 xl:ml-6">
            <button
              type="button"
              onClick={openBasket}
              className="relative grid size-11 place-items-center rounded-full transition hover:bg-cocoa/10"
              aria-label={count ? `Your order, ${count} item${count === 1 ? "" : "s"}` : "Your order (empty)"}
            >
              <ShoppingBag className="size-[1.3rem]" aria-hidden />
              {count > 0 && (
                <span className="absolute right-1 top-1 grid min-w-[1.15rem] place-items-center rounded-full bg-rose px-1 text-[0.7rem] font-semibold leading-[1.15rem] text-cream">
                  {count}
                </span>
              )}
            </button>
            <a
              href={whatsappUrl(messages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden !min-h-11 !px-5 text-[0.95rem] md:inline-flex"
            >
              <WhatsAppIcon className="size-[1.15rem]" />
              Order on WhatsApp
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-11 place-items-center rounded-full transition hover:bg-cocoa/10 xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="on-dark grain fixed inset-0 z-40 flex flex-col bg-ganache px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 text-on-dark xl:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.id} className="overflow-hidden">
                <a
                  data-menu-item
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className="block py-1.5 font-display text-[clamp(1.9rem,8vw,3rem)] leading-tight tracking-[-0.02em]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <a href={whatsappUrl(messages.order)} target="_blank" rel="noopener noreferrer" className="btn btn-light w-full">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
            <div className="flex items-center justify-between text-on-dark-muted">
              <a href={`tel:+${site.phoneIntl}`} className="link-underline py-2">
                {site.phoneDisplay}
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2">
                <InstagramIcon className="size-5" /> {site.instagram.handle}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
