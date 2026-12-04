"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { X } from "lucide-react";
import { lockScroll, prefersReducedMotion } from "@/lib/scroll";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** "side" slides in from the right on desktop and up from the bottom on phones */
  variant?: "side" | "full";
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal sheet: focus is moved in and trapped, Escape closes,
 * focus returns to the button that opened it, and page scroll is locked.
 */
export default function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  variant = "side",
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    lockScroll(true);

    const panel = panelRef.current;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    if (panel && !prefersReducedMotion()) {
      gsap.fromTo(
        panel,
        isPhone || variant === "full" ? { yPercent: 12, opacity: 0 } : { xPercent: 8, opacity: 0 },
        { yPercent: 0, xPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out" },
      );
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    }
    // Focus the first field, or the close button
    const first = panel?.querySelector<HTMLElement>("[data-autofocus]") ?? panel?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key === "Tab" && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null,
        );
        if (!items.length) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, variant]);

  if (!open || typeof document === "undefined") return null;

  const layout =
    variant === "full"
      ? "inset-0 md:inset-6 rounded-none md:rounded-2xl"
      : "inset-x-0 bottom-0 max-h-[92svh] rounded-t-[1.75rem] md:inset-y-3 md:right-3 md:left-auto md:bottom-3 md:max-h-none md:w-[min(32rem,calc(100vw-1.5rem))] md:rounded-[1.5rem]";

  return createPortal(
    <div className="fixed inset-0 z-[80]">
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-ganache/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        className={`absolute flex flex-col overflow-hidden bg-cream text-ganache shadow-[0_30px_80px_-20px_rgba(42,22,17,0.5)] ${layout}`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-cocoa/12 px-6 pb-4 pt-5 md:px-7 md:pt-6">
          <div>
            <h2 id={titleId} className="display-md">
              {title}
            </h2>
            {description && (
              <p id={descId} className="mt-1 text-[0.95rem] text-cocoa">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-cocoa transition hover:bg-cream-2"
            aria-label="Close"
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5 md:px-7" data-lenis-prevent>
          {children}
        </div>
        {footer && (
          <footer className="border-t border-cocoa/12 bg-cream px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-7">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
