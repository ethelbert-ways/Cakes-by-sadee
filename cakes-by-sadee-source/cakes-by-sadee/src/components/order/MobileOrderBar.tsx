"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { scrollToId } from "@/lib/scroll";
import { useOrder } from "./OrderProvider";
import { WhatsAppIcon } from "../ui/Icons";

/**
 * Discreet ordering bar on phones. Appears after the hero, hides while
 * the footer (which has its own contact buttons) is on screen.
 */
export default function MobileOrderBar() {
  const { count, openBasket } = useOrder();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.getElementById("contact");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(window.scrollY > window.innerHeight * 0.75 && !nearFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-full bg-ganache/95 p-1.5 shadow-[0_18px_40px_-12px_rgba(42,22,17,0.6)] backdrop-blur transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
      }`}
      aria-hidden={!show}
    >
      {count > 0 ? (
        <button type="button" onClick={openBasket} tabIndex={show ? 0 : -1} className="btn !min-h-11 flex-1 !px-4 text-[0.95rem] text-cream">
          <ShoppingBag className="size-[1.1rem]" aria-hidden /> Your order ({count})
        </button>
      ) : (
        <a
          href="#collection"
          tabIndex={show ? 0 : -1}
          onClick={(e) => {
            e.preventDefault();
            scrollToId("collection");
          }}
          className="btn !min-h-11 flex-1 !px-4 text-[0.95rem] text-cream"
        >
          Browse cakes
        </a>
      )}
      <a
        href={whatsappUrl(messages.order)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="btn btn-light !min-h-11 flex-1 !px-4 text-[0.95rem]"
      >
        <WhatsAppIcon className="size-[1.1rem]" /> WhatsApp
      </a>
    </div>
  );
}
