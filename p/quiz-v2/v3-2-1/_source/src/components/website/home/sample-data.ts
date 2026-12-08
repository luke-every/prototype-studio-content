// TODO(lift): sample data — replace with the homepage facts from the CMS
// The percentages; the words under them are in the copy file.
export const FACTS: string[] = ["82%", "73%", "62%", "80%"];

// TODO(lift): sample data — replace with the homepage steps from the CMS (the steps now live in the copy file)

export type HomeMeal = {
  name: string;
  price: string;
  was: string;
  tags: string[];
  /** The numbers; the words under them are in the copy file */
  macros: string[];
  image: string;
};

// TODO(lift): sample data — replace with the featured meals from Storyblok / Shopify
export const HOME_MEALS: HomeMeal[] = [
  {
    name: "Brilliant Bolognese",
    price: "€7.19",
    was: "€8.99",
    tags: ["HIGH PROTEIN", "GUT-FRIENDLY"],
    macros: ["20g", "519", "5 min"],
    image: "img/hp-meal1.jpg",
  },
  {
    name: "Tikka Masala",
    price: "€7.99",
    was: "€9.49",
    tags: ["HIGH PROTEIN", "HIGH FIBRE"],
    macros: ["19g", "486", "5 min"],
    image: "img/hp-meal2.jpg",
  },
];

// TODO(lift): sample data — the "how it works" section's green has no design token
export const HOW_IT_WORKS_COLOR = "#DCDFB9";
