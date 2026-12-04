"use client";

import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { deliveryFeeMessage, deliveryZones } from "@/content/ordering";
import { igHandleUrl, site } from "@/content/site";
import { formatNaira, messages, whatsappUrl } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "../ui/Icons";

export default function Delivery() {
  const [area, setArea] = useState("");
  const confirmed = deliveryZones.filter((z) => z.confirmed && typeof z.fee === "number");

  return (
    <section id="delivery" aria-labelledby="delivery-title" className="beads relative bg-cream-2 py-20 [--bead:var(--color-cream-2)] md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="delivery-title" className="display-lg md:col-span-7">
            Pickup and delivery
          </h2>
          <p className="max-w-[30rem] text-cocoa md:col-span-5 md:justify-self-end">
            Collect from Surulere or our Ogun branch, or have your order delivered. {deliveryFeeMessage}
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          {site.branches.map((b) => (
            <article key={b.id} className="flex flex-col rounded-[1.2rem] bg-butter p-6 md:p-8">
              <p className="text-[0.95rem] text-cocoa-2">{b.id === "lagos" ? "Main kitchen" : "Branch"}</p>
              <h3 className="mt-1 font-display text-[2rem] leading-tight">{b.area}</h3>
              <dl className="mt-6 flex flex-col gap-4 text-[0.98rem]">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
                  <div>
                    <dt className="sr-only">Address</dt>
                    <dd>
                      {b.address ?? "Exact pickup address is shared on WhatsApp when your order is confirmed."}
                      {b.mapUrl && (
                        <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="ml-2 link-underline">
                          Open in Maps
                        </a>
                      )}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
                  <div>
                    <dt className="sr-only">Pickup times</dt>
                    <dd>{b.hours ?? "Pickup times are arranged with you on WhatsApp."}</dd>
                  </div>
                </div>
                {b.instagram && (
                  <div className="flex gap-3">
                    <InstagramIcon className="mt-0.5 size-5 shrink-0 text-gilt" />
                    <div>
                      <dt className="sr-only">Instagram</dt>
                      <dd>
                        <a href={igHandleUrl(b.instagram)} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 link-underline">
                          {b.instagram}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="display-md">How delivery works</h3>
            <ol className="mt-8 flex flex-col gap-6">
              {[
                ["Send your order with your area", "Add your delivery area when you send your order or enquiry on WhatsApp."],
                ["We confirm the fee and timing", "Delivery fees depend on distance, so we confirm yours before you commit."],
                ["Confirm your order", "Once you're happy with the total, we lock in your date."],
                ["Delivered, or ready to collect", "Your order arrives at the agreed time, or is ready at your chosen branch."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                  <span className="font-display text-[1.5rem] italic leading-none text-gilt">{i + 1}</span>
                  <div>
                    <p className="font-medium">{t}</p>
                    <p className="mt-1 text-[0.97rem] text-cocoa">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[1.2rem] bg-ganache p-6 text-on-dark md:p-8">
              <h3 className="font-display text-[1.7rem] leading-tight">Check delivery to your area</h3>
              <p className="mt-2 text-on-dark-muted">Tell us where you are and we&apos;ll reply with availability and the delivery fee.</p>
              <form
                className="mt-6 flex flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(whatsappUrl(messages.delivery(area)), "_blank", "noopener,noreferrer");
                }}
              >
                <label htmlFor="delivery-check" className="sr-only">
                  Your area
                </label>
                <input
                  id="delivery-check"
                  list="delivery-areas"
                  className="field field-dark flex-1"
                  placeholder="Your area, e.g. Ikeja, Lagos"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
                <a
                  href={whatsappUrl(messages.delivery(area))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light shrink-0"
                >
                  <WhatsAppIcon className="size-[1.1rem]" /> Check on WhatsApp
                </a>
              </form>
              {confirmed.length > 0 && (
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-on-dark/15 pt-5 text-[0.95rem]">
                  {confirmed.map((z) => (
                    <li key={z.area} className="flex justify-between gap-2">
                      <span>{z.area}</span>
                      <span className="text-on-dark-muted">{formatNaira(z.fee!)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-6 border-t border-on-dark/15 pt-5 text-[0.95rem] text-on-dark-muted">{site.sameDayNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
