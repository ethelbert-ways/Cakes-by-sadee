"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { budgetRanges, builderFlavours, builderSizes, deliveryFeeMessage, studioEventTypes, studioStyles } from "@/content/ordering";
import { customCakeMessage, whatsappUrl } from "@/lib/whatsapp";
import Sheet from "../ui/Sheet";
import { Choices, Field, todayISO } from "../ui/Form";
import { WhatsAppIcon } from "../ui/Icons";

type Form = {
  eventType: string;
  style: string;
  size: string;
  tiers: string;
  flavour: string;
  date: string;
  budget: string;
  method: "pickup" | "delivery";
  branch: "Lagos" | "Ogun";
  area: string;
  name: string;
  details: string;
};

const blank: Form = {
  eventType: "",
  style: "",
  size: "Not sure yet",
  tiers: "Not sure yet",
  flavour: "Not sure yet",
  date: "",
  budget: "",
  method: "pickup",
  branch: "Lagos",
  area: "",
  name: "",
  details: "",
};

const DRAFT_KEY = "cbs-studio-draft-v1";

/**
 * Custom cake studio. The inspiration picture is previewed on this device
 * only — a static site can't send files — so the summary tells the customer
 * to attach it in WhatsApp.
 */
export default function CustomStudio() {
  const [form, setForm] = useState<Form>(blank);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [image, setImage] = useState<{ url: string; name: string } | null>(null);
  const [review, setReview] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const loaded = useRef(false);

  // Restore an unfinished draft (text fields only)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      // Restoring a saved draft from storage on mount is an external sync
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setForm((f) => ({ ...f, ...JSON.parse(raw) }));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  // Prefill from "Design yours" buttons in the collection
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<Record<string, string>>).detail;
      setForm((f) => ({
        ...f,
        eventType: p.eventType || f.eventType,
        details: f.details || (p.design ? `I'd like something like your ${p.design.toLowerCase()}.` : ""),
      }));
    };
    window.addEventListener("cbs:studio", onPrefill);
    return () => window.removeEventListener("cbs:studio", onPrefill);
  }, []);

  useEffect(() => () => {
    if (image) URL.revokeObjectURL(image.url);
  }, [image]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!form.eventType) err.eventType = "Choose the type of event.";
    if (!form.style) err.style = "Choose a design style.";
    if (!form.date) err.date = "Choose your event date.";
    else if (form.date < todayISO()) err.date = "Choose today or a later date.";
    if (!form.budget) err.budget = "Choose a budget range so we can suggest the right design.";
    if (form.method === "delivery" && !form.area.trim()) err.area = "Tell us the delivery area.";
    setErrors(err);
    const firstBad = Object.keys(err)[0];
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"] input, [data-field="${firstBad}"] select, [data-field="${firstBad}"] textarea`)?.focus();
      return;
    }
    setReview(true);
  };

  const styleName = studioStyles.find((s) => s.id === form.style)?.name ?? "";
  const message = customCakeMessage({ ...form, style: styleName, hasImage: !!image || form.style === "other" });

  return (
    <section id="custom-studio" aria-labelledby="studio-title" className="on-dark grain beads relative bg-ganache py-20 text-on-dark [--bead:var(--color-ganache)] md:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id="studio-title" className="display-lg">
              Design a cake that&apos;s only yours
            </h2>
            <p className="lede mt-6 max-w-[30rem] text-on-dark-muted">
              Tell us about the occasion and the look you have in mind. We&apos;ll reply on WhatsApp with ideas, what&apos;s possible and a price.
            </p>
            <ol className="mt-10 flex flex-col gap-6 border-t border-on-dark/15 pt-8">
              {[
                ["Describe it here", "Event, style, size, flavour and budget. It takes about two minutes."],
                ["Send it on WhatsApp", "Your answers are typed out for you. Attach your inspiration picture in the chat."],
                ["We reply with a quote", "We confirm the design, the price and whether your date is available."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                  <span className="font-display text-[1.5rem] italic leading-none text-gilt-2">{i + 1}</span>
                  <div>
                    <p className="font-medium text-on-dark">{t}</p>
                    <p className="mt-1 text-[0.97rem] text-on-dark-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-8 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div data-field="eventType">
              <Field label="What's the occasion?" dark error={errors.eventType}>
                {(a) => (
                  <select {...a} className="field field-dark" value={form.eventType} onChange={(e) => set("eventType", e.target.value)}>
                    <option value="">Choose an event</option>
                    {studioEventTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                )}
              </Field>
            </div>
            <div data-field="date">
              <Field label="Event date" dark error={errors.date}>
                {(a) => <input {...a} type="date" min={todayISO()} className="field field-dark [color-scheme:dark]" value={form.date} onChange={(e) => set("date", e.target.value)} />}
              </Field>
            </div>
          </div>

          <fieldset data-field="style">
            <legend className="mb-3 text-[0.95rem] font-medium">Design style</legend>
            <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {studioStyles.map((s) => (
                <label
                  key={s.id}
                  className="cursor-pointer rounded-[0.9rem] border border-on-dark/20 p-4 transition hover:border-on-dark/50 has-[input:checked]:border-gilt-2 has-[input:checked]:bg-on-dark/[0.07] has-[input:focus-visible]:outline has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-gilt-2"
                >
                  <input type="radio" name="studio-style" value={s.id} checked={form.style === s.id} onChange={() => set("style", s.id)} className="sr-only" />
                  <span className="block font-display text-[1.15rem]">{s.name}</span>
                  <span className="mt-0.5 block text-[0.9rem] text-on-dark-muted">{s.note}</span>
                </label>
              ))}
            </div>
            {errors.style && (
              <p role="alert" className="mt-2 text-sm font-medium text-[#f0b2a9]">
                {errors.style}
              </p>
            )}
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-3">
            <Field label="Size" dark>
              {(a) => (
                <select {...a} className="field field-dark" value={form.size} onChange={(e) => set("size", e.target.value)}>
                  <option>Not sure yet</option>
                  {builderSizes.map((s) => (
                    <option key={s}>{s}-inch</option>
                  ))}
                  <option>Bigger than 12-inch</option>
                </select>
              )}
            </Field>
            <Field label="Tiers" dark>
              {(a) => (
                <select {...a} className="field field-dark" value={form.tiers} onChange={(e) => set("tiers", e.target.value)}>
                  <option>Not sure yet</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4 or more</option>
                </select>
              )}
            </Field>
            <Field label="Flavour" dark>
              {(a) => (
                <select {...a} className="field field-dark" value={form.flavour} onChange={(e) => set("flavour", e.target.value)}>
                  <option>Not sure yet</option>
                  {builderFlavours.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              )}
            </Field>
          </div>

          <div data-field="budget">
            <Choices dark legend="Budget" name="studio-budget" options={budgetRanges} value={form.budget} onChange={(v) => set("budget", v)} error={errors.budget} />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Choices
              dark
              legend="Pickup or delivery"
              name="studio-method"
              options={["pickup", "delivery"] as const}
              value={form.method}
              onChange={(v) => set("method", v)}
              render={(v) => (v === "pickup" ? "Pickup" : "Delivery")}
            />
            <Choices
              dark
              legend="Branch"
              name="studio-branch"
              options={["Lagos", "Ogun"] as const}
              value={form.branch}
              onChange={(v) => set("branch", v)}
              render={(v) => (v === "Lagos" ? "Surulere, Lagos" : "Ogun State")}
            />
          </div>
          {form.method === "delivery" && (
            <div data-field="area">
              <Field label="Delivery area" dark error={errors.area} hint={deliveryFeeMessage}>
                {(a) => (
                  <input {...a} list="delivery-areas" className="field field-dark" placeholder="e.g. Lekki, Lagos" value={form.area} onChange={(e) => set("area", e.target.value)} />
                )}
              </Field>
            </div>
          )}

          <Field label="Describe your cake" dark optional hint="Colours, theme, names or numbers on the cake, anything we should avoid.">
            {(a) => (
              <textarea {...a} rows={4} className="field field-dark resize-y" value={form.details} onChange={(e) => set("details", e.target.value)} />
            )}
          </Field>

          {/* Inspiration picture: local preview only */}
          <div>
            <p className="mb-1.5 text-[0.95rem] font-medium">
              Inspiration picture <span className="font-normal text-on-dark-muted">(optional)</span>
            </p>
            {image ? (
              <div className="flex items-center gap-4 rounded-[0.9rem] border border-on-dark/20 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                <img src={image.url} alt="Your inspiration picture" className="size-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.95rem]">{image.name}</p>
                  <p className="text-sm text-on-dark-muted">Attach this picture in WhatsApp after sending your message.</p>
                </div>
                <button type="button" onClick={() => setImage(null)} className="grid size-11 place-items-center rounded-full hover:bg-on-dark/10" aria-label="Remove picture">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer items-center gap-4 rounded-[0.9rem] border border-dashed border-on-dark/30 p-4 transition hover:border-on-dark/60 has-[input:focus-visible]:outline has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-gilt-2">
                <ImagePlus className="size-6 shrink-0 text-gilt-2" aria-hidden />
                <span className="text-[0.97rem]">
                  Choose a picture from your phone
                  <span className="block text-sm text-on-dark-muted">It stays on your device. You&apos;ll attach it in the WhatsApp chat.</span>
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setImage({ url: URL.createObjectURL(f), name: f.name });
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>

          <Field label="Your name" dark optional>
            {(a) => <input {...a} className="field field-dark" autoComplete="given-name" value={form.name} onChange={(e) => set("name", e.target.value)} />}
          </Field>

          <div className="flex flex-col gap-3 border-t border-on-dark/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[24rem] text-[0.95rem] text-on-dark-muted">
              Sending this isn&apos;t a confirmed order. We reply with a quote first.
            </p>
            <button type="submit" className="btn btn-light">
              Review my enquiry
            </button>
          </div>
        </form>
      </div>

      <Sheet
        open={review}
        onClose={() => setReview(false)}
        title="Your custom cake enquiry"
        description="WhatsApp will open with this message. Press send, then attach your picture."
        footer={
          <div className="flex flex-col gap-2">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
              <WhatsAppIcon /> Send enquiry on WhatsApp
            </a>
            <button type="button" className="btn !min-h-10 w-full text-cocoa hover:text-ganache" onClick={() => setReview(false)}>
              Edit details
            </button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          {(image || form.style === "other") && (
            <div className="flex items-start gap-3 rounded-[0.9rem] border border-gilt/50 bg-butter p-4">
              <ImagePlus className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
              <p className="text-[0.95rem]">
                <strong className="font-semibold">Remember your picture.</strong> After you send the message, tap the attachment icon in WhatsApp and add your inspiration picture{image ? ` (${image.name})` : ""}.
              </p>
            </div>
          )}
          <pre className="whitespace-pre-wrap break-words rounded-[1rem] bg-[#e7f3e1] p-5 font-sans text-[0.95rem] leading-relaxed text-[#1f2b1a]">{message}</pre>
        </div>
      </Sheet>
    </section>
  );
}
