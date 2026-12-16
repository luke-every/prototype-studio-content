import { tagged } from "@/lib/studio-copy";

// Every line of words on the page, each written once, so a line is changed in one place and the studio can save an edit to it.
// TODO(lift): sample copy — replace with the copy from the CMS
export const COPY = tagged({
  // The toast that rises from the bottom of the screen after a meal is added to the box.
  boxToast: {
    // Small line above the meal's name.
    added: "Added to your box",
    // The same line when a meal is taken out.
    removed: "Removed from your box",
    // Beside it. {count} is the meals now in the box.
    boxCount: "{count} meals",
    // Screen-reader name of the close button.
    dismiss: "Dismiss",
    // The sample meal shown when the studio sets the toast to a fixed state.
    sampleMeal: "Creamy Fricassée",
    // Card before the first tier. {count} is the meals to go, {percent} the tier's discount.
    toFirstTier: "Add {count} more for free shipping and extra {percent}% off",
    // Card between tiers.
    toNextTier: "Add {count} more for extra {percent}% off",
    // Right of the card's line while between tiers: what the box already gets.
    // Under each marker on the progress bar. {count} is the tier's meals.
    tierMeals: "{count}",
    // Under each meal count on the on-page bar.
    tierReward: "{percent}%",
    // Under each meal count on the on-page bar. The first tier adds free shipping.
    tierRewardShipping: "{percent}% + free shipping",
    // The sticky card's version: every marker says its discount, shipping left out.
    tierRewardOff: "{percent}% off",
    // The same with the first order's 20% already there: the tier's discount comes on top.
    tierRewardExtra: "Extra {percent}%",
    // The sticky card's celebration line, under its big icon.
    discountUnlocked: "{percent}% discount unlocked",
    // The first tier also brings free shipping.
    discountUnlockedShipping: "{percent}% discount and free shipping unlocked",
    // Card when a tier is reached.
    unlocked: "{percent}% off unlocked",
    // Under it, when the tier includes free shipping.
    unlockedFreeShipping: "Free shipping included",
    // Its own smaller card under the discount one, on reaching the first tier.
    freeShippingUnlocked: "Free shipping unlocked",
    // Card once the last tier is passed.
    maxTitle: "Best price unlocked: {percent}% off",
    // Under it.
    maxBody: "{percent}% off every meal",
  },
  // The always-on ring or card stuck to the bottom of the screen, showing how close the box is to the next discount.
  // The "Your benefits" card: the discounts as benefits.
  benefits: {
    title: "Benefits",
    welcomeTitle: "Welcome discount",
    welcomeSub: "20% off your first order",
    welcomeValue: "20% off",
    quantityTitle: "Quantity discount",
    // {count} is the meals in the box, {remaining} how many more reach the next tier, {percent} that tier's discount.
    quantitySub: "{count} meals · add {remaining} more for extra {percent}%",
    quantitySubMax: "{count} meals · best price",
    quantityValue: "Extra {percent}%",
    quantityValueNone: "–",
    sheetTitle: "Your Benefits",
    show: "Show benefits",
    hide: "Hide benefits",
    headlineBase: "20% off your first order",
    mealsCount: "{count} meals",
    // Shorter, for under a circle.
    tierRewardShort: "Extra {percent}%",
    // The labels over the three ways to show it, for reviewing them on the page.
    captionDisclosure: "Progressive disclosure",
    // The both-discounts card: how each discount works, not where the box stands. {percent} is the top tier's discount.
    bothQuantitySub: "Up to {percent}% extra off, the more meals you add",
    captionMilestones: "Milestones",
    captionBarPercent: "Percent in the points",
    captionSplit: "One card, two parts",
    captionSplitTwo: "One card, titled",
    // The second part: the quantity discount, and what it means.
    splitHeadline: "Quantity discount",
    playfulTitle: "Unlock extra savings",
    // The two-cards version's value for the quantity discount. {percent} is the top tier's.
    // The titled card's free shipping row. {count} is the first tier's meals.
    shippingLine: "Free shipping from {count} meals",
    // The "Your benefits" card's shipping row. {count} is the meals of the first tier.
    shippingTitle: "Free shipping",
    shippingValue: "From {count} meals",
    // Once the box has reached the first tier, in green.
    shippingUnlocked: "Unlocked",
    splitValue: "Up to {percent}% extra",
    splitSub: "The more you add, the more discount",
  },
  boxProgress: {
    // Before the first tier. {count} is the meals to go, {percent} the tier's discount.
    toFirstTier: "Add {count} more for free shipping and extra {percent}% off",
    // Between tiers.
    toNextTier: "Add {count} more for extra {percent}% off",
    // When a tier is reached.
    unlocked: "{percent}% off unlocked",
    // Under it, when the tier includes free shipping.
    unlockedFreeShipping: "Free shipping included",
    // Once the last tier is passed.
    maxTitle: "Best price unlocked",
    // Right of the card's line. {count} is the meals in the box.
    boxCount: "{count} meals",
  },
  // The always-on mini cart at the bottom of the screen: slots for the box's meals, where the box is, and messages that stack above it.
  // The "Improved UI" page title above the filters and categories.
  allProducts: {
    title: "Build your box",
    // Centred over the tier bar in the page card: what the card is for.
    tierTitle: "Save more as you add",
  },
  miniCart: {
    // The small title, with the number of meals beside it.
    title: "Your Box",
    // Beside the title, in secondary text. {count} is the meals in the box.
    boxCount: "{count}",
    // Beside the title on the bar: what the box holds. {count} is the meals (add-ons not included), then the add-ons.
    boxMeal: "{count} meal",
    boxMeals: "{count} meals",
    boxAddon: "{count} addon",
    boxAddons: "{count} addons",
    // Button that opens the cart drawer.
    viewBox: "See box",
    // The discount the box has now. {percent} is the tier's discount.
    saving: "Saving {percent}%",
    // After it, when the tier includes free shipping.
    savingShipping: "Saving {percent}% · Free shipping",
    // Between tiers: what the box has, then the push to the next. {percent} is the discount now, {count} the meals to go, {nextPercent} the next discount.
    savingNext: "Saving an extra {percent}%",
    // On the last tier.
    savingMax: "Best price · Saving an extra {percent}%",
    // An empty slot a tier lands on, in the desktop rail. {percent} is the tier's discount.
    tierOff: "{percent}% off",
    tierShipping: "+ Free shipping",
    // Screen-reader name of the bar toward the first tier. {total} is its meals.
    progressLabel: "Meals toward {total}",
    // The free shipping row of the unlock message.
    shippingUnlocked: "Free shipping unlocked · you save €5.99",
    // An empty slot, for screen readers. {number} is its place in the box.
    emptySlot: "Empty slot {number}",
    // The nudge over the progress bar on the expandable variant. {count} is the meals to go.
    nudge: "{count} more to go!",
    // The button under the first tier's unlock message, which stays until it is pressed.
    gotIt: "Got it",
    // Closes a message above the bar.
    dismiss: "Dismiss",
    // The expandable variant: the button that folds the list away again, and the one that opens the cart.
    hideBox: "Hide",
    goToCart: "Go to cart",
    // The button to the cart with the box's price. {price} is the total with the discount, e.g. "58,41 €".
    goToCartPrice: "Go to cart · {price}",
    // Screen-reader name of the list of meals.
    listLabel: "Meals in your box",
    // The meal list while the box is under the minimum. Empty box: centred in the list. {min} is the minimum.
    minEmpty: "Add at least {min} meals to your box",
    // With some meals: a dashed row after them. {count} is the meals still needed, {min} the minimum.
    minMore: "{count} more to reach the minimum of {min}",
  },
  // The meal modal opened from a slot of the mini cart: the bar at its foot, and the dialog that asks before a meal leaves the box.
  boxMeal: {
    // Screen-reader names of the bar's buttons.
    remove: "Remove from box",
    fewer: "Fewer portions",
    more: "More portions",
    // Screen-reader label for the number between them. {count} is the portions of this meal.
    portions: "{count} portions",
    // The confirm dialog. {title} is the meal.
    confirmTitle: "Are you sure?",
    confirmBody: "{title} will be removed from your box.",
    confirmRemove: "Remove",
    confirmKeep: "Cancel",
    // The same dialog when the removal would take the box below a tier: just what is lost. {percent} is the tier's discount.
    tierDropBody: "You'll lose your {percent}% off.",
    tierDropBodyShipping: "You'll lose free shipping and your {percent}% off.",
  },
  // The filter sheet's foot.
  filterSheet: {
    // The primary button. {count} is the recipes the chosen filters leave.
    show: "Show {count} recipes",
    clear: "Clear",
  },
  images: {
    // The sample meal's picture, for the fixed states.
    sampleMeal: "https://cdn.shopify.com/s/files/1/0228/6528/1104/files/2026-03-24_Every27230.jpg?v=1777022964",
  },
});
