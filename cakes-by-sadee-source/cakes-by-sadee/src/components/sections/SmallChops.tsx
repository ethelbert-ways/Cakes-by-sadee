"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { eventTypes, packages, smallChopsItems } from "@/content/ordering";
import { eventMessage, formatNaira, whatsappUrl } from "@/lib/whatsapp";
import { scrollToId } from "@/lib/scroll";
import { useOrder } from "../order/OrderProvider";
import Photo from "../ui/Photo";
import Sheet from "../ui/Sheet";
import { Field, todayISO } from "../ui/Form";
import { Sprig, WhatsAppIcon } from "../ui/Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Small chops & desserts: plates seen from above, package menu cards, and the event enquiry. */
export default function SmallChops() {
  const root = useRef<HTMLElement>(null);
  const { prefillEvent } = useOrder();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Plates turn slightly as they come into view, like being set on a table
        gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((el, i) => {
          gsap.from(el, {
            rotate: i % 2 ? 14 : -14,
            scale: 0.86,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  const quote = (name: string) => {
    prefillEvent({ packageName: name });
    scrollToId("event-enquiry");
  };

  return (
    <section id="small-chops" ref={root} aria-labelledby="chops-title" className="relative bg-cream py-20 md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="chops-title" className="display-lg md:col-span-7">
            Small chops <span className="font-display italic">&amp;</span> desserts
          </h2>
          <p className="max-w-[30rem] text-cocoa md:col-span-5 md:justify-self-end">
            The trays everyone heads for first. Order by the pack for a small gathering, or get a quote for your whole guest list.
          </p>
        </div>

        {/* Plates */}
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 md:mt-20 md:gap-x-10">
          {smallChopsItems.map((item, i) => (
            <li key={item.name} className={`flex flex-col items-center text-center ${i % 2 ? "sm:translate-y-10" : ""}`}>
              <div data-plate className="relative aspect-square w-full max-w-[15rem] rounded-full bg-butter p-[7%] shadow-[0_24px_40px_-22px_rgba(42,22,17,0.45),inset_0_0_0_1px_rgba(180,138,78,0.35)]">
                <div className="relative size-full overflow-hidden rounded-full">
                  {item.image ? (
                    <Photo photo={item.image} sizes="(min-width:640px) 14rem, 45vw" fallbackLabel={item.name} />
                  ) : (
                    <PuffPuffPlate />
                  )}
                </div>
              </div>
              <p className="mt-4 font-display text-[1.25rem]">{item.name}</p>
            </li>
          ))}
        </ul>

        {/* Packages */}
        <div className="mt-24 md:mt-36">
          <h3 className="display-md max-w-[30ch]">Packages for your event</h3>
          <p className="mt-3 max-w-[38rem] text-cocoa">
            For birthdays, weddings, office functions and private celebrations. Tell us your guest count and we&apos;ll put together the right mix.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <article key={p.id} className="relative flex flex-col rounded-[1rem] bg-butter p-6 pt-7">
                <div aria-hidden className="pointer-events-none absolute inset-2 rounded-[0.7rem] border border-gilt/40" />
                <Sprig className="size-4 text-gilt" />
                <h4 className="mt-4 font-display text-[1.45rem] leading-tight">{p.name}</h4>
                <p className="mt-1 text-[0.95rem] text-cocoa-2">{p.forWhom}</p>
                <ul className="mt-5 flex flex-col gap-1.5 border-t border-cocoa/12 pt-4 text-[0.97rem]">
                  {p.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="font-medium">{p.price ? `${formatNaira(p.price)} per pack` : "Priced per guest"}</span>
                  <button type="button" onClick={() => quote(p.name)} className="relative z-10 min-h-11 text-[0.95rem] font-medium link-underline">
                    Get a quote<span className="sr-only"> for {p.name}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <EventEnquiry />
      </div>
    </section>
  );
}

/** Puff-puff has no photo yet, so it's drawn: golden balls dusted with sugar */
function PuffPuffPlate() {
  const balls = [
    [50, 50, 17], [28, 36, 13], [72, 34, 13], [30, 66, 14], [70, 67, 14], [50, 23, 11], [50, 79, 11],
  ];
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" role="img" aria-label="Illustration of puff-puff on a plate">
      <rect width="100" height="100" fill="var(--color-cream-2)" />
      <defs>
        <radialGradient id="pp" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#e8b76a" />
          <stop offset=".55" stopColor="#c98a3d" />
          <stop offset="1" stopColor="#8f5424" />
        </radialGradient>
      </defs>
      {balls.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="url(#pp)" />
      ))}
      {Array.from({ length: 70 }, (_, i) => {
        const a = i * 2.399;
        const d = 6 + ((i * 37) % 34);
        return <circle key={`s${i}`} cx={50 + Math.cos(a) * d} cy={50 + Math.sin(a) * d} r={0.7} fill="#fffaf2" opacity=".85" />;
      })}
    </svg>
  );
}

/** Small chops & event order enquiry → WhatsApp */
function EventEnquiry() {
  const [f, setF] = useState({ packageName: "", quantity: "", eventType: "", date: "", location: "", notes: "", name: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<Record<string, string>>).detail;
      setF((x) => ({ ...x, packageName: p.packageName ?? x.packageName }));
    };
    window.addEventListener("cbs:event", onPrefill);
    return () => window.removeEventListener("cbs:event", onPrefill);
  }, []);

  const set = (k: keyof typeof f, v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!f.packageName) err.packageName = "Choose a package or item.";
    if (!f.quantity.trim()) err.quantity = "Tell us roughly how many guests or packs.";
    if (!f.eventType) err.eventType = "Choose the type of event.";
    if (!f.date) err.date = "Choose your event date.";
    else if (f.date < todayISO()) err.date = "Choose today or a later date.";
    if (!f.location.trim()) err.location = "Tell us where the event is.";
    setErrors(err);
    if (Object.keys(err).length) {
      document.querySelector<HTMLElement>(`#event-enquiry [name="${Object.keys(err)[0]}"]`)?.focus();
      return;
    }
    setReview(true);
  };

  const message = eventMessage(f);
  const options = [...packages.map((p) => p.name), "Small chops for your party", "Dessert table", "Corporate treat boxes", "Cupcakes", "Something else"];
  const uniqueOptions = Array.from(new Set(options));

  return (
    <div id="event-enquiry" className="mt-24 grid gap-10 rounded-[1.5rem] bg-blush p-6 sm:p-8 md:mt-32 md:p-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h3 className="display-md">Ordering for an event?</h3>
        <p className="mt-4 text-cocoa">
          Share the basics and we&apos;ll reply on WhatsApp with availability and pricing for your numbers.
        </p>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
        <Field label="Package or item" error={errors.packageName}>
          {(a) => (
            <select {...a} name="packageName" className="field" value={f.packageName} onChange={(e) => set("packageName", e.target.value)}>
              <option value="">Choose one</option>
              {uniqueOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Guests or packs" error={errors.quantity}>
          {(a) => <input {...a} name="quantity" inputMode="numeric" className="field" placeholder="e.g. 80 guests" value={f.quantity} onChange={(e) => set("quantity", e.target.value)} />}
        </Field>
        <Field label="Type of event" error={errors.eventType}>
          {(a) => (
            <select {...a} name="eventType" className="field" value={f.eventType} onChange={(e) => set("eventType", e.target.value)}>
              <option value="">Choose an event</option>
              {eventTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Event date" error={errors.date}>
          {(a) => <input {...a} name="date" type="date" min={todayISO()} className="field" value={f.date} onChange={(e) => set("date", e.target.value)} />}
        </Field>
        <Field label="Event location" error={errors.location} className="sm:col-span-2" hint="Area and state, e.g. Gbagada, Lagos. Delivery fee is confirmed based on your location.">
          {(a) => <input {...a} name="location" list="delivery-areas" className="field" value={f.location} onChange={(e) => set("location", e.target.value)} />}
        </Field>
        <Field label="Anything else?" optional className="sm:col-span-2">
          {(a) => <textarea {...a} name="notes" rows={3} className="field resize-y" value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Serving time, packaging, dietary needs…" />}
        </Field>
        <Field label="Your name" optional>
          {(a) => <input {...a} name="name" autoComplete="given-name" className="field" value={f.name} onChange={(e) => set("name", e.target.value)} />}
        </Field>
        <div className="flex items-end sm:justify-end">
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Review enquiry
          </button>
        </div>
      </form>

      <Sheet
        open={review}
        onClose={() => setReview(false)}
        title="Your event enquiry"
        description="WhatsApp will open with this message, ready to send."
        footer={
          <div className="flex flex-col gap-2">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
              <WhatsAppIcon /> Send on WhatsApp
            </a>
            <button type="button" className="btn !min-h-10 w-full text-cocoa hover:text-ganache" onClick={() => setReview(false)}>
              Edit details
            </button>
          </div>
        }
      >
        <pre className="whitespace-pre-wrap break-words rounded-[1rem] bg-[#e7f3e1] p-5 font-sans text-[0.95rem] leading-relaxed text-[#1f2b1a]">{message}</pre>
      </Sheet>
    </div>
  );
}
