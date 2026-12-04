"use client";

import { reviews } from "@/content/gallery-and-reviews";
import { igHandleUrl, site } from "@/content/site";
import ScrollReveal from "../reactbits/ScrollReveal";
import Photo from "../ui/Photo";
import { InstagramIcon, Sprig } from "../ui/Icons";

/** Reviews: shows genuine reviews from the config; otherwise points to Instagram. */
export function Reviews() {
  if (reviews.length === 0) {
    return (
      <section aria-labelledby="reviews-title" className="bg-blush py-16 md:py-24">
        <div className="mx-auto flex max-w-[90rem] flex-col items-start gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 id="reviews-title" className="display-md max-w-[22ch]">
              See real cakes and real reactions on Instagram
            </h2>
            <p className="mt-3 max-w-[34rem] text-cocoa">
              Our customers&apos; celebrations, fresh from the kitchen, at both our pages.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[site.instagram.handle, "@cbs_ogun"].map((h) => (
              <a key={h} href={igHandleUrl(h)} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-ganache">
                <InstagramIcon className="size-[1.1rem]" /> {h}
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="reviews-title" className="bg-blush py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <h2 id="reviews-title" className="display-lg">
          Kind words
        </h2>
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {reviews.map((r, i) => (
            <li key={i} className="w-[85%] shrink-0 snap-start md:w-auto">
              <figure className="flex h-full flex-col rounded-[1.2rem] bg-butter p-7">
                <Sprig className="size-4 text-gilt" />
                <blockquote className="mt-4 font-display text-[1.35rem] leading-snug">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto pt-6 text-[0.95rem] text-cocoa">
                  <span className="font-medium text-ganache">{r.name}</span>
                  {r.occasion && <span>, {r.occasion}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-cream py-20 md:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <h2 id="about-title" className="mb-8 text-[1rem] font-medium text-cocoa-2">
            About Cakes by Sadee
          </h2>
          <ScrollReveal
            baseOpacity={0.14}
            enableBlur={false}
            baseRotation={0}
            containerClassName="max-w-[44rem]"
            textClassName="display-md !text-[clamp(1.9rem,3.6vw,3.25rem)] !leading-[1.12]"
          >
            We bake for birthdays, weddings and every celebration in between, from our kitchen in Surulere, Lagos, and our branch in Ogun State.
          </ScrollReveal>
          <div className="mt-10 grid max-w-[46rem] gap-6 text-cocoa sm:grid-cols-2">
            <p>
              Celebration and wedding cakes, custom designs, desserts and small chops: everything a party needs from one kitchen, planned with you on WhatsApp.
            </p>
            <p>
              Every order is made for its date. Message us with what you have in mind and we&apos;ll tell you what&apos;s possible, what it costs and when it can be ready.
            </p>
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex min-h-11 items-center gap-2 font-medium link-underline">
            <InstagramIcon className="size-5" /> Follow {site.instagram.handle}
          </a>
        </div>
        <div className="relative hidden lg:col-span-4 lg:block">
          <div className="arch relative h-full min-h-[30rem]">
            <Photo photo="cakeAndCupcakes" sizes="30vw" fallbackLabel="Cake and cupcakes" />
          </div>
        </div>
      </div>
    </section>
  );
}
