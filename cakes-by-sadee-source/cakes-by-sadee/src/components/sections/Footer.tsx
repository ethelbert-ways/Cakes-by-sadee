"use client";

import { Phone } from "lucide-react";
import { igHandleUrl, site, telHref } from "@/content/site";
import { messages, whatsappUrl } from "@/lib/whatsapp";
import { scrollToId } from "@/lib/scroll";
import { navLinks } from "../Nav";
import { InstagramIcon, Sprig, WhatsAppIcon } from "../ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" aria-labelledby="contact-title" className="on-dark grain beads relative bg-ganache pb-28 pt-20 text-on-dark [--bead:var(--color-ganache)] md:pb-12 md:pt-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <h2 id="contact-title" className="display-xl max-w-[14ch]">
          Let&apos;s make something sweet.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsappUrl(messages.general)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <a href={whatsappUrl(messages.delivery())} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-on-dark">
            Ask about delivery or pickup
          </a>
        </div>

        <div className="mt-20 grid gap-12 border-t border-on-dark/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-[0.95rem] text-on-dark-muted">Call or WhatsApp</h3>
            <a href={telHref} className="mt-2 inline-flex items-center gap-2 font-display text-[1.6rem] tabular-nums">
              <Phone className="size-5 text-gilt-2" aria-hidden /> {site.phoneDisplay}
            </a>
          </div>
          <div>
            <h3 className="text-[0.95rem] text-on-dark-muted">Instagram</h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {[site.instagram.handle, "@cbs_ogun"].map((h) => (
                <li key={h}>
                  <a href={igHandleUrl(h)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 link-underline">
                    <InstagramIcon className="size-[1.1rem]" /> {h}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[0.95rem] text-on-dark-muted">Find us</h3>
            <ul className="mt-2 flex flex-col gap-2">
              {site.branches.map((b) => (
                <li key={b.id}>
                  <span className="font-medium">{b.area}</span>
                  {b.address && <span className="block text-on-dark-muted">{b.address}</span>}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer">
            <h3 className="text-[0.95rem] text-on-dark-muted">On this page</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(l.id);
                    }}
                    className="inline-flex min-h-9 items-center link-underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-on-dark/15 pt-8 text-sm text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2">
            <Sprig className="size-3 text-gilt" /> © {year} {site.name}. Orders are confirmed on WhatsApp.
          </p>
          <p>Some photos are style references from Unsplash, credited in the gallery.</p>
        </div>
      </div>
    </footer>
  );
}
