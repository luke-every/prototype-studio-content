import type { BundleMeal, BundleReview, BundleVariant } from "@/components/website/bundle-v3/types";
import { mealDetailsFromProduct } from "@/lib/bundle-meal-details";
import type { Products } from "@/lib/storyblok-products";
import type { ExpertReview } from "@/components/website/homepage/GlobalReviewsCarousel";
import { COPY } from "@/lib/copy";

// TODO(lift): sample data — copied from the Figma LP frame (8YuV1x4IlYbPcgK0H4nMG5, node 5039:98390); replace with the CMS page
const IMG = "/img/lp";

export const LP_GREEN = "#D0E9C0";
export const LP_NEWSLETTER_GREEN = "#D7EBC2";
export const LP_RATING = { label: COPY.hero.reviews_label, average: 4.5 };

export const HERO = {
  image: COPY.images.hero.image,
  // The Figma frame was captured mid-typewriter, which is where the "/" in front of the 23 comes from
  headlineLine1: "The Protein Bundle with",
  headlineTagline: COPY.hero.headline_tagline,
  // TODO(lift): sample data — the LP's own desktop image; this is the PDP hero from the live protein-bundle-v2 story
  desktopImage: COPY.images.hero.desktopImage,
  subheadline: COPY.hero.subheadline,
  bullets: [COPY.hero.bullets[0], COPY.hero.bullets[1], COPY.hero.bullets[2]],
  ctaLabel: COPY.hero.ctaLabel,
  ctaHref: "#bundle",
};

export const FOUNDATION = {
  headline: COPY.below_hero_usp.headline,
  body: COPY.below_hero_usp.subheadline,
  image: COPY.images.foundation.image,
};

// TODO(lift): sample data — the design's 16 meals (images from Figma, slugs of the live products); replace with the bundle's meals from Storyblok
const MEAL_LIST: { title: string; slug: string }[] = [
  { title: COPY.mealList[0].title, slug: "peas-love" },
  { title: COPY.mealList[1].title, slug: "coco-curry-pasta" },
  { title: COPY.mealList[2].title, slug: "pasta-arrabbiata" },
  { title: COPY.mealList[3].title, slug: "naked-taco" },
  { title: COPY.mealList[4].title, slug: "brilliant-bolognese" },
  { title: COPY.mealList[5].title, slug: "peanut-noodles" },
  { title: COPY.mealList[6].title, slug: "creamy-paprika-pasta" },
  { title: COPY.mealList[7].title, slug: "creamy-fricassee" },
  { title: COPY.mealList[8].title, slug: "lemongrass-thai-ragout" },
  { title: COPY.mealList[9].title, slug: "paprika-thai-ragout" },
  { title: COPY.mealList[10].title, slug: "lemon-zucchini-gnocchi" },
  { title: COPY.mealList[11].title, slug: "sesame-fried-rice" },
  { title: COPY.mealList[12].title, slug: "forest-green-bowl" },
  { title: COPY.mealList[13].title, slug: "dal-delight-bowl" },
  { title: COPY.mealList[14].title, slug: "paella-del-sol" },
  { title: COPY.mealList[15].title, slug: "red-pesto-gnocchi" },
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
  kicker: COPY.bundle.kicker,
  name: COPY.bundle.name,
  headline: { lead: COPY.bundle.headline.lead, italic: COPY.bundle.headline.italic },
  subheadline:
    COPY.bundle.subheadline,
  avgProtein: "23",
  avgFibre: "11",
  avgKcal: "450",
  boxHeadline: { lead: COPY.bundle.boxHeadline.lead, italic: COPY.bundle.boxHeadline.italic },
  defaultVariantId: 1,
};

// TODO(lift): sample data — prices; replace with Shopify / Eversubs. Box price = per-meal list price × meals, then quantity discount, then 20% promo.
const BOXES: Omit<BundleVariant, "meals">[] = [
  {
    id: 0,
    label: COPY.boxes[0].label,
    config: { bundlePrice: 115.38, mealCount: 12, amountOffPerBundle: 12.48, promoPercent: 20, amountOffFromPromo: 20.58, bundleDiscountedPrice: 82.32, mealDiscountedPrice: 6.86 },
  },
  {
    id: 1,
    label: COPY.boxes[1].label,
    badge: COPY.boxes[1].badge,
    config: { bundlePrice: 153.84, mealCount: 16, amountOffPerBundle: 32, promoPercent: 20, amountOffFromPromo: 24.37, bundleDiscountedPrice: 97.47, mealDiscountedPrice: 6.09 },
  },
  {
    id: 2,
    label: COPY.boxes[2].label,
    config: { bundlePrice: 192.3, mealCount: 20, amountOffPerBundle: 50.55, promoPercent: 20, amountOffFromPromo: 28.35, bundleDiscountedPrice: 113.4, mealDiscountedPrice: 5.67 },
  },
];

/** The three box sizes. 12 meals shows the first twelve of the sixteen. */
export function lpVariants(products: Products | null): BundleVariant[] {
  const meals = lpMeals(products);
  return BOXES.map((box) => ({ ...box, meals: box.config.mealCount === 12 ? meals.slice(0, 12) : meals }));
}

