import type { BundleMeal, BundleReview, BundleVariant } from "@/variants/variant-3/components/website/bundle-v3/types";
import { mealDetailsFromProduct } from "@/lib/bundle-meal-details";
import type { Products } from "@/lib/storyblok-products";
import type { ExpertReview } from "@/variants/variant-3/components/website/homepage/GlobalReviewsCarousel";
import { COPY } from "@/lib/copy";

// TODO(lift): sample data — copied from the Figma LP frame (8YuV1x4IlYbPcgK0H4nMG5, node 5039:98390); replace with the CMS page
const IMG = "/img/lp";

export const LP_GREEN = "#D0E9C0";
export const LP_NEWSLETTER_GREEN = "#D7EBC2";
export const LP_RATING = { label: COPY.variant3.hero.reviews_label, average: 4.5 };

export const HERO = {
  image: COPY.variant3.images.hero.image,
  // The Figma frame was captured mid-typewriter, which is where the "/" in front of the 23 comes from
  headlineLine1: "The Protein Bundle with",
  headlineTagline: COPY.variant3.hero.headline_tagline,
  // TODO(lift): sample data — the LP's own desktop image; this is the PDP hero from the live protein-bundle-v2 story
  desktopImage: COPY.variant3.images.hero.desktopImage,
  subheadline: COPY.variant3.hero.subheadline,
  bullets: [COPY.variant3.hero.bullets[0], COPY.variant3.hero.bullets[1], COPY.variant3.hero.bullets[2]],
  ctaLabel: COPY.variant3.hero.ctaLabel,
  ctaHref: "#bundle",
};

export const FOUNDATION = {
  headline: COPY.variant3.below_hero_usp.headline,
  body: COPY.variant3.below_hero_usp.subheadline,
  image: COPY.variant3.images.foundation.image,
};

// TODO(lift): sample data — the design's 16 meals (images from Figma, slugs of the live products); replace with the bundle's meals from Storyblok
const MEAL_LIST: { title: string; slug: string }[] = [
  { title: COPY.variant3.mealList[0].title, slug: "peas-love" },
  { title: COPY.variant3.mealList[1].title, slug: "coco-curry-pasta" },
  { title: COPY.variant3.mealList[2].title, slug: "pasta-arrabbiata" },
  { title: COPY.variant3.mealList[3].title, slug: "naked-taco" },
  { title: COPY.variant3.mealList[4].title, slug: "brilliant-bolognese" },
  { title: COPY.variant3.mealList[5].title, slug: "peanut-noodles" },
  { title: COPY.variant3.mealList[6].title, slug: "creamy-paprika-pasta" },
  { title: COPY.variant3.mealList[7].title, slug: "creamy-fricassee" },
  { title: COPY.variant3.mealList[8].title, slug: "lemongrass-thai-ragout" },
  { title: COPY.variant3.mealList[9].title, slug: "paprika-thai-ragout" },
  { title: COPY.variant3.mealList[10].title, slug: "lemon-zucchini-gnocchi" },
  { title: COPY.variant3.mealList[11].title, slug: "sesame-fried-rice" },
  { title: COPY.variant3.mealList[12].title, slug: "forest-green-bowl" },
  { title: COPY.variant3.mealList[13].title, slug: "dal-delight-bowl" },
  { title: COPY.variant3.mealList[14].title, slug: "paella-del-sol" },
  { title: COPY.variant3.mealList[15].title, slug: "red-pesto-gnocchi" },
];

/** The 16 meals, with ingredients and macros from the live products once they have loaded. */
function lpMeals(products: Products | null): BundleMeal[] {
  return MEAL_LIST.map(({ title, slug }, i) => ({
    id: slug,
    handle: slug,
    title,
    image: `${IMG}/meal-${String(i + 1).padStart(2, "0")}.png`,
    ...mealDetailsFromProduct(products?.[slug]),
  }));
}

