// TODO(lift): sample data — replace with the reviews.io API; the same three reviews as the bundle test's reviews shim
export const SAMPLE_REVIEWS: {
  name: string;
  rating: number;
  comments: string;
}[] = [
  {
    name: "Florence M.",
    rating: 5,
    comments:
      "Fresh, tasty and ready in minutes. It has made my weeknights so much easier.",
  },
  {
    name: "Frank P.",
    rating: 5,
    comments:
      "A high share of vegetables and it keeps me full without feeling heavy.",
  },
  {
    name: "Claudia K.",
    rating: 4,
    comments: "Great variety. The best frozen food I have tried.",
  },
];

// TODO(lift): sample data — one sentence stands in for every dish; the real descriptions come from the CMS
export const PLACEHOLDER_RECIPE = {
  body: "An ode to pesto, with a twist: blended green peas create an indulgent creaminess, complemented by flavorful basil.",
  macros: [
    ["22", "PROTEIN"],
    ["11", "FIBRE"],
    ["67", "CARBS"],
    ["19", "FAT"],
  ] as [string, string][],
  kcal: "540",
  ingredients:
    "Pasta, peas, romanesco, broccoli, basil pesto, semi-dried tomatoes, pumpkin seeds, lemon",
};
