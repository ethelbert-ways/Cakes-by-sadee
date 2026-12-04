"use client";

import Image from "next/image";
import { useState } from "react";
import { photos, type PhotoKey } from "@/content/images";

type Props = {
  photo: PhotoKey;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** Text shown in the styled fallback if the image can't load */
  fallbackLabel?: string;
};

/**
 * A photo that fills its (positioned) parent. If the image fails to load —
 * slow network, blocked host — it falls back to a quiet, on-brand panel
 * instead of a broken image icon.
 */
export default function Photo({
  photo,
  sizes,
  className = "",
  imgClassName = "",
  preload = false,
  fallbackLabel,
}: Props) {
  const p = photos[photo];
  const [failed, setFailed] = useState(false);

  return (
    <div className={`absolute inset-0 overflow-hidden bg-cream-2 ${className}`}>
      {failed ? (
        <div
          role="img"
          aria-label={p.alt}
          className="absolute inset-0 flex items-end bg-[radial-gradient(120%_80%_at_30%_10%,var(--color-blush)_0%,var(--color-cream-2)_55%,var(--color-blush-2)_100%)] p-5"
        >
          {fallbackLabel !== "" && (
            <span className="font-display text-lg italic text-cocoa/80">{fallbackLabel ?? p.alt}</span>
          )}
        </div>
      ) : (
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          className={`object-cover ${imgClassName}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