export const BUNDLE = {
  kicker: COPY.variant3.bundle.kicker,
  name: COPY.variant3.bundle.name,
  headline: { lead: COPY.variant3.bundle.headline.lead, italic: COPY.variant3.bundle.headline.italic },
  subheadline:
    COPY.variant3.bundle.subheadline,
  avgProtein: "23",
  avgFibre: "11",
  avgKcal: "450",
  boxHeadline: { lead: COPY.variant3.bundle.boxHeadline.lead, italic: COPY.variant3.bundle.boxHeadline.italic },
  defaultVariantId: 1,
};

// TODO(lift): sample data — prices; replace with Shopify / Eversubs. Box price = per-meal list price × meals, then quantity discount, then 20% promo.
const BOXES: Omit<BundleVariant, "meals">[] = [
  {
    id: 0,
    label: COPY.variant3.boxes[0].label,
    config: { bundlePrice: 115.38, mealCount: 12, amountOffPerBundle: 12.48, promoPercent: 20, amountOffFromPromo: 20.58, bundleDiscountedPrice: 82.32, mealDiscountedPrice: 6.86 },
  },
  {
    id: 1,
    label: COPY.variant3.boxes[1].label,
    badge: COPY.variant3.boxes[1].badge,
    config: { bundlePrice: 153.84, mealCount: 16, amountOffPerBundle: 32, promoPercent: 20, amountOffFromPromo: 24.37, bundleDiscountedPrice: 97.47, mealDiscountedPrice: 6.09 },
  },
  {
    id: 2,
    label: COPY.variant3.boxes[2].label,
    config: { bundlePrice: 192.3, mealCount: 20, amountOffPerBundle: 50.55, promoPercent: 20, amountOffFromPromo: 28.35, bundleDiscountedPrice: 113.4, mealDiscountedPrice: 5.67 },
  },
];

/** The three box sizes. 12 meals shows the first twelve of the sixteen. */
export function lpVariants(products: Products | null): BundleVariant[] {
  const meals = lpMeals(products);
  return BOXES.map((box) => ({ ...box, meals: box.config.mealCount === 12 ? meals.slice(0, 12) : meals }));
}

export const STICKY = { label: COPY.variant3.sticky.label, footnote: COPY.variant3.sticky.footnote };

