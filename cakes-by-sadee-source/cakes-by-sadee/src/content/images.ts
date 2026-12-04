/**
 * PHOTO LIBRARY
 * ------------------------------------------------------------------
 * Every photo on the site is referenced from here by key.
 *
 * `kind: "illustrative"` = licensed stock (Unsplash License) used to show the
 *   style of product. It is NOT Cakes by Sadee's own work and must never be
 *   labelled as such. The gallery shows a discreet note for these.
 * `kind: "portfolio"` = a real Cakes by Sadee photo. Add these as you get
 *   them: drop the file in /public/images/portfolio/ and set
 *   src: "/images/portfolio/your-file.jpg".
 *
 * To replace a stock photo with your own, change `src`, `alt`, `kind`
 * (to "portfolio") and remove the credit fields.
 */

export type PhotoKind = "illustrative" | "portfolio";

export type Photo = {
  src: string;
  alt: string;
  kind: PhotoKind;
  /** Photographer credit for licensed stock */
  credit?: string;
  creditUrl?: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  chocolateGoldMousse: {
    src: unsplash("photo-1518091128136-3b02100d789a"),
    alt: "Dark chocolate mousse cake finished with golden hazelnuts",
    kind: "illustrative",
    credit: "Jordane Mathieu",
    creditUrl: "https://unsplash.com/photos/chocolate-cake-9trWI5ULtJQ",
  },
  strawberryCelebration: {
    src: unsplash("photo-1737189409843-c86c2d4770fd"),
    alt: "White celebration cake topped with fresh strawberries",
    kind: "illustrative",
    credit: "Alexander Dimitrov",
    creditUrl: "https://unsplash.com/photos/a-white-cake-with-strawberries-on-top-of-it-bY53dDE85U8",
  },
  buttercreamBirthday: {
    src: unsplash("photo-1555689501-ca921e629309"),
    alt: "Buttercream birthday cake",
    kind: "illustrative",
    credit: "Ivan Bogdanov",
    creditUrl: "https://unsplash.com/photos/00XM15pL_ww",
  },
  cakeAndCupcakes: {
    src: unsplash("photo-1562777717-dc6984f65a63"),
    alt: "Birthday cake surrounded by five matching cupcakes",
    kind: "illustrative",
    credit: "Deva Williamson",
    creditUrl: "https://unsplash.com/photos/five-cupcakes-beside-cake-pZZJwwNPy2k",
  },
  oreoCaramelCake: {
    src: unsplash("photo-1564645218026-797631447574"),
    alt: "Cookies-and-caramel layer cake in a patisserie display",
    kind: "illustrative",
    credit: "Nienke Broeksema",
    creditUrl: "https://unsplash.com/photos/chocolate-cake-I8LDxXtsg34",
  },
  candyChocolateCake: {
    src: unsplash("photo-1711995557021-9b436a33fdc8"),
    alt: "Chocolate cake decorated with sweets and candies",
    kind: "illustrative",
    credit: "kub liz",
    creditUrl: "https://unsplash.com/photos/a-chocolate-cake-decorated-with-candy-and-candies-1jhkaXSIgrk",
  },
  chocolateFrosting: {
    src: unsplash("flagged/photo-1557234985-425e10c9d7f1"),
    alt: "Close-up of rich chocolate frosting",
    kind: "illustrative",
    credit: "Irene Kredenets",
    creditUrl: "https://unsplash.com/photos/a-close-up-of-a-chocolate-frosted-cake-ZToCBpyv3aA",
  },
  weddingThreeTier: {
    src: unsplash("photo-1646424810738-c0560ba9fd6c"),
    alt: "Three-tier white wedding cake on a reception table",
    kind: "illustrative",
    credit: "Stephen Wheeler",
    creditUrl: "https://unsplash.com/photos/a-three-tiered-cake-sitting-on-top-of-a-table-Xnh0dPwB4a0",
  },
  weddingGrand: {
    src: unsplash("photo-1638871894014-047605c91c16"),
    alt: "Elegant three-tier wedding cake at a celebration",
    kind: "illustrative",
    credit: "Atikah Akhtar",
    creditUrl: "https://unsplash.com/photos/a-three-tiered-cake-sitting-on-top-of-a-table-l9rJ_dCdDbc",
  },
  weddingWhiteIcing: {
    src: unsplash("photo-1564986021890-6f721f19c210"),
    alt: "White iced wedding cake decorated with flowers",
    kind: "illustrative",
    credit: "Julian Hochgesang",
    creditUrl: "https://unsplash.com/photos/white-icing-covered-cake-1avvCZEcSsI",
  },
  weddingFloral: {
    src: unsplash("photo-1519654793190-2e8a4806f1f2"),
    alt: "Three-layer cake with fresh flower accents",
    kind: "illustrative",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/3-layer-cake-with-flowers-accent-22JxStzTxwo",
  },
  bowCake: {
    src: unsplash("photo-1657206117436-2e8558d0ee02"),
    alt: "Tiered cake finished with a satin bow",
    kind: "illustrative",
    credit: "Aaron James",
    creditUrl: "https://unsplash.com/photos/a-cake-with-a-bow-pGe7iTo_AZA",
  },
  cupcakeTable: {
    src: unsplash("photo-1623246123320-0d6636755796"),
    alt: "A table of frosted cupcakes",
    kind: "illustrative",
    credit: "Lore Schodts",
    creditUrl: "https://unsplash.com/photos/a-table-topped-with-cupcakes-covered-in-frosting-FIxdY7jOBus",
  },
  redVelvetCupcakes: {
    src: unsplash("photo-1543287920-26349b5b1376"),
    alt: "Red velvet cupcakes with cream cheese frosting",
    kind: "illustrative",
    credit: "Heather Mount",
    creditUrl: "https://unsplash.com/photos/bake-cupcakes-kg60vwnXHro",
  },
  cookiesCreamCupcakes: {
    src: unsplash("photo-1612203985729-70726954388c"),
    alt: "Cookies and cream cupcakes",
    kind: "illustrative",
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/photos/white-and-brown-cupcakes-on-white-table-gKrxflp1wv0",
  },
  doughnuts: {
    src: unsplash("photo-1676818248355-5714af2e2979"),
    alt: "Glazed doughnuts with pink sprinkles, photographed in Port Harcourt",
    kind: "illustrative",
    credit: "Jeremiah Julius",
    creditUrl: "https://unsplash.com/photos/a-table-topped-with-donuts-and-pink-sprinkles-u2yszKYanUI",
  },
  chocolateParfait: {
    src: unsplash("photo-1514849302-984523450cf4"),
    alt: "Layered chocolate dessert in a glass",
    kind: "illustrative",
    credit: "Flavio Shibata",
    creditUrl: "https://unsplash.com/photos/chocolate-parfait-on-saucer-z_eoi3ppf5U",
  },
  dessertGlasses: {
    src: unsplash("photo-1719077518138-8c4c4e99870a"),
    alt: "Layered fruit desserts served in glasses",
    kind: "illustrative",
    credit: "Olga Petnyunene",
    creditUrl: "https://unsplash.com/photos/a-couple-of-glasses-filled-with-food-on-top-of-a-table-ab6JSkR6dZA",
  },
  samosas: {
    src: unsplash("photo-1747008624832-e068ee496908"),
    alt: "Crisp golden samosas served with dipping sauce",
    kind: "illustrative",
    credit: "Iqbal Pohan",
    creditUrl: "https://unsplash.com/photos/crispy-samosas-are-artfully-displayed-with-sauce-S6Jjml1YdB8",
  },
  springRolls: {
    src: unsplash("photo-1623253083987-26681ce4a992"),
    alt: "Fried spring rolls with sauce",
    kind: "illustrative",
    credit: "Keji Gao",
    creditUrl: "https://unsplash.com/photos/spring-rolls-and-sauce-are-ready-to-eat-MuZqJdRJpAU",
  },
  pastryRolls: {
    src: unsplash("photo-1623512054863-cfcbf3e45e10"),
    alt: "Freshly baked golden pastry rolls",
    kind: "illustrative",
    credit: "Nikolay Smeh",
    creditUrl: "https://unsplash.com/photos/E75Z3ZErty8",
  },
  pastryBoxes: {
    src: unsplash("photo-1672826979217-7156a305acf5"),
    alt: "Boxed pastries and sandwiches set out for an office event",
    kind: "illustrative",
    credit: "Thriday",
    creditUrl: "https://unsplash.com/photos/a-table-topped-with-boxes-of-sandwiches-and-pastries-3fsfLwMEBg0",
  },
  eventBuffet: {
    src: unsplash("photo-1742436448781-fe5eb077abd4"),
    alt: "Buffet station set up for a catered event",
    kind: "illustrative",
    credit: "Ezebunwo Omachi",
    creditUrl: "https://unsplash.com/photos/buffet-station-set-up-for-a-catered-event-rQfb-XtsLhc",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
