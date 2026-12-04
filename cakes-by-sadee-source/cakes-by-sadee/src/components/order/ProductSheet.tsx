"use client";

import { useState } from "react";
import { flavourSets, productById, type Product } from "@/content/products";
import { occasions } from "@/content/ordering";
import { formatNaira, messages, whatsappUrl } from "@/lib/whatsapp";
import { useOrder } from "./OrderProvider";
import Sheet from "../ui/Sheet";
import Photo from "../ui/Photo";
import { Choices, Field, Stepper } from "../ui/Form";
import { WhatsAppIcon } from "../ui/Icons";

/** Options sheet for a single product: size/pack, flavour, quantity, message */
export default function ProductSheet() {
  const { productId } = useOrder();
  const product = productId ? productById(productId) : undefined;
  // `key` gives every product a fresh set of choices
  return product ? <ProductPanel key={product.id} product={product} /> : null;
}

function ProductPanel({ product }: { product: Product }) {
  const { closeProduct, addItem, openBasket } = useOrder();

  const [option, setOption] = useState<string | null>(product.options?.length === 1 ? product.options[0].label : null);
  const [flavour, setFlavour] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [occasion, setOccasion] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isCake = ["celebration", "wedding", "custom"].includes(product.category);
  const flavours = product.flavours ? flavourSets[product.flavours] : null;
  const chosen = product.options?.find((o) => o.label === option);
  const price = chosen?.price ?? (product.options ? null : product.price ?? null);

  const add = () => {
    const e: Record<string, string> = {};
    if (product.options?.length && !option) e.option = `Choose a ${product.optionLabel?.toLowerCase() ?? "option"}.`;
    if (flavours && !flavour) e.flavour = "Choose a flavour.";
    setErrors(e);
    if (Object.keys(e).length) return;
    addItem({
      productId: product.id,
      name: product.name,
      option,
      optionLabel: product.optionLabel ?? null,
      flavour,
      quantity: qty,
      occasion: occasion || null,
      message: note.trim() || null,
      unitPrice: price,
    });
    openBasket();
  };

  return (
    <Sheet
      open
      onClose={closeProduct}
      title={product.name}
      description={product.description}
      footer={
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-cocoa">{chosen ? chosen.label : "Price"}</span>
            <span className="font-display text-[1.35rem]">
              {price ? formatNaira(price * qty) : "Request price"}
            </span>
          </div>
          <button type="button" className="btn btn-primary w-full" onClick={add}>
            Add to order
          </button>
          <a
            href={whatsappUrl(messages.product(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn !min-h-10 w-full text-[0.95rem] text-cocoa hover:text-ganache"
          >
            <WhatsAppIcon className="size-4" /> Ask a question about this first
          </a>
        </div>
      }
    >
      <div className="flex flex-col gap-7">
        {product.image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.9rem]">
            <Photo photo={product.image} sizes="(min-width:768px) 30rem, 92vw" fallbackLabel={product.name} />
          </div>
        )}

        {product.options && product.options.length > 0 && (
          <Choices
            legend={product.optionLabel ?? "Options"}
            name="product-option"
            options={product.options.map((o) => o.label)}
            value={option}
            onChange={(v) => {
              setOption(v);
              setErrors((x) => ({ ...x, option: "" }));
            }}
            error={errors.option || undefined}
          />
        )}

        {flavours && (
          <Choices
            legend="Flavour"
            name="product-flavour"
            options={flavours}
            value={flavour}
            onChange={(v) => {
              setFlavour(v);
              setErrors((x) => ({ ...x, flavour: "" }));
            }}
            error={errors.flavour || undefined}
            hint="We'll confirm the flavour is available when you send your order."
          />
        )}

        <div>
          <p className="mb-2 text-[0.95rem] font-medium">Quantity</p>
          <Stepper value={qty} onChange={setQty} label="Quantity" />
        </div>

        {isCake && (
          <>
            <Field label="Occasion" optional>
              {(a) => (
                <select {...a} className="field" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  <option value="">Choose an occasion</option>
                  {occasions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Message on the cake" optional hint="Up to 40 characters, e.g. Happy 30th, Tolu!">
              {(a) => (
                <input
                  {...a}
                  className="field"
                  value={note}
                  maxLength={40}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Happy birthday…"
                />
              )}
            </Field>
          </>
        )}
      </div>
    </Sheet>
  );
}