// TODO(lift): sample data — replace with the live reviews.io reviews
export const REVIEWS: { headline: string; reviews: BundleReview[] } = {
  headline: COPY.variant3.reviews.headline,
  reviews: [
    { name: COPY.variant3.reviews.reviews[0].name, title: COPY.variant3.reviews.reviews[0].title, rating: 5, comments: "Every meal from Every tastes so delicious to me. And knowing that I’m getting enough protein…" },
    { name: COPY.variant3.reviews.reviews[1].name, title: COPY.variant3.reviews.reviews[1].title, rating: 5, comments: "Healthy food that’s so easy to prepare. Perfect for a high-protein vegan diet. I love it!" },
    { name: COPY.variant3.reviews.reviews[2].name, title: COPY.variant3.reviews.reviews[2].title, rating: 5, comments: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod..." },
    { name: COPY.variant3.reviews.reviews[3].name, title: COPY.variant3.reviews.reviews[3].title, rating: 5, comments: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod..." },
  ],
};

export const ROUTINE = {
  slides: [COPY.variant3.images.routine.slides[0], COPY.variant3.images.routine.slides[1], COPY.variant3.images.routine.slides[2], COPY.variant3.images.routine.slides[3]],
  eyebrow: COPY.variant3.routine.eyebrow,
  headline: { lead: COPY.variant3.routine.headline.lead, italic: COPY.variant3.routine.headline.italic },
  pillars: [
    { icon: COPY.variant3.images.routine.pillars[0].icon, title: COPY.variant3.routine.pillars[0].title, body: COPY.variant3.routine.pillars[0].body },
    { icon: COPY.variant3.images.routine.pillars[1].icon, title: COPY.variant3.routine.pillars[1].title, body: COPY.variant3.routine.pillars[1].body },
    { icon: COPY.variant3.images.routine.pillars[2].icon, title: COPY.variant3.routine.pillars[2].title, body: COPY.variant3.routine.pillars[2].body },
    { icon: COPY.variant3.images.routine.pillars[3].icon, title: COPY.variant3.routine.pillars[3].title, body: COPY.variant3.routine.pillars[3].body },
  ],
};

export const INGREDIENTS = {
  eyebrow: COPY.variant3.ingredients.eyebrow,
  headline: { lead: COPY.variant3.ingredients.headline.lead, italic: COPY.variant3.ingredients.headline.italic },
  body: COPY.variant3.ingredients.body,
  note: COPY.variant3.ingredients.note,
  // TODO(lift): the design shows a video (ingredients_hp_video.mp4); this is its still frame
  image: COPY.variant3.images.ingredients.image,
  experts: {
    title: COPY.variant3.ingredients.experts.title,
    experts: [
      {
        image: COPY.variant3.images.ingredients.experts.experts[0].image,
        name: COPY.variant3.ingredients.experts.experts[0].name,
        credentials: COPY.variant3.ingredients.experts.experts[0].credentials,
        quote:
          COPY.variant3.ingredients.experts.experts[0].quote,
      },
      {
        image: COPY.variant3.images.ingredients.experts.experts[1].image,
        name: COPY.variant3.ingredients.experts.experts[1].name,
        credentials: COPY.variant3.ingredients.experts.experts[1].credentials,
        quote:
          COPY.variant3.ingredients.experts.experts[1].quote,
      },
      {
        image: COPY.variant3.images.ingredients.experts.experts[2].image,
        name: COPY.variant3.ingredients.experts.experts[2].name,
        credentials: COPY.variant3.ingredients.experts.experts[2].credentials,
        quote:
          COPY.variant3.ingredients.experts.experts[2].quote,
      },
    ] satisfies ExpertReview[],
  },
};

export const RETAILERS = {
  headline: COPY.variant3.featured_by.headline,
  logos: [
    { src: COPY.variant3.images.retailers.logos[0].src, alt: "REWE", width: 48, height: 48 },
    { src: COPY.variant3.images.retailers.logos[1].src, alt: "Wolt", width: 48, height: 48 },
    { src: COPY.variant3.images.retailers.logos[2].src, alt: "Picnic", width: 48, height: 48 },
    { src: COPY.variant3.images.retailers.logos[3].src, alt: "Knuspr", width: 100, height: 45 },
    { src: COPY.variant3.images.retailers.logos[4].src, alt: "Crisp", width: 100, height: 35 },
  ],
};

// The design shows the questions only; the answers are the live protein-bundle-v2 FAQ copy for the same questions.
export const FAQ = {
  eyebrow: COPY.variant3.faq.eyebrow,
  headline: { lead: COPY.variant3.faq.headline.lead, italic: COPY.variant3.faq.headline.italic },
  items: [
    { question: COPY.variant3.faq.items[0].question, answer: COPY.variant3.faq.items[0].answer },
    { question: COPY.variant3.faq.items[1].question, answer: COPY.variant3.faq.items[1].answer },
    { question: COPY.variant3.faq.items[2].question, answer: COPY.variant3.faq.items[2].answer },
    { question: COPY.variant3.faq.items[3].question, answer: COPY.variant3.faq.items[3].answer },
    { question: COPY.variant3.faq.items[4].question, answer: COPY.variant3.faq.items[4].answer },
  ],
};

export const NEWSLETTER = {
  strapline: COPY.variant3.global_subscribe_section.strapline,
  headline: { lead: COPY.variant3.global_subscribe_section.title.lead, italic: COPY.variant3.global_subscribe_section.title.italic },
  body: COPY.variant3.global_subscribe_section.subtitle,
  placeholder: COPY.variant3.global_subscribe_section.email_input_field,
  submitLabel: COPY.variant3.global_subscribe_section.email_submit_button,
  footnote: COPY.variant3.global_subscribe_section.footnote,
};