export const GUARANTEE = COPY.guarantee;

export const STICKY = { label: COPY.sticky.label, footnote: COPY.sticky.footnote, discount: COPY.sticky.discount };

// TODO(lift): sample data — replace with the live reviews.io reviews
export const REVIEWS: { headline: string; reviews: BundleReview[] } = {
  headline: COPY.reviews.headline,
  reviews: [
    { name: COPY.reviews.reviews[0].name, title: COPY.reviews.reviews[0].title, rating: 5, comments: "Every meal from Every tastes so delicious to me. And knowing that I’m getting enough protein…" },
    { name: COPY.reviews.reviews[1].name, title: COPY.reviews.reviews[1].title, rating: 5, comments: "Healthy food that’s so easy to prepare. Perfect for a high-protein vegan diet. I love it!" },
    { name: COPY.reviews.reviews[2].name, title: COPY.reviews.reviews[2].title, rating: 5, comments: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod..." },
    { name: COPY.reviews.reviews[3].name, title: COPY.reviews.reviews[3].title, rating: 5, comments: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod..." },
  ],
};

export const ROUTINE = {
  slides: [COPY.images.routine.slides[0], COPY.images.routine.slides[1], COPY.images.routine.slides[2], COPY.images.routine.slides[3]],
  eyebrow: COPY.routine.eyebrow,
  headline: { lead: COPY.routine.headline.lead, italic: COPY.routine.headline.italic },
  pillars: [
    { icon: COPY.images.routine.pillars[0].icon, title: COPY.routine.pillars[0].title, body: COPY.routine.pillars[0].body },
    { icon: COPY.images.routine.pillars[1].icon, title: COPY.routine.pillars[1].title, body: COPY.routine.pillars[1].body },
    { icon: COPY.images.routine.pillars[2].icon, title: COPY.routine.pillars[2].title, body: COPY.routine.pillars[2].body },
    { icon: COPY.images.routine.pillars[3].icon, title: COPY.routine.pillars[3].title, body: COPY.routine.pillars[3].body },
  ],
};

export const INGREDIENTS = {
  eyebrow: COPY.ingredients.eyebrow,
  headline: { lead: COPY.ingredients.headline.lead, italic: COPY.ingredients.headline.italic },
  body: COPY.ingredients.body,
  note: COPY.ingredients.note,
  // TODO(lift): the design shows a video (ingredients_hp_video.mp4); this is its still frame
  image: COPY.images.ingredients.image,
  experts: {
    title: COPY.ingredients.experts.title,
    experts: [
      {
        image: COPY.images.ingredients.experts.experts[0].image,
        name: COPY.ingredients.experts.experts[0].name,
        credentials: COPY.ingredients.experts.experts[0].credentials,
        quote:
          COPY.ingredients.experts.experts[0].quote,
      },
      {
        image: COPY.images.ingredients.experts.experts[1].image,
        name: COPY.ingredients.experts.experts[1].name,
        credentials: COPY.ingredients.experts.experts[1].credentials,
        quote:
          COPY.ingredients.experts.experts[1].quote,
      },
      {
        image: COPY.images.ingredients.experts.experts[2].image,
        name: COPY.ingredients.experts.experts[2].name,
        credentials: COPY.ingredients.experts.experts[2].credentials,
        quote:
          COPY.ingredients.experts.experts[2].quote,
      },
    ] satisfies ExpertReview[],
  },
};

export const RETAILERS = {
  headline: COPY.featured_by.headline,
  logos: [
    { src: COPY.images.retailers.logos[0].src, alt: "REWE", width: 48, height: 48 },
    { src: COPY.images.retailers.logos[1].src, alt: "Wolt", width: 48, height: 48 },
    { src: COPY.images.retailers.logos[2].src, alt: "Picnic", width: 48, height: 48 },
    { src: COPY.images.retailers.logos[3].src, alt: "Knuspr", width: 100, height: 45 },
    { src: COPY.images.retailers.logos[4].src, alt: "Crisp", width: 100, height: 35 },
  ],
};

// The design shows the questions only; the answers are the live protein-bundle-v2 FAQ copy for the same questions.
export const FAQ = {
  eyebrow: COPY.faq.eyebrow,
  headline: { lead: COPY.faq.headline.lead, italic: COPY.faq.headline.italic },
  items: [
    { question: COPY.faq.items[0].question, answer: COPY.faq.items[0].answer },
    { question: COPY.faq.items[1].question, answer: COPY.faq.items[1].answer },
    { question: COPY.faq.items[2].question, answer: COPY.faq.items[2].answer },
    { question: COPY.faq.items[3].question, answer: COPY.faq.items[3].answer },
    { question: COPY.faq.items[4].question, answer: COPY.faq.items[4].answer },
  ],
};

export const NEWSLETTER = {
  strapline: COPY.global_subscribe_section.strapline,
  headline: { lead: COPY.global_subscribe_section.title.lead, italic: COPY.global_subscribe_section.title.italic },
  body: COPY.global_subscribe_section.subtitle,
  placeholder: COPY.global_subscribe_section.email_input_field,
  submitLabel: COPY.global_subscribe_section.email_submit_button,
  footnote: COPY.global_subscribe_section.footnote,
};
