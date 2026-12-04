"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Remote photos from Unsplash (imgix) accept width/quality parameters, so we
 * ask their CDN for the exact size each <Image> needs. Local files in
 * /public are served as they are, so keep those reasonably sized.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com")) {
    const sep = src.includes("?") ? "&" : "?";
    return `${src}${sep}auto=format&fit=crop&w=${width}&q=${quality ?? 72}`;
  }
  return src;
}
