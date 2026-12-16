// TODO(lift): sample data — replace with the brand's category icons; emoji stand in as full-colour icons
const CATEGORY_ICONS: Record<string, string> = {
  bestsellers: "⭐",
  "pasta-and-noodles": "🍝",
  "curries-and-dals": "🍛",
  "signature-bowls": "🥗",
  "high-protein-bowls": "💪",
  breakfast: "🥣",
  "sweet-snacks": "🍪",
  toppings: "🌶️",
  merch: "👕",
};

/** The colour icon for a category pill, by the category's anchor; none for a category it doesn't know. */
export const toCategoryIcon = (anchor: string): string | null => CATEGORY_ICONS[anchor] ?? null;
