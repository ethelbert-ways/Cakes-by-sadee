"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { deliveryFeeMessage, deliveryZones } from "@/content/ordering";
import { formatNaira, orderMessage, whatsappUrl } from "@/lib/whatsapp";
import { scrollToId } from "@/lib/scroll";
import { useOrder } from "./OrderProvider";
import Sheet from "../ui/Sheet";
import { Choices, Field, Stepper, todayISO } from "../ui/Form";
import { WhatsAppIcon } from "../ui/Icons";

/**
 * The order basket: items → collection details → summary → WhatsApp.
 * The site never confirms an order itself; it prepares the message and the
 * customer sends it.
 */
export default function OrderBasket() {
  const { basketOpen } = useOrder();
  // Mounting the panel only while open resets its step each time
  return basketOpen ? <BasketPanel /> : null;
}

function BasketPanel() {
  const o = useOrder();
  const { items, details, closeBasket } = o;
  const [step, setStep] = useState<"edit" | "review" | "sent">("edit");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const message = useMemo(
    () =>
      orderMessage(items, {
        date: details.date,
        method: details.method,
        branch: details.branch,
        area: details.area,
        name: details.name,
        notes: details.notes,
      }),
    [items, details],
  );

  const total = items.every((i) => typeof i.unitPrice === "number")
    ? items.reduce((n, i) => n + (i.unitPrice ?? 0) * i.quantity, 0)
    : null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!details.date) e.date = "Choose the date you need your order.";
    else if (details.date < todayISO()) e.date = "Choose today or a later date.";
    if (details.method === "delivery" && !details.area?.trim()) e.area = "Tell us the area to deliver to.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const browse = () => {
    closeBasket();
    requestAnimationFrame(() => scrollToId("collection"));
  };

  const empty = items.length === 0;

  const footer = empty ? (
    <button type="button" className="btn btn-primary w-full" onClick={browse}>
      Browse the collection
    </button>
  ) : step === "edit" ? (
    <div className="flex flex-col gap-2">
      {total !== null && total > 0 && (
        <div className="flex items-baseline justify-between pb-1">
          <span className="text-cocoa">Listed total</span>
          <span className="font-display text-[1.35rem]">{formatNaira(total)}</span>
        </div>
      )}
      <button type="button" className="btn btn-primary w-full" onClick={() => validate() && setStep("review")}>
        Review order
      </button>
    </div>
  ) : step === "review" ? (
    <div className="flex flex-col gap-2">
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
        onClick={() => setStep("sent")}
      >
        <WhatsAppIcon /> Send order on WhatsApp
      </a>
      <button type="button" className="btn !min-h-10 w-full text-cocoa hover:text-ganache" onClick={() => setStep("edit")}>
        Edit order
      </button>
    </div>
  ) : (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        className="btn btn-primary w-full"
        onClick={() => {
          o.clear();
          closeBasket();
        }}
      >
        Done, clear my order
      </button>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn !min-h-10 w-full text-cocoa hover:text-ganache">
        WhatsApp didn&apos;t open? Try again
      </a>
    </div>
  );

  return (
    <Sheet
      open
      onClose={closeBasket}
      title={step === "review" ? "Check your order" : step === "sent" ? "Order sent to WhatsApp" : "Your order"}
      description={
        empty
          ? undefined
          : step === "review"
            ? "This is the message WhatsApp will open with. Send it, and we'll reply to confirm."
            : step === "sent"
              ? "Once you press send in WhatsApp, we'll reply to confirm availability, the final price and delivery or pickup."
              : `${o.count} item${o.count === 1 ? "" : "s"}`
      }
      footer={footer}
    >
      {empty ? (
        <div className="py-10 text-center">
          <p className="font-display text-[1.5rem]">Nothing here yet</p>
          <p className="mx-auto mt-2 max-w-[22rem] text-cocoa">
            Choose a cake or treat from the collection and it will appear here, ready to send on WhatsApp.
          </p>
        </div>
      ) : step === "edit" ? (
        <div className="flex flex-col gap-8">
          <ul className="flex flex-col divide-y divide-cocoa/12">
            {items.map((i) => (
              <li key={i.key} className="flex flex-col gap-3 py-4 first:pt-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-[1.2rem] leading-tight">{i.name}</p>
                    <p className="mt-1 text-[0.95rem] text-cocoa">
                      {[i.option, i.flavour, i.occasion].filter(Boolean).join(", ")}
                    </p>
                    {i.message && <p className="mt-1 text-[0.95rem] italic text-cocoa">&ldquo;{i.message}&rdquo;</p>}
                  </div>
                  <span className="shrink-0 text-[0.95rem] font-medium">
                    {i.unitPrice ? formatNaira(i.unitPrice * i.quantity) : "Request price"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <Stepper value={i.quantity} onChange={(n) => o.setQty(i.key, n)} label={`Quantity of ${i.name}`} />
                  <button
                    type="button"
                    onClick={() => o.removeItem(i.key)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.92rem] text-cocoa hover:bg-cream-2 hover:text-rose"
                  >
                    <Trash2 className="size-4" aria-hidden /> Remove<span className="sr-only"> {i.name}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-6 rounded-[1rem] bg-cream-2/70 p-5">
            <h3 className="font-display text-[1.3rem]">When and where</h3>
            <Field label="Date needed" error={errors.date}>
              {(a) => (
                <input
                  {...a}
                  type="date"
                  className="field"
                  min={todayISO()}
                  value={details.date ?? ""}
                  onChange={(e) => o.setDetails({ date: e.target.value })}
                />
              )}
            </Field>
            <Choices
              legend="Pickup or delivery"
              name="basket-method"
              options={["pickup", "delivery"] as const}
              value={details.method}
              onChange={(v) => o.setDetails({ method: v })}
              render={(v) => (v === "pickup" ? "I'll pick up" : "Deliver to me")}
            />
            <Choices
              legend={details.method === "pickup" ? "Pickup branch" : "Nearest branch"}
              name="basket-branch"
              options={["Lagos", "Ogun"] as const}
              value={details.branch}
              onChange={(v) => o.setDetails({ branch: v })}
              render={(v) => (v === "Lagos" ? "Surulere, Lagos" : "Ogun State")}
            />
            {details.method === "delivery" && (
              <Field label="Delivery area" error={errors.area} hint={deliveryFeeMessage}>
                {(a) => (
                  <input
                    {...a}
                    className="field"
                    list="delivery-areas"
                    autoComplete="address-level2"
                    placeholder="e.g. Yaba, Lagos"
                    value={details.area ?? ""}
                    onChange={(e) => o.setDetails({ area: e.target.value })}
                  />
                )}
              </Field>
            )}
            <Field label="Your name" optional>
              {(a) => (
                <input {...a} className="field" autoComplete="given-name" value={details.name ?? ""} onChange={(e) => o.setDetails({ name: e.target.value })} />
              )}
            </Field>
            <Field label="Anything else we should know?" optional>
              {(a) => (
                <textarea
                  {...a}
                  rows={3}
                  className="field resize-y"
                  value={details.notes ?? ""}
                  onChange={(e) => o.setDetails({ notes: e.target.value })}
                  placeholder="Colours, delivery time, allergies…"
                />
              )}
            </Field>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <pre className="whitespace-pre-wrap break-words rounded-[1rem] bg-[#e7f3e1] p-5 font-sans text-[0.95rem] leading-relaxed text-[#1f2b1a]">
            {message}
          </pre>
          <p className="text-[0.95rem] text-cocoa">
            Prices, availability and delivery fees are confirmed by the bakery on WhatsApp before your order is accepted.
          </p>
        </div>
      )}
    </Sheet>
  );
}

/** <datalist> of known areas, used as suggestions only (not a coverage claim) */
export function DeliveryAreaList() {
  return (
    <datalist id="delivery-areas">
      {deliveryZones.map((z) => (
        <option key={`${z.region}-${z.area}`} value={`${z.area}, ${z.region}`} />
      ))}
    </datalist>
  );
}
