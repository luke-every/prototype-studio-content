import { tagged } from "@/lib/studio-copy";

// Every line of words on the page, each written once, so a line is changed in one place and the studio can save an edit to it.
// TODO(lift): sample copy — replace with the copy from the CMS
export const COPY = tagged({
  // The homepage, from the top bar down to the footer.
  home: {
    // The bar across the top of the homepage, over the hero photograph.
    nav: {
      // Alt text of the logo.
      logoAlt: "every",
      images: {
        logo: "/img/hp-logo.svg",
        account: "/img/hp-account.svg",
        cart: "/img/hp-cart.svg",
      },
    },
    // The first screen of the homepage: the clip, the rating, the headline and the two ways in.
    hero: {
      // The rating over the photograph, next to the stars.
      rating: "Excellent  ·  4.5 / 5",
      // First line of the headline.
      headlineFirstLine: "Feel-good food.",
      // Second line of the headline.
      headlineSecondLine: "Ready in your freezer.",
      // The line under the photograph.
      intro: "Wholefood, plant-based meals. Crafted by chefs. On your table in minutes.",
      // First tick-mark reassurance.
      reassuranceFirst: "Delicious meals – only a few clicks away",
      // Second tick-mark reassurance.
      reassuranceSecond: "From 5,43€ per meal",
      // Third tick-mark reassurance.
      reassuranceThird: "Flexible plan: Skip or cancel anytime",
      // The orange button that opens the quiz.
      quizButton: "Find your routine",
      // What a screen reader says for the orange button.
      quizButtonLabel: "Find your routine",
      // The text link under the button.
      mealsLink: "Pick your meals",
      // What a screen reader says for the text link.
      mealsLinkLabel: "Pick your meals",
      images: {
        // Shown until the clip's first frame plays.
        poster: "/img/hp-poster.jpg",
      },
    },
    // The four survey results under the hero.
    facts: {
      headlineStart: "Real results after ",
      // The italic end of the headline.
      headlineItalic: "3 months.",
      // Under each percentage, in the same order as the pictures.
      labels: [
        "better digestion",
        "more steady energy",
        "less stress around food",
        "positive lifestyle changes",
      ],
      // The small print under the four results.
      footnote:
        "*Self-reported experiences from participants in our 3-month plan consuming every 5x/week. Percentages reflect the share of respondents who reported an improvement in each category.",
      images: {
        // One picture above each percentage.
        icons: ["/img/hp-fact1.png", "/img/hp-fact2.png", "/img/hp-fact3.png", "/img/hp-fact4.png"],
      },
    },
    // The coloured section under the facts: three steps, then the featured meals.
    howItWorks: {
      eyebrow: "HOW IT WORKS",
      headlineStart: "From freezer to table in ",
      // The italic end of the headline.
      headlineItalic: "three steps.",
      intro: "No planning, no prep, no stress. Pick your meals, heat for 10 minutes, and eat. That’s it.",
      steps: [
        // First step.
        { title: "Pick your meals", description: "Choose from 40+ dishes every month." },
        // Second step.
        { title: "Delivered to your door. Frozen.", description: "Flash-frozen at peak freshness." },
        // Third step.
        { title: "Ready in 10 minutes", description: "No prep, no planning. Just heat and eat." },
      ],
      // The words on the featured meal cards, in the same order as the meals. Names, prices, tags and numbers come from the meal data.
      meals: [
        {
          // Above the first meal's name.
          eyebrow: "TONIGHT’S PICK",
          macroLabels: ["PROTEIN", "KCAL", "READY"],
        },
        {
          // Above the second meal's name.
          eyebrow: "CHEF’S PICK",
          macroLabels: ["PROTEIN", "KCAL", "READY"],
        },
      ],
      images: {
        // One picture beside each step.
        steps: ["/img/hp-step1.png", "/img/hp-step2.png", "/img/hp-step3.png"],
      },
    },
    // The bar that slides up at the bottom of the homepage once the hero's button has scrolled away.
    stickyBar: {
      quizButton: "Find your routine",
      // What a screen reader says for the button.
      quizButtonLabel: "Find your routine",
      mealsLink: "Pick your meals",
      // What a screen reader says for the text link.
      mealsLinkLabel: "Pick your meals",
    },
    // The header menu of the site (not drawn on the homepage prototype).
    menu: {
      bundles: "Bundles",
      // First item in the Bundles dropdown.
      immunityBundle: "The Immunity Bundle",
      // Second item in the Bundles dropdown.
      postpartumBundle: "The Postpartum Bundle",
      // Third item in the Bundles dropdown.
      perfectPortionsPlan: "The Perfect Portions Plan",
      allMeals: "All meals",
      howItWorks: "How it works",
      about: "About",
    },
    // On the results page, the customer review cards in the reviews band.
    reviewCards: {
      // Under the reviewer's name.
      verifiedPurchase: "Verified purchase",
      // The link that opens a long review.
      readMore: "Read more",
      // What a screen reader says for the link that opens a long review.
      readMoreLabel: "Read more",
      // The link that closes a long review.
      readLess: "Read less",
      // What a screen reader says for the link that closes a long review.
      readLessLabel: "Read less",
      // What a screen reader says for the link under the cards that goes to the reviews site.
      reviewsSiteLinkLabel: "Read our reviews on reviews.io",
    },
    // Used by the sheets and dialogs across the prototype.
    shared: {
      // The close button of a dialog, unless the dialog names its own.
      modalClose: "Close",
      images: {
        // The faint logo shown where a meal picture is missing.
        fallbackLogo: "/Logo.png",
      },
    },
    // The bottom of the page.
    footer: {
      // What a screen reader says for the logo link on a phone.
      phoneHomeLabel: "every home",
      // Alt text of the logo on a phone.
      phoneLogoAlt: "every",
      // What a screen reader says for the logo link on a wide screen.
      wideHomeLabel: "every home",
      // Alt text of the logo on a wide screen.
      wideLogoAlt: "every",
      tagline: "Don't be shy, come say hi!",
      // The four link columns, in order. Each has a title and its links.
      columns: [
        {
          title: "SHOP",
          links: ["Curated Bundles", "Build your box", "every Gift Cards"],
        },
        {
          title: "HELP",
          links: [
            "Helpcenter",
            "Track your Parcel",
            "Report Delivery Issue",
            "Subscription Settings",
            "Subscription Cancellation Form",
          ],
        },
        {
          title: "ABOUT EVERY",
          links: ["Our Story", "every Magazine", "Ingredient Lexicon", "every for offices"],
        },
        {
          title: "COMMUNITY",
          links: [
            "Facebook Community",
            "Career",
            "Reviews",
            "Newsletter",
            "Store Finder",
            "Ambassador",
          ],
        },
      ],
      // The social networks, in the same order as their icons.
      social: ["Instagram", "Facebook", "YouTube", "LinkedIn", "Tiktok"],
      // The legal links on a wide screen.
      legal: [
        "Data protection",
        "Impressum",
        "Cancellation Policy",
        "Terms & conditions",
        "Giveaway T&C",
      ],
      // The payment methods, in the same order as their icons.
      payments: ["Mastercard", "Maestro", "Visa", "American Express", "PayPal"],
      images: {
        logo: "https://a.storyblok.com/f/291086118523370/102x34/449a0273b7/logo.svg",
        social: [
          "https://a.storyblok.com/f/291086118523370/24x24/9b2217ae6e/instagram.svg",
          "https://a.storyblok.com/f/291086118523370/24x24/6d104ded36/facebook.svg",
          "https://a.storyblok.com/f/291086118523370/24x24/0a1ffd6640/youtube.svg",
          "https://a.storyblok.com/f/291086118523370/24x24/26e4c3d3ec/linkedin.svg",
          "https://a.storyblok.com/f/291086118523370/24x24/adabd39ee1/tiktok.svg",
        ],
        payments: [
          "https://a.storyblok.com/f/291086118523370/38x27/d783d6b130/mastercard.svg",
          "https://a.storyblok.com/f/291086118523370/38x27/a62fb9d100/maestro-update-logo.svg",
          "https://a.storyblok.com/f/291086118523370/38x27/48d33038eb/visa-update-logo.svg",
          "https://a.storyblok.com/f/291086118523370/38x27/34a6cb4155/americanexpress-update-logo.svg",
          "https://a.storyblok.com/f/291086118523370/38x27/0e900ec6d7/paypal-update-logo.svg",
        ],
      },
    },
  },
  // The quiz, from the welcome-back screen to the added-to-cart toast.
  quiz: {
    // The "welcome back" screen, shown first when the quiz is opened again after leaving it part way or finishing it.
    welcomeBack: {
      // The headline when they left part way.
      startedHeading: "Welcome back, let’s carry on",
      // The line under the headline when they left part way.
      startedText: "Pick up where you left off and we’ll help you find your match.",
      // The headline when they had finished the quiz.
      doneHeading: "Welcome back, your personal plan is waiting for you",
      // The small label above their plan.
      planLabel: "Your personalised plan",
      // The main button when they left part way.
      startedContinue: "Continue",
      startedContinueLabel: "Continue",
      // The main button when they had finished the quiz.
      doneContinue: "Continue to my plan",
      doneContinueLabel: "Continue to my plan",
      // The second button, which clears the answers.
      startOver: "Start over",
      startOverLabel: "Start over",
    },

    // The bar across the top of every quiz step.
    stepper: {
      // The back arrow on the left.
      back: "Back",
      // The progress bar, for screen readers.
      progress: "Quiz progress",
      // The cross on the right.
      close: "Close",
    },

    // The buttons pinned to the bottom of the quiz steps.
    footer: {
      // The button on the first screen.
      introStart: "Lets go",
      introStartLabel: "Lets go",
      // The button on the other steps.
      next: "Continue",
      nextLabel: "Continue",
      // The button on the email step, which sends the form.
      emailContinue: "Continue",
      emailContinueLabel: "Continue",
      // The link under it, which goes on without an email.
      emailSkip: "Skip for now",
      emailSkipLabel: "Skip for now",
    },

    // The first screen of the quiz, with the photograph and the list of its parts.
    intro: {
      // The headline, in two lines.
      headlineFirstLine: "Let’s build your",
      headlineSecondLine: "new routine",
      // The three parts of the quiz, as a list.
      sections: [
        { title: "About you", sub: "Your goals and your lifestyle" },
        { title: "Your tastes", sub: "The flavours you love and want to avoid" },
        { title: "Your personalised routine", sub: "A curated box aligned to you" },
      ],
      // The start button beside the photograph on a wide screen.
      start: "Lets go",
      startLabel: "Lets go",
      // Read out after the title of a part that is done, for screen readers.
      sectionDone: "(done)",
    },

    // The first question: the main goal.
    goal: {
      question: "What’s your main goal right now?",
      // The answers, in the same order as in the code.
      options: [
        "Nutrition for fitness",
        "I want to lose weight",
        "Eat well as a new parent",
        "Eat well without overthinking",
        "Improve my gut health",
      ],
    },

    // The follow-up for people who want to lose weight.
    whyWeight: {
      question: "What’s your aim for your weight?",
      helper: "Pick as many as you like",
      options: [
        "Keeping my weight steady",
        "Losing a few kilos",
        "Losing a lot of weight",
        "Following a doctor-led plan or medication",
      ],
    },

    // The follow-up for people who want nutrition for fitness.
    whyFitness: {
      question: "What’s driving your focus on fitness?",
      helper: "Pick as many as you like",
      options: [
        "Building more muscle",
        "Staying lean & healthy",
        "Feeling more energised",
        "Staying full for longer",
      ],
    },

    // The pause after the goal, for any goal without a message of its own.
    goalAffirmation: {
      headline: "80% of Every customers noticed positive lifestyle changes after 3 months",
      // The small print under the headline.
      note: "*Self-reported experiences from participants in our 3-month plan consuming every 5x/week.",
    },

    // The pause after the goal, for people who chose nutrition for fitness.
    fitnessAffirmation: {
      headline: "Enough protein, every day. No maths, no shakes.",
      sub: "Our protein-rich meals have up to 36 g each, all of it from plants.",
    },

    // The pause after the goal, for people who want to lose weight.
    weightAffirmation: {
      headline: "Every meal is pre-portioned, so there's nothing to count or weigh.",
      sub: "Most of our meals are under 520 kcal, with the nutrition on every label.",
    },

    // The question with the five faces and the slider.
    satisfaction: {
      question: "How satisfied are you with the way you eat?",
      // The five answers shown above the slider, from least to most satisfied.
      labels: [
        "Not satisfied",
        "Could be better",
        "Somewhat satisfied",
        "Mostly satisfied",
        "Very satisfied",
      ],
      // The words under the left end of the slider.
      lowEnd: "Not satisfied",
      // The words under the right end of the slider.
      highEnd: "Very satisfied",
    },

    // The question about what gets in the way of eating well.
    challenges: {
      question: "What gets in the way of eating well?",
      helper: "Pick as many as you like",
      options: [
        "Finding time to cook",
        "Deciding what to eat",
        "Keeping meals balanced",
        "Wasting food",
        "Cooking isn’t my thing",
        "Eating well on a budget",
      ],
    },

    // The pause after the challenges, with a message for the challenge picked first.
    challengeAffirmations: {
      time: {
        headline: "Less time cooking, more time living.",
        sub: "All our meals are ready in 10 minutes.",
      },
      decide: {
        headline: "The deciding’s done.",
        sub: "Open the freezer, pick one. Nothing left to decide.",
      },
      balance: {
        headline: "Balanced by default.",
        sub: "Veg, protein and fibre in every meal, already taken care of.",
      },
      waste: {
        headline: "Nothing goes bad.",
        sub: "It waits in the freezer until you’re ready.",
      },
      cooking: {
        headline: "No cooking required.",
        sub: "Just heat it and eat in ten minutes.",
      },
      budget: {
        headline: "From €6,49 a meal.",
        sub: "Nutritious meals for less than a takeaway order.",
      },
    },

    // The question about a typical week.
    week: {
      question: "What does a typical week look like for you?",
      helper: "Pick as many as you like",
      options: [
        "Busy days at work",
        "Time with family",
        "Sport a few times a week",
        "Out with friends a lot",
        "A bit of everything",
      ],
    },

    // The question about who they eat with.
    household: {
      question: "Who are you eating with?",
      options: [
        "Just me",
        "My partner",
        "My family",
        "My housemates",
      ],
    },

    // The pause between the two parts of the quiz, before the questions about taste.
    breakBeforeTastes: {
      // The headline, in two lines.
      headlineFirstLine: "Great! Now let’s talk",
      headlineSecondLine: "your tastes",
      // The same three parts as on the first screen, one part further on.
      sections: [
        { title: "About you", sub: "Your goals and your lifestyle" },
        { title: "Your tastes", sub: "The flavours you love and want to avoid" },
        { title: "Your personalised routine", sub: "A curated box aligned to you" },
      ],
      // Read out after the title of a part that is done, for screen readers.
      sectionDone: "(done)",
    },

    // The question about spicy food.
    spicy: {
      question: "Do you like spicy food?",
      options: [
        "Yes, very spicy is great",
        "Yes, medium spicy is ok",
        "I can eat it, but can’t say it’s my favorite",
        "Not really",
      ],
    },

    // The question about favourite cuisines.
    cuisine: {
      question: "Any favorite cuisine?",
      helper: "Pick as many as you like",
      options: [
        "Asian (Thai, Japanese, Korean etc.)",
        "Indian",
        "Italian",
        "German",
        "Latin",
      ],
    },

    // The question about what they look for in food.
    watch: {
      question: "What do you look for in your food?",
      helper: "Pick as many as you like",
      options: [
        "More protein",
        "More fibre",
        "Right-sized portions",
        "Less sugar",
        "Diabetes friendly food",
        "More plant-based",
        "Nothing specific",
      ],
    },

    // The question about allergies.
    allergy: {
      question: "Do you have any allergies?",
      options: [
        "Yes",
        "No",
        "Not sure",
      ],
    },

    // The follow-up for people who have allergies.
    allergyWhich: {
      question: "Are you allergic to any of these?",
      helper: "Pick as many as you like",
      options: [
        "Gluten",
        "Soy",
        "Mustard",
        "Tree nuts",
        "Sesame",
        "Celery",
        "Other",
      ],
    },

    // The last step, asking for an email address.
    email: {
      headline: "Lastly, how can we reach you?",
      // The line under the headline.
      helper: "No spam, ever. Unsubscribe with one click at any time.",
      // The name of the email field, for screen readers.
      fieldLabel: "Email address",
      placeholder: "Your email",
      // Shown when the address doesn't look right.
      error: "That doesn’t look quite right. Could you check it?",
      // The tick box line, in three parts around the link.
      agreeStart: "I’ve read and agree to the",
      // The link text inside the tick box line.
      agreeLink: "Terms and Conditions",
      agreeEnd: "and want to receive emails from Every",
      // Shown when the box isn't ticked.
      agreeError: "Please tick the box to continue.",
    },

    // The screen that fills in while the answers are reviewed, before the results.
    loader: {
      headline: "Reviewing your answers",
      // The checklist that fills in one line at a time.
      lines: [
        "Reading your goals",
        "Mapping your week",
        "Weighing your challenges",
        "Matching your meals",
      ],
      // The button that appears on the loader in the testing build.
      continue: "Continue to my result",
      continueLabel: "Continue to my result",
    },

    // The message when a box is added to the cart from the results.
    addedToCart: {
      toast: "Added — this is a prototype.",
    },
  },
  // The results page, top to bottom.
  // The results page: what the quiz made, top to bottom. Public variants A, B and C all use the B layout (see QuizSheet); lines only one variant shows are in a group named for it.
  results: {
    // The dark band at the very top of the page.
    promoBar: {
      text: "20% off your first order – automatically applied",
    },
    // The navigation laid over the top of the page.
    navigation: {
      logo: "every",
      // The label read out for the logo button.
      logoLabel: "every, back to the homepage",
    },
    // The coloured block under the navigation with the page's title (variants A, B and C).
    hero: {
      // The page's title.
      title: "Introducing your personalised plan",
    },
    // The old layout's title (the B-OLD page variant only): "Your personalised routine".
    heroOld: {
      // First word of the title.
      titleLead: "Your",
      // The italic word of the title.
      titleEmphasis: "personalised",
      // The last word of the title when the page is about a routine.
      routine: "routine",
      // The last word of the title when the page is about a box.
      box: "box",
    },
    // Under the hero's title: their goal in small caps (variant C) and the tags with the photographs drifting past (variants A and B). The quiz's welcome-back screen shows the same ones.
    profileHero: {
      // Their goal, named by the goal they picked.
      goalFocus: {
        protein: "Fitness focus",
        portions: "Weight loss focus",
        postpartum: "Recovery focus",
        better: "Balanced diet focus",
        gut: "Gut health focus",
      },
      // Tag for who they cook for, named by the household they picked.
      household: {
        alone: "Just you",
        partner: "You and your partner",
        family: "You and your family",
        roommates: "You and your housemates",
      },
      // Tag for their goal, named by the goal they picked.
      goal: {
        protein: "Fitness",
        portions: "Eat lighter",
        postpartum: "New parent",
        better: "Balanced diet",
        gut: "Gut health",
      },
      // Tag for what drives a fitness goal, named by their answer.
      fitnessDriver: {
        muscle: "Build muscle",
        lean: "Stay lean & healthy",
        energy: "More energy",
        full: "Stay full for longer",
        meatless: "Protein without meat",
      },
      // Tag for what drives a weight goal, named by their answer.
      weightDriver: {
        steady: "Keep weight steady",
        few: "Lose a few kilos",
        lots: "Lose weight",
        doctor: "Doctor-led plan",
      },
      // Tag for what their week looks like, named by their answer.
      week: {
        work: "Busy workdays",
        family: "Family life",
        training: "Regular training",
        friends: "Social lifestyle",
      },
      // Tag for what they look for in food, named by their answer.
      watch: {
        protein: "More protein",
        fibre: "More fibre",
        portions: "Right-sized portions",
        sugar: "Less sugar",
        plants: "More plants",
      },
    },
    // The hero's goal card, with the checks every meal was held to (an unused variant, iteration C of the page).
    goalCard: {
      // The goal's name over the title, named by the goal.
      goalName: {
        fitness: "Nutrition for fitness",
        lose: "Eating lighter",
        baby: "Eating well as a new parent",
        easy: "A more balanced diet",
        gut: "A healthier gut",
      },
      title: "Your personalised plan",
      // The checks for each goal, one tag each.
      targets: {
        fitness: ["Protein · 20 g+ per meal", "Fibre · 8 g+ per meal"],
        lose: [
          "Protein · 20 g+ per meal",
          "Fibre · 8 g+ per meal",
          "Energy · under 520 kcal per meal",
        ],
        baby: ["Protein · 20 g+ per meal", "Fibre · 12 g+ per meal"],
        easy: [
          "Energy · 400–600 kcal per meal",
          "Carbs · 45–80 g per meal",
          "Protein · 15 g+ per meal",
        ],
        gut: [
          "Fibre · 12 g+ per meal",
          "Protein · 15 g+ per meal",
          "Energy · 400–600 kcal per meal",
        ],
      },
    },
    // Their answers read back as a profile, above the recommendation.
    profile: {
      // The section's title when the sentence is about them in general.
      title: "Your profile",
      // The section's title in variant C.
      tasteTitle: "Your taste profile",
    },
    // Our recommendation: the heading, the rules we picked their meals by, and the button under them (variants A, B and C).
    recommendation: {
      // The outlined button under the rules.
      learnMore: "Learn more",
    },
    // The old layout's recommendation (the B-OLD page variant only).
    recommendationOld: {
      // The underlined link under the rules.
      readMore: "Read more",
    },
    // The box of numbers that says what the routine delivers.
    routineChecklist: {
      title: "Your routine delivers",
    },
    // Variant A's meals: the meals as a carousel on the goal's colour.
    mealsCarousel: {
      title: "What’s in your plan",
      // The line under the title.
      hint: "Swap, add or remove meals below.",
      // The button that opens the sheet with every meal.
      seeAll: "See and edit all my meals",
      // The small line under the button.
      seeAllNote: "Swap, add or remove any meal",
    },
    // The three numbers under variant A's carousel.
    carouselNutrition: {
      // Over the three numbers.
      caption: "Average per meal",
      fibre: "Fibre",
      protein: "Protein",
      // Under the calories number.
      perMeal: "per meal",
    },
    // Variants B and C's meals: every meal in the box as a grid.
    mealsGrid: {
      title: "What’s in your plan",
      // The line under the title.
      hint: "Swap, add or remove meals below.",
      // The button after the last meal.
      addMeal: "Add an extra meal",
      // The button under the faded row, when only the first meals are showing.
      addMealUnderFade: "Add an extra meal",
    },
    // The three numbers on variants B and C's meals, with an average sign for per meal.
    gridNutrition: {
      fibre: "Ø Fibre",
      protein: "Ø Protein",
      calories: "Ø Calories",
    },
    // The old layout's meals (the B-OLD page variant only).
    mealsOld: {
      title: "Meals in your routine",
      // The label read out for the button that shows every meal.
      showAllLabel: "Show all meals",
      // The button that shows every meal.
      showAll: "Show all meals",
    },
    // The line about allergens, under the meals' title.
    allergenNote: {
      // The small line under the title when some meals contain what they avoid.
      openToCheck: "Open a meal to check it. The rest are free from them.",
    },
    // The recommended add-ons: the title is the engine's; the cards and the full list.
    addOns: {
      // The title of the add-on's sheet when its name isn't known.
      detailFallbackTitle: "Add-on",
      // The outlined button under the cards.
      viewAll: "View all add-ons",
      // The label read out for the close button on an add-on's sheet.
      detailClose: "Close",
      // The title of the list of every add-on, as the sheet's name.
      allSheetTitle: "All add-ons",
      // The heading at the top of the list of every add-on.
      allTitle: "All add-ons",
      // The line under the heading when nothing has been added.
      allNoteEmpty: "Added to your first box at the same discount",
      // The names of the kinds of add-on, in the order the list shows them.
      groups: {
        protein: "Protein",
        breakfast: "Breakfast",
        smoothies: "Smoothies",
        ritualCubes: "Ritual cubes",
        snacksAndTreats: "Snacks & treats",
        extras: "Extras",
      },
      // The small tag on an add-on we recommended.
      recommended: "Recommended",
      // The label read out for the back button in the list.
      allBack: "Back",
      // The label read out for the close button in the list.
      allClose: "Close",
      // The big button at the foot of an add-on's page when it isn't in the box.
      addToPlan: "Add to my plan",
      // The big button at the foot of an add-on's page when it is in the box.
      addAnother: "Add another",
      // The small button on a card when the add-on isn't in the box.
      add: "+ Add",
    },
    // The price card: on a phone at the foot of the meals, on a wide screen the card that follows the page.
    plan: {
      title: "Your personalised plan",
      // The line when the box has no meals.
      emptyNote: "Add a meal to check out.",
      // The label read out for the Add to cart button.
      cartLabel: "Add to cart",
      cart: "Add to cart",
      // The small line under the Add to cart button.
      delivery: "Delivered in 2-3 days · Skip or cancel anytime",
    },
    // The sum inside the price card: what the first box costs.
    firstBoxPrice: {
      // The label read out for the row that opens the discounts.
      discountsLabel: "Discounts",
      // The row that opens the discounts.
      discounts: "Discounts",
      firstOrderDiscount: "First order discount (20%)",
      shipping: "Shipping",
      // Shown beside the struck-out shipping price.
      free: "FREE",
      total: "Total Price",
    },
    // The reviews on a phone, after the price card.
    reviews: {
      title: "Over 200,000 happy customers",
      // The word beside the star rating.
      ratingLabel: "Excellent",
      // The small line on a review from a verified buyer.
      verified: "Verified purchase",
      // The link that opens a long review.
      readMore: "Read more",
      // The link that closes it again.
      readLess: "Read less",
    },
    // The reviews on a wide screen (from lg up), after the meals.
    reviewsWide: {
      title: "Over 200,000 happy customers",
      // The word beside the star rating.
      ratingLabel: "Excellent",
    },
    // The "Real food. Ready when you are." block on a phone.
    contentSection: {
      title: "Real food.",
      // The italic second line of the title.
      titleEmphasis: "Ready when you are.",
      // The four points under the photograph, a bold lead and a line under it.
      points: [
        {
          lead: "Chef-crafted recipes",
          rest: "Designed by chefs, balanced by nutritionists.",
        },
        {
          lead: "Flash-frozen at harvest",
          rest: "Vitamins and minerals locked in — no preservatives.",
        },
        {
          lead: "Ready under 10 minutes",
          rest: "Heat, plate, done. No chopping, no prep, hardly any washing up.",
        },
        {
          lead: "Flexible plan.",
          rest: "Skip or cancel anytime. No strings.",
        },
      ],
    },
    // The "Real food. Ready when you are." block on a wide screen (from lg up).
    contentSectionWide: {
      title: "Real food.",
      // The italic second part of the title.
      titleEmphasis: "Ready when you are.",
      // The four points beside the photograph.
      points: [
        {
          title: "Chef-crafted recipes",
          body: "Designed by chefs, balanced by nutritionists.",
        },
        {
          title: "Flash-frozen at harvest",
          body: "Vitamins and minerals locked in — no preservatives.",
        },
        {
          title: "Ready under 10 minutes",
          body: "Heat, plate, done. No chopping, no prep, hardly any washing up.",
        },
        {
          title: "Flexible plan.",
          body: "Skip or cancel anytime. No strings.",
        },
      ],
    },
    // "Can frozen food really be fresh?", with the experts' quotes (every screen size).
    ingredients: {
      // The small label over the headline.
      eyebrow: "INGREDIENTS",
      headline: "Can frozen food",
      // The italic end of the headline.
      headlineEmphasis: "really be fresh?",
      body: "Vegetables can lose up to 90% of their vitamins within days of harvest. Ours are flash-frozen within hours – locking in the vitamins, minerals and macros your body actually needs. Nothing artificial, no preservatives.",
      // The small note under the video's still frame.
      summerNote: "It's 30°C+ — your food still arrives frozen.",
      // The title over the experts' quotes.
      expertsTitle: "Approved and recommended by experts",
      // The experts, in the order of their photographs under images.
      experts: [
        {
          name: "Christin Price-Gewiehs",
          credentials: "Health Coach, Sports Scientist & Nutritionist",
          quote:
            "As a health coach, sports scientist, and nutritionist, I have been working with people who want to optimally support their bodies which includes practical, high-quality, and honest nutrition. As every is made from the best ingredients and provide wholesome satiety, it is the ideal solution for anyone who wants to eat quickly, healthily, and mindfully – without compromises.",
        },
        {
          name: "Felicitas Döring",
          credentials: "Mom & Certified Pilates",
          quote:
            "The meals from Every taste incredibly delicious—and for me, as a Pilates trainer and mom, they’re perfect because I can prepare a super healthy, nutrient-rich, high-protein meal in just a few minutes without having to think about it. Truly the best thing that could have happened for my everyday life.",
        },
        {
          name: "Lisa & Sebastian Vavra",
          credentials: "MSc Psychologists",
          quote:
            "As nutrition psychologists who stand for stress-free, mindful self-care, we value Every Foods as a genuine everyday aid. Warm, nutrient-rich, uncomplicated and fully aligned with our body peace philosophy.",
        },
      ],
    },
    // Common questions on a phone.
    faq: {
      eyebrow: "COMMON QUESTIONS",
      title: "Dig a little deeper",
      items: [
        {
          question: "Can I choose my own dishes?",
          answer:
            "Yes! You can choose your own meals and swap or replace with just one click before you order. You can also change your meals each delivery.",
        },
        {
          question: "How does the subscription work?",
          answer:
            "Simply choose your meals and pick your preferred delivery date and frequency. Your box will arrive at your door, ready to enjoy. Our subscription is fully flexible, so you can update your box size, swap meals, adjust your delivery schedule, skip a box or cancel anytime – all to fit your routine.",
        },
        {
          question: "How many meals can I store in my freezer?",
          answer:
            "Even a small freezer usually fits around 12 meals easily. The packaging is compact and stackable, so you can keep meals ready without needing extra space. You can also keep meals in the fridge for 1–2 days before eating.",
        },
        {
          question: "How does delivery work?",
          answer:
            "The day before your delivery date, we pack your order and hand it to our shipping partner. Meals are shipped frozen using sustainable insulation and cooling elements, and you’ll get a tracking link with your delivery window.",
        },
        {
          question: "Do I need to plan the meals in advance?",
          answer:
            "No. The meals are ready in under 10 minutes and require no planning: just heat and eat, whatever your day looks like.",
        },
        {
          question: "Does my delivery arrive frozen?",
          answer:
            "Yes. Your meals are packed in an insulated box with dry ice, keeping them frozen throughout delivery, whatever the weather. Avoid touching the dry ice directly when unpacking, as it is extremely cold. Then simply store your meals in the freezer, or in the fridge for 1–2 days.",
        },
      ],
    },
    // Common questions on a wide screen (from lg up).
    faqWide: {
      eyebrow: "COMMON QUESTIONS",
      title: "Dig a little deeper",
      items: [
        {
          question: "Can I choose my own dishes?",
          answer:
            "Yes! You can choose your own meals and swap or replace with just one click before you order. You can also change your meals each delivery.",
        },
        {
          question: "How does the subscription work?",
          answer:
            "Simply choose your meals and pick your preferred delivery date and frequency. Your box will arrive at your door, ready to enjoy. Our subscription is fully flexible, so you can update your box size, swap meals, adjust your delivery schedule, skip a box or cancel anytime – all to fit your routine.",
        },
        {
          question: "How many meals can I store in my freezer?",
          answer:
            "Even a small freezer usually fits around 12 meals easily. The packaging is compact and stackable, so you can keep meals ready without needing extra space. You can also keep meals in the fridge for 1–2 days before eating.",
        },
        {
          question: "How does delivery work?",
          answer:
            "The day before your delivery date, we pack your order and hand it to our shipping partner. Meals are shipped frozen using sustainable insulation and cooling elements, and you’ll get a tracking link with your delivery window.",
        },
        {
          question: "Do I need to plan the meals in advance?",
          answer:
            "No. The meals are ready in under 10 minutes and require no planning: just heat and eat, whatever your day looks like.",
        },
        {
          question: "Does my delivery arrive frozen?",
          answer:
            "Yes. Your meals are packed in an insulated box with dry ice, keeping them frozen throughout delivery, whatever the weather. Avoid touching the dry ice directly when unpacking, as it is extremely cold. Then simply store your meals in the freezer, or in the fridge for 1–2 days.",
        },
      ],
    },
    // The bar that sticks to the bottom of a phone's screen once the hero has scrolled away.
    stickyCartBar: {
      // The label read out for the price area.
      priceLabel: "See your personalised plan",
      // The line when the box has no meals.
      emptyNote: "Add a meal to check out",
      // The label read out for the Add to cart button.
      cartLabel: "Add to cart",
      cart: "Add to cart",
    },
    // The sheet where a meal is picked to swap in or add: it opens over the page from the meals.
    mealPicker: {
      // The sheet's name when a meal is being added.
      addSheetTitle: "Add a meal",
      // The heading at the top of the sheet when a meal is being added.
      addTitle: "Add a meal",
      // The label read out for the back button.
      back: "Back",
      // The label read out for the close button.
      close: "Close",
      // The small line over the meal being swapped out, in the bar at the top.
      swapping: "Swapping",
      // The button that swaps a meal in, with its price change after it.
      swap: "Swap",
      // The tag on a photo of a meal already in the box.
      inYourBox: "In your box",
      recommendedTitle: "Recommended for you",
      // The heading over the rest of the meals.
      moreTitle: "More meals",
      // The heading over the meals already in the box.
      ownedTitle: "Already in your box",
      // The line under it when a meal is being swapped.
      ownedNoteSwap: "Swap for another portion of one you have",
      // The line under it when a meal is being added.
      ownedNoteAdd: "Add another portion",
      // The box that says every meal is already in the box, with their allergens left out.
      emptyTitle: "Every meal that fits your answers is already in your box",
      // The line under it when they can add another portion of a meal, or choose one with what they avoid.
      emptyNoteWithAllergens:
        "Add another portion of a meal you love below, or choose one that contains them.",
      // The line under it when they avoid allergens and nothing else is left.
      emptyNoteNoMore:
        "We don't have more yet, so add another portion of a meal you love below.",
      // The line under it when they can add another portion.
      emptyNotePortion: "Add another portion of a meal you love below instead.",
      // The line under it when there is nothing left at all.
      emptyNoteNothing: "There's nothing else to choose from right now.",
    },
    // The sheet for a meal in the box, with how many and a swap at its foot.
    mealSheet: {
      // The sheet's name when the meal isn't known.
      fallbackTitle: "Meal",
      // The label read out for the close button.
      close: "Close",
      // The meal's name in the question when it isn't known.
      fallbackName: "This meal",
    },
    // The sheet with every meal in the box (variant A only).
    allMeals: {
      // The sheet's name.
      sheetTitle: "Your meals",
      // The label read out for the back button.
      back: "Back",
      // The label read out for the close button.
      close: "Close",
      // The heading at the top of the sheet.
      title: "Your meals",
      // The line under the heading.
      hint: "Swap, add or remove meals below.",
      // The button at the foot of the sheet.
      addMeal: "Add an extra meal",
    },
    // The foot of a meal's sheet: the swap button and the question before a meal is taken out.
    mealActions: {
      swap: "Swap",
      confirmTitle: "Are you sure?",
      // The button that takes the meal out.
      confirmRemove: "Remove",
      // The button that takes one portion out.
      confirmRemoveOne: "Remove one",
      cancel: "Cancel",
    },
    // The plus and minus on a meal or an add-on: the labels read out.
    quantityStepper: {
      less: "One less",
      // The label for the minus button when it takes the last one out.
      takeOut: "Take out of the box",
      more: "One more",
    },
    // The small message that slides in after a change to the box: what happened, then the meal, then an undo.
    toast: {
      // After a swap.
      mealSwapped: "Meal Swapped",
      // After a meal already in the box is added again from the sheet.
      portionAddedFromPicker: "Portion Added",
      // After a new meal is added.
      mealAdded: "Meal Added",
      // After a meal is taken out.
      mealRemoved: "Meal Removed",
      // After the count of a meal goes up.
      portionAdded: "Portion Added",
      // After the count of a meal goes down.
      portionRemoved: "Portion Removed",
      // After an add-on is added.
      addOnAdded: "Add-on Added",
      // After an add-on is taken out.
      addOnRemoved: "Add-on Removed",
      // The label read out for the undo button.
      undo: "Undo",
    },
    // The full-screen moment when the box reaches a bigger discount.
    tierCelebration: {
      eyebrow: "Discount unlocked",
      // The italic second line of the headline, under the percentage.
      titleEmphasis: "is now active",
      body: "Applied to every meal in your box.",
      // The label read out for the button.
      dismissLabel: "Dismiss",
      // The button that closes the moment.
      dismiss: "Continue",
    },
    images: {
      // The white circle with Eve in it, over the old layout's title.
      eve: "/img/eve-1.svg",
      // The four photographs drifting past under the hero, by goal.
      profilePhotos: {
        protein: [
          "/hero/fitness01.png",
          "/hero/fitness02.png",
          "/hero/fitness03.png",
          "/hero/fitness04.png",
        ],
        portions: [
          "/hero/PerfectPortionsHero-01.png",
          "/hero/PerfectPortionsHero-02.png",
          "/hero/PerfectPortionsHero-03.png",
          "/hero/PerfectPortionsHero-04.png",
        ],
        postpartum: [
          "/hero/PostPartumHero-01.png",
          "/hero/PostPartumHero-02.png",
          "/hero/PostPartumHero-03.png",
          "/hero/PostPartumHero-04.png",
        ],
        better: [
          "/img/bb1.jpg",
          "/img/bb2.jpg",
          "/img/bb3.jpg",
          "/img/bb4.jpg",
        ],
        gut: [
          "/img/bb1.jpg",
          "/img/bb2.jpg",
          "/img/bb3.jpg",
          "/img/bb4.jpg",
        ],
      },
      // The photograph in the "Real food" block on a phone.
      contentSection: "/img/dinner-sorted.png",
      // The photograph in the "Real food" block on a wide screen.
      contentSectionWide: "/img/dinner-sorted.png",
      // The still frame of the ingredients video.
      ingredients: "/img/ingredients.png",
      // The experts' photographs, in the order of the experts.
      experts: [
        "/img/expert-christin.png",
        "/img/expert-felicitas.png",
        "/img/expert-lisa.png",
      ],
    },
  },
  // The routine and recommendation content the results page tells (hero headline, principles, facts, briefs).
  /**
   * Copy for the results page's story: the hero headline, the routine and its sources, the allergen words, add-on
   * reasons and the recipe sheet. Read as COPY.story.<key>.
   */
  story: {
    // Results hero: the headline sentence built from their answers, set apart on white chips
    heroHeadline: {
      // Who the meals are for, after "Meals for "
      household: {
        me: "one",
        partner: "you and your partner",
        family: "your family",
        room: "you and your housemates",
      },
      // What they are doing, by goal then by follow-up answer; "default" is the goal's phrase when the follow-up has none
      goalDoing: {
        protein: {
          muscle: "building muscle",
          lean: "staying lean",
          energy: "keeping your energy up",
          full: "staying full for longer",
          meatless: "getting protein without meat",
          default: "fuelling your training",
        },
        portions: {
          steady: "keeping things steady",
          few: "losing a few kilos",
          lots: "losing weight steadily",
          default: "eating lighter",
        },
        postpartum: { default: "eating well as a new parent" },
        better: { default: "eating more balanced" },
        gut: { default: "looking after your gut" },
      },
      // The same phrases starting a sentence, in the headline angles reference page
      goalDoingSentence: {
        protein: {
          muscle: "Building muscle",
          lean: "Staying lean",
          energy: "Keeping your energy up",
          full: "Staying full for longer",
          meatless: "Getting protein without meat",
          default: "Fuelling your training",
        },
        portions: {
          steady: "Keeping things steady",
          few: "Losing a few kilos",
          lots: "Losing weight steadily",
          default: "Eating lighter",
        },
        postpartum: { default: "Eating well as a new parent" },
        better: { default: "Eating more balanced" },
        gut: { default: "Looking after your gut" },
      },
      // Their week, as when it happens
      weekWhen: {
        work: "through busy weeks",
        training: "around your training",
        family: "around family time",
        friends: "between nights out",
      },
      // What they look for
      watchMore: {
        protein: "more protein",
        fibre: "more fibre",
        portions: "right-sized portions",
        sugar: "less sugar",
      },
      // What the meals help them do, after "Made to help you "
      goalDo: {
        protein: {
          muscle: "build muscle",
          lean: "stay lean",
          energy: "keep your energy up",
          full: "stay full for longer",
          meatless: "get your protein without meat",
          default: "fuel your training",
        },
        portions: {
          steady: "keep things steady",
          few: "lose a few kilos",
          lots: "lose weight steadily",
          default: "eat lighter",
        },
        postpartum: { default: "eat well as a new parent" },
        better: { default: "eat more balanced" },
        gut: { default: "look after your gut" },
      },
      // What gets in their way, as what they get to skip, after "without "
      challengeWithout: {
        time: "finding the time to cook",
        decide: "deciding what's for dinner",
        balance: "planning every meal",
        waste: "wasting food",
        cooking: "cooking a thing",
        budget: "the takeaway bill",
      },
      // How spicy they like it, as the phrase in the headline
      spiceIs: {
        not: "not spicy",
        ok: "not too spicy",
        medium: "a little spicy",
        very: "properly spicy",
      },
      // How spicy they like it, as the word before "meals" in the headline angles reference page
      spiceMeals: {
        not: "Mild",
        ok: "Gently spiced",
        medium: "A little spicy",
        very: "Properly spicy",
      },
      // A cuisine the engine names differently from the page
      cuisineNames: {
        latinAmerican: "Latin",
      },
      // The headline constructs switched in the review harness
      angleOptions: {
        identity: "Identity + goal + nutrition",
        challenge: "Goal + challenge",
        food: "Identity + food",
      },
      // The five headline angles on the Heroes reference page, in order
      referenceAngles: [
        "1 · Goal + challenge — the problem, solved (live on A)",
        "2 · Goal + week — it fits your life",
        "3 · Goal + taste — food first",
        "4 · Goal + challenge + taste — the full promise",
        "5 · Household + goal — calm and factual",
      ],
    },

    // Results hero: the three numbers under the headline
    heroNumbers: {
      // The label under each nutrition number
      nutrientLabels: {
        prot: "Ø Protein",
        fib: "Ø Fibre",
        sugar: "Ø Sugar",
        kcal: "Ø kcal",
      },
      meals: "meals",
      // How hot the box is overall, mild to hot
      heatLevels: ["Mostly mild", "A little heat", "Plenty of heat"],
      plantBased: "plant-based",
    },

    // Their food preferences as keywords, in the sheet that sums up their answers
    tasteKeywords: {
      spice: {
        not: "Not spicy",
        ok: "A little spice",
        medium: "Medium spicy",
        very: "Very spicy",
      },
      watch: {
        protein: "More protein",
        fibre: "More fibre",
        portions: "Right-sized portions",
        sugar: "Less sugar",
      },
      // Before each allergen they avoid
      noAllergen: "No",
    },

    // The taste sentence: "Meals for you and your partner that are a little spicy, leaning Italian & Indian with low sugar and high fibre."
    tasteHeadline: {
      spice: {
        no: "mild 🌿",
        can: "a little spicy 🌶️",
        medium: "medium spicy 🌶️",
        very: "very spicy 🌶️",
      },
      // Who the meals are for, when it is more than them
      household: {
        partner: "you and your partner",
        family: "your family",
        roommates: "you and your housemates",
      },
      cuisines: {
        asian: "Asian",
        indian: "Indian",
        italian: "Italian",
        german: "German",
        latin: "Latin",
      },
      watch: {
        protein: "high protein 🧬",
        fibre: "high fibre 🫛",
        sugar: "low sugar 🍬",
        plants: "more plants 🥬",
      },
      // When they chose more than two cuisines
      diverseCuisines: "diverse cuisines 🍽️",
    },

    // Recommendation section: the heading, one per goal, and one per follow-up answer where the goal has one
    routineRecommendation: {
      byGoal: {
        gut: "What your gut needs to work better, every single day",
        fitness: "What your body needs to fuel your training and look after your muscles",
        lose: "What your body needs to lose weight steadily",
        baby: "What your body needs to recover and keep up with a newborn",
        easy: "What your body needs to run on steady energy, all week",
      },
      // The fitness follow-ups each change what the training is for
      byFitnessReason: {
        muscle: "What your body needs to build and maintain muscle",
        lean: "What your body needs to stay lean and healthy",
        energy: "What your body needs to keep your energy up, all day",
        full: "What your body needs to stay full for longer",
        meatless: "What your body needs to get enough protein without meat",
      },
      // So do the weight ones; the doctor's advice keeps the goal's heading
      byWeightReason: {
        steady: "What your body needs to keep steady and feel comfortable",
        few: "What your body needs to lose a few kilos, steadily",
        lots: "What your body needs to lose weight, steadily",
      },
    },

    // Recommendation section: what the meals were picked to do
    routinePicked: {
      // Starts the sentence the phrase below finishes
      intro: "We picked your meals to",
      byGoal: {
        gut: "help your gut thrive",
        fitness: "fuel your training",
        lose: "help you lose weight steadily",
        baby: "support you after birth",
        easy: "help you feel your best",
      },
      byFitnessReason: {
        muscle: "help you build muscle",
        lean: "help you stay lean",
        energy: "keep your energy steady",
        full: "keep you full for longer",
        meatless: "get you enough protein without meat",
      },
    },

    // Recommendation section: the rules we picked their meals by, per goal, with the story's title and opening paragraph
    routinePrinciples: {
      gut: {
        storyTitle: "The science behind your routine",
        storyIntro: "Your gut is home to trillions of bacteria, and what you eat shapes which ones thrive. The research points to three things that matter most.",
        principles: {
          fibre: {
            did: "Prioritised meals with 12 g+ fibre",
            headline: "Fibre to feed your gut bacteria",
            title: "Fibre to feed your gut bacteria",
            label: "12 g+ fibre",
            short: "Gut bacteria ferment fibre into fatty acids your body burns for about 2 kcal per gram.",
            long: "Fibre is the part of plants your small intestine can’t digest. In the large intestine, bacteria ferment some of it into short-chain fatty acids, which your body can use as fuel, worth about 2 kcal per gram [[dge-energy]]. The DGE recommends at least 30 g a day, which works out at 14.6 g per 1,000 kcal [[dge-fibre]]. EFSA considers 25 g adequate for normal bowel function [[efsa-fibre]].",
            why: "Fibre is the part of plants your small intestine can’t digest. In the large intestine, bacteria ferment some of it into short-chain fatty acids, which your body can use as fuel, worth about 2 kcal per gram [[dge-energy]].",
            facts: "The DGE recommends at least 30 g a day, which works out at 14.6 g per 1,000 kcal [[dge-fibre]]. EFSA considers 25 g adequate for normal bowel function [[efsa-fibre]].",
            more: "In Germany, average intake is 18 g a day for women and 19 g for men [[dge-fibre]].",
            inPlan: "We aimed for 12 g or more of fibre in your meals.",
          },
          protein: {
            did: "Prioritised meals with 15 g+ protein",
            headline: "Protein to build your digestive enzymes",
            title: "Protein to build your digestive enzymes",
            label: "15 g+ protein",
            short: "Your digestive enzymes are proteins too, built from the protein you eat.",
            long: "Protein supplies the amino acids your body builds its own proteins from: enzymes, hormones and immune proteins among them [[dge-protein]]. Your digestive enzymes are proteins too. The DGE’s recommended intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]], and EFSA’s reference intake is 0.83 g [[efsa-protein]].",
            why: "Protein supplies the amino acids your body builds its own proteins from: enzymes, hormones and immune proteins among them [[dge-protein]]. Your digestive enzymes are proteins too.",
            facts: "The DGE’s recommended intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]], and EFSA’s reference intake is 0.83 g [[efsa-protein]].",
            inPlan: "We aimed for 15 g or more of protein in your meals.",
          },
          taste: {
            did: "Matched your spice level and cuisines",
            headline: "Matched to your spice level and cuisines",
            title: "Spice and cuisines you actually like",
            label: "Your taste",
            short: "The best plan is the one you keep eating, so your taste counts alongside nutrition.",
            long: "The best plan for your gut is the one you keep eating, so we matched your meals to the spice level and cuisines you told us you like, as well as to what your gut needs.",
            why: "The best plan for your gut is the one you keep eating, so we matched your meals to the spice level and cuisines you told us you like, as well as to what your gut needs.",
            facts: "",
            inPlan: "We matched your meals to the spice level and cuisines you chose.",
          },
          variedFibre: {
            did: "Prioritised 12 g+ fibre from varied foods",
            headline: "Fibre from more than one kind of food",
            title: "Fibre from more than one kind of food",
            label: "12 g+ fibre",
            short: "Inulin is fully fermented by gut bacteria, while psyllium and cellulose barely are.",
            long: "Not all fibre behaves the same in your gut. Inulin is fermented completely by gut bacteria, while psyllium and cellulose barely at all, so the effects of fibre differ by source [[dge-fibre]]. The DGE recommends at least 30 g a day, which works out at 14.6 g per 1,000 kcal [[dge-fibre]].",
            why: "Not all fibre behaves the same in your gut. Inulin is fermented completely by gut bacteria, while psyllium and cellulose barely at all, so the effects of fibre differ by source [[dge-fibre]].",
            facts: "The DGE recommends at least 30 g of fibre a day, which works out at 14.6 g per 1,000 kcal [[dge-fibre]].",
            inPlan: "We aimed for 12 g or more of fibre in your meals.",
          },
        },
      },
      fitness: {
        storyTitle: "The science behind your routine",
        storyIntro: "Training puts muscle under stress, and protein is what helps it grow and be maintained. How much you eat across the day decides how well that works.",
        principles: {
          protein: {
            did: "Prioritised meals with 20 g+ protein",
            headline: "Protein to keep and build muscle",
            title: "Protein to keep and build muscle",
            label: "20 g+ protein",
            short: "Training five hours a week or more lifts protein needs from 0.8 g per kg to 1–2 g.",
            long: "For most adults the recommended protein intake is 0.8 g per kg of body weight a day. For people training five hours a week or more, the DGE cites a flexible 1.2–2.0 g per kg, depending on sport and goal. It suggests getting protein as part of meals through the day, not as supplements [[dge-protein]]. EFSA’s reference intake for adults is 0.83 g per kg [[efsa-protein]].",
            why: "For most adults the recommended protein intake is 0.8 g per kg of body weight a day. For people training five hours a week or more, the DGE cites a flexible 1.2–2.0 g per kg, depending on sport and goal. It suggests getting protein as part of meals through the day, not as supplements [[dge-protein]].",
            facts: "EFSA’s reference intake for adults is 0.83 g per kg [[efsa-protein]].",
            more: "For recreational exercise, four to five 30-minute sessions a week, the DGE says 0.8 g per kg is enough [[dge-protein]].",
            inPlan: "We aimed for 20 g or more of protein in your meals.",
          },
          bestRated: {
            did: "Prioritised our best-rated meals",
            headline: "Our best-rated meals first",
            title: "Our best-rated meals first",
            label: "Best rated",
            short: "Getting enough protein takes weeks of eating it, so it helps to enjoy the meals.",
            long: "Getting enough protein is something you do week after week, not once. It’s easier to keep up when you look forward to the meals, so among those that fit your goal we put the best-rated first.",
            why: "Getting enough protein is something you do week after week, not once. It’s easier to keep up when you look forward to the meals, so among those that fit your goal we put the best-rated first.",
            facts: "",
            inPlan: "Among meals that fit your goal, the ones our customers rate highest come first.",
          },
          fibre: {
            did: "Prioritised meals with 8 g+ fibre",
            headline: "Fibre in proportion to what you eat",
            title: "Fibre in proportion to what you eat",
            label: "8 g+ fibre",
            short: "At 500 kcal a meal, 8 g of fibre sits just above the DGE’s 14.6 g per 1,000 kcal.",
            long: "Fibre affects how quickly food moves through your gut, how full you feel and how your body absorbs nutrients [[dge-fibre]]. The DGE sets its target by density, at least 14.6 g per 1,000 kcal, so a 500 kcal meal needs about 7 g to keep pace [[dge-fibre]]. The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            why: "Fibre affects how quickly food moves through your gut, how full you feel and how your body absorbs nutrients [[dge-fibre]]. The DGE sets its target by density, at least 14.6 g per 1,000 kcal, so a 500 kcal meal needs about 7 g to keep pace [[dge-fibre]].",
            facts: "The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            more: "In Germany, average intake is 18 g a day for women and 19 g for men [[dge-fibre]].",
            inPlan: "We aimed for 8 g or more of fibre in your meals.",
          },
          energy: {
            did: "Enough energy",
            headline: "Enough energy to train on",
            title: "Enough energy to train on",
            label: "Energy",
            short: "Four to five workouts a week lift a desk-job day from about 1,800 to 2,200 kcal.",
            long: "Training raises how much energy you use: the DGE adds 0.3 to the activity level for people who exercise four to five times a week for 30–60 minutes [[dge-energy]]. In the DGE’s worked examples for a 40-year-old woman, a desk job comes to about 1,800 kcal a day, and four to five workouts a week take it to about 2,200 [[dge-energy]].",
            why: "Training raises how much energy you use: the DGE adds 0.3 to the activity level for people who exercise four to five times a week for 30–60 minutes [[dge-energy]].",
            facts: "In the DGE’s worked examples for a 40-year-old woman, a desk job comes to about 1,800 kcal a day, and four to five workouts a week take it to about 2,200 [[dge-energy]].",
            inPlan: "Every meal is labelled with its calories.",
            statLabel: "kcal per meal, on average",
          },
        },
      },
      lose: {
        storyTitle: "The science behind your routine",
        storyIntro: "Losing weight comes down to eating a little less energy than you use, consistently. The hard part is doing that without feeling hungry.",
        principles: {
          calories: {
            did: "Prioritised meals under 520 kcal",
            headline: "Meals small enough for a steady deficit",
            title: "Meals small enough for a steady deficit",
            label: "Under 520 kcal",
            short: "A meal under 520 kcal is about a quarter of a 1,800–2,300 kcal day.",
            long: "Weight comes down to energy in against energy out, which is why the DGE’s energy guidelines aim at a balanced intake [[dge-energy]]. In its worked examples for a 40-year-old with a desk job, a day comes to about 1,800 kcal for a woman and 2,300 for a man [[dge-energy]]. Digesting and absorbing food uses about 10% of the energy you spend in a day [[dge-energy]].",
            why: "Weight comes down to energy in against energy out, which is why the DGE’s energy guidelines aim at a balanced intake [[dge-energy]]. In its worked examples for a 40-year-old with a desk job, a day comes to about 1,800 kcal for a woman and 2,300 for a man [[dge-energy]].",
            facts: "Digesting and absorbing food uses about 10% of the energy you spend in a day [[dge-energy]].",
            more: "Every meal is portioned and labelled, so you can see exactly what you’re eating.",
            inPlan: "We aimed for meals under 520 kcal, and each one is labelled.",
            statLabel: "kcal per meal, on average",
          },
          protein: {
            did: "Prioritised meals with 20 g+ protein",
            headline: "Protein that keeps you fuller for longer",
            title: "Protein that keeps you fuller for longer",
            label: "20 g+ protein",
            short: "Protein takes more energy to digest than fat and is linked to staying fuller longer.",
            long: "A higher protein intake is linked to stronger satiety [[dge-protein]], and processing food uses energy, more for protein than for fat. Digestion and absorption together use about a tenth of your daily energy [[dge-energy]]. The DGE’s recommended intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]], and EFSA’s reference intake is 0.83 g [[efsa-protein]].",
            why: "A higher protein intake is linked to stronger satiety [[dge-protein]], and processing food uses energy, more for protein than for fat. Digestion and absorption together use about a tenth of your daily energy [[dge-energy]].",
            facts: "The DGE’s recommended intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]], and EFSA’s reference intake is 0.83 g [[efsa-protein]].",
            inPlan: "We aimed for 20 g or more of protein in your meals.",
          },
          fibre: {
            did: "Prioritised meals with 8 g+ fibre",
            headline: "Fibre to help you feel full",
            title: "Fibre to help you feel full",
            label: "8 g+ fibre",
            short: "Fibre gives about 2 kcal per gram, half of other carbs, and affects how full you feel.",
            long: "Fibre has an effect on how full you feel, and how much depends on the type of fibre [[dge-fibre]]. It also carries about 2 kcal per gram, half the 4 kcal of other carbohydrates, because only part of it is fermented into usable energy [[dge-energy]]. The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            why: "Fibre has an effect on how full you feel, and how much depends on the type of fibre [[dge-fibre]]. It also carries about 2 kcal per gram, half the 4 kcal of other carbohydrates, because only part of it is fermented into usable energy [[dge-energy]].",
            facts: "The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            more: "In Germany, average intake is 18 g a day for women and 19 g for men [[dge-fibre]].",
            inPlan: "We aimed for 8 g or more of fibre in your meals.",
          },
          bestRated: {
            did: "Prioritised our best-rated meals",
            headline: "Our best-rated meals first",
            title: "Our best-rated meals first",
            label: "Best rated",
            short: "Eating a little less only lasts if the food is something you look forward to.",
            long: "Eating a little less only works if you can keep it up, and food you look forward to is much easier to keep eating. Among meals that fit your goal, we put the best-rated first.",
            why: "Eating a little less only works if you can keep it up, and food you look forward to is much easier to keep eating. Among meals that fit your goal, we put the best-rated first.",
            facts: "",
            inPlan: "Among meals under 520 kcal, the ones our customers rate highest come first.",
          },
        },
      },
      baby: {
        storyTitle: "The science behind your routine",
        storyIntro: "After birth, and especially while breastfeeding, your body needs more energy and protein than usual, at exactly the time when cooking is hardest.",
        principles: {
          protein: {
            did: "Prioritised meals with 20 g+ protein",
            headline: "More protein while you recover",
            title: "More protein while you recover",
            label: "20 g+ protein",
            short: "Breastfeeding raises your protein needs by about 20 g a day.",
            long: "If you’re breastfeeding, your body needs more protein than usual to make up for what goes into the milk. The DGE derives the extra from the protein content of breast milk and how efficiently the body uses dietary protein [[dge-protein]]. The DGE adds 15 to 23 g a day, about 1.2 g per kg in total [[dge-protein]], and EFSA adds 19 g a day in the first six months [[efsa-protein]].",
            why: "If you’re breastfeeding, your body needs more protein than usual to make up for what goes into the milk. The DGE derives the extra from the protein content of breast milk and how efficiently the body uses dietary protein [[dge-protein]].",
            facts: "The DGE adds 15 to 23 g a day, about 1.2 g per kg in total [[dge-protein]], and EFSA adds 19 g a day in the first six months [[efsa-protein]].",
            inPlan: "We aimed for 20 g or more of protein in your meals.",
          },
          fibre: {
            did: "Prioritised meals with 12 g+ fibre",
            headline: "Fibre to keep you full between meals",
            title: "Fibre to keep you full between meals",
            label: "12 g+ fibre",
            short: "Fibre affects how full you feel. The DGE recommends at least 30 g a day.",
            long: "Fibre affects how full you feel, how quickly food moves through your gut and how your body absorbs nutrients [[dge-fibre]]. The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            why: "Fibre affects how full you feel, how quickly food moves through your gut and how your body absorbs nutrients [[dge-fibre]].",
            facts: "The DGE recommends at least 30 g a day [[dge-fibre]], and EFSA considers 25 g adequate [[efsa-fibre]].",
            more: "In Germany, average intake is 18 g a day for women and 19 g for men [[dge-fibre]].",
            inPlan: "We aimed for 12 g or more of fibre in your meals.",
          },
          bestRated: {
            did: "Prioritised our best-rated meals",
            headline: "Our best-rated meals first",
            title: "Our best-rated meals first",
            label: "Best rated",
            short: "Eating well sticks when the food is something you look forward to.",
            long: "Your body needs regular, proper meals right now, and it’s easier to keep eating them when you enjoy them. Among meals that fit your needs, we put the best-rated first.",
            why: "Your body needs regular, proper meals right now, and it’s easier to keep eating them when you enjoy them. Among meals that fit your needs, we put the best-rated first.",
            facts: "",
            inPlan: "Among meals with 20 g+ protein and 12 g+ fibre, the ones our customers rate highest come first.",
          },
          energy: {
            did: "Enough energy",
            headline: "More energy than usual",
            title: "More energy than usual",
            label: "Energy",
            short: "Exclusive breastfeeding adds about 500 kcal a day for the first four to six months.",
            long: "Breastfeeding uses extra energy: the DGE raises its guide value by 500 kcal a day during the first four to six months of exclusive breastfeeding [[dge-energy]]. That is on top of the usual guide values, which depend on age, sex and activity [[dge-energy]].",
            why: "Breastfeeding uses extra energy: the DGE raises its guide value by 500 kcal a day during the first four to six months of exclusive breastfeeding [[dge-energy]].",
            facts: "That is on top of the usual guide values, which depend on age, sex and activity [[dge-energy]].",
            inPlan: "Every meal is labelled with its calories.",
            statLabel: "kcal per meal, on average",
          },
        },
      },
      easy: {
        storyTitle: "The science behind your routine",
        storyIntro: "A balanced meal has enough protein, slow carbohydrates and fibre, in the right amount.",
        principles: {
          balance: {
            did: "Prioritised 15 g+ protein with 45–80 g carbs",
            headline: "Carbs and protein in balance",
            title: "Carbs and protein in balance",
            label: "Balanced macros",
            short: "Carbs should make up 45–60% of daily energy. Balanced isn’t low-carb.",
            long: "A balanced plate pairs carbohydrate, your body’s main source of energy, with protein for its own tissues. EFSA’s reference range for carbohydrate is 45–60% of daily energy [[efsa-fibre]], so balanced doesn’t mean low-carb. The DGE’s recommended protein intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]].",
            why: "A balanced plate pairs carbohydrate, your body’s main source of energy, with protein for its own tissues. EFSA’s reference range for carbohydrate is 45–60% of daily energy [[efsa-fibre]], so balanced doesn’t mean low-carb.",
            facts: "The DGE’s recommended protein intake for adults under 65 is 0.8 g per kg of body weight a day [[dge-protein]].",
            inPlan: "We aimed for 15 g or more of protein with 45–80 g of carbohydrate in your meals.",
            statLabel: "meals with that balance",
          },
          fibre: {
            did: "Prioritised meals with 8 g+ fibre",
            headline: "Fibre where most of us fall short",
            title: "Fibre where most of us fall short",
            label: "8 g+ fibre",
            short: "The average German eats 18–19 g a day, well short of the DGE’s 30 g.",
            long: "Fibre affects how quickly food moves through your gut, how full you feel and how your body absorbs nutrients [[dge-fibre]]. In Germany, average intake is 18 g a day for women and 19 g for men, below the DGE’s 30 g [[dge-fibre]]. The DGE sets that 30 g as at least 14.6 g per 1,000 kcal [[dge-fibre]], and EFSA considers 25 g adequate for normal bowel function [[efsa-fibre]].",
            why: "Fibre affects how quickly food moves through your gut, how full you feel and how your body absorbs nutrients [[dge-fibre]]. In Germany, average intake is 18 g a day for women and 19 g for men, below the DGE’s 30 g [[dge-fibre]].",
            facts: "The DGE sets that 30 g as at least 14.6 g per 1,000 kcal [[dge-fibre]], and EFSA considers 25 g adequate for normal bowel function [[efsa-fibre]].",
            inPlan: "We aimed for 8 g or more of fibre in your meals.",
          },
          everyMeal: {
            did: "Balanced every meal",
            headline: "Every meal pulls its weight",
            title: "Every meal pulls its weight",
            label: "Every meal balanced",
            short: "Daily targets are only met if each meal contributes, so none is left to chance.",
            long: "The DGE and EFSA set their targets per day: carbohydrate at 45–60% of daily energy [[efsa-fibre]] and protein at 0.8 g per kg of body weight [[dge-protein]]. Reaching them depends on every meal contributing, not one. Three meals of 15 g or more of protein and 45–80 g of carbohydrate add up to at least 45 g of protein and 135–240 g of carbohydrate.",
            why: "The DGE and EFSA set their targets per day: carbohydrate at 45–60% of daily energy [[efsa-fibre]] and protein at 0.8 g per kg of body weight [[dge-protein]]. Reaching them depends on every meal contributing, not one.",
            facts: "Three meals of 15 g or more of protein and 45–80 g of carbohydrate add up to at least 45 g of protein and 135–240 g of carbohydrate.",
            inPlan: "Every meal we picked aims for 15 g or more of protein and 45–80 g of carbohydrate.",
            statLabel: "meals with that balance",
          },
        },
      },
    },

    // Recommendation section: the number from their own meals under each rule, and what it counts
    routineStats: {
      fibre: "fibre per meal, on average",
      protein: "protein per meal, on average",
      rating: "average review rating",
      cuisines: "cuisines in your plan",
    },

    // "Learn more" sheet under the recommendation
    factsSheet: {
      close: "Close",
      // Heading over the numbered list of references
      sources: "Sources",
    },

    // The full story sheet
    routineStory: {
      close: "Close",
      // Over the number from their own meals
      inYourRoutine: "In your routine",
    },

    // Review-only executions of the recommendation, in the order they are stacked
    routineBriefs: {
      highlights: {
        name: "C1 · Highlights",
        more: "Show more",
      },
      yourNumbers: {
        name: "C3 · Your numbers",
        link: "Why these numbers",
      },
      swipe: {
        name: "C5 · Swipe",
        link: "Read the full story",
      },
      ledger: {
        name: "C6 · Ledger",
      },
      tickedOff: {
        name: "C8 · Ticked off",
        link: "Read the full story",
      },
      numbered: {
        name: "C10 · Numbered",
      },
      leadWithOne: {
        name: "C11 · Lead with one",
        // Over the rule given the room
        label: "The one that matters most",
        link: "Read the full story",
      },
      tabs: {
        name: "C12 · Tabs",
        link: "Read the full story",
      },
    },

    // The references behind the [[id]] markers in the rules, as they are listed under "Sources"
    sourceReferences: {
      // Before the number, in the link's aria-label: "Source 2"
      sourceNumber: "Source",
      dgeFibre: "DGE (2021), Ausgewählte Fragen und Antworten zu Ballaststoffen",
      dgeProtein: "DGE (2021), Ausgewählte Fragen und Antworten zu Protein und unentbehrlichen Aminosäuren",
      dgeEnergy: "DGE (2015), Ausgewählte Fragen und Antworten zur Energiezufuhr",
      efsaFibre: "EFSA (2010), Scientific Opinion on Dietary Reference Values for carbohydrates and dietary fibre",
      efsaProtein: "EFSA (2012), Scientific Opinion on Dietary Reference Values for protein",
    },

    // Allergens, as the pages name them: the ones they avoid and the ones a meal contains
    allergenNames: {
      gluten: "gluten",
      soy: "soy",
      treeNuts: "tree nuts",
      peanuts: "peanuts",
      sesame: "sesame",
      mustard: "mustard",
      celery: "celery",
    },

    // Add-ons: why one is recommended, the answer that earned it or a plain fact about it
    addOnReasons: {
      askedForProtein: "You asked for more protein",
      askedForFibre: "You asked for more fibre",
      likesSpicy: "You like it spicy",
      extraProtein: "Extra protein for any meal",
      breakfastToGoWithMeals: "A breakfast to go with your meals",
      drinkableBreakfast: "Breakfast you can drink",
      lowSugar: "Under 2 g sugar per cube",
      snackBalls: "Snack balls for when you're out",
      sweetToShare: "Something sweet to share",
      sweetAfterDinner: "Something sweet after dinner",
    },

    // A dish's sheet: the four macro cells, the sections and the reviews
    recipeDetail: {
      macros: {
        protein: "Protein",
        fibre: "Fibre",
        carbs: "Carbs",
        kcal: "Kcal",
      },
      // Read out for the macro bar, which opens the nutrition table
      nutritionalValuesButton: "Nutritional values",
      bio: "Bio",
      ingredients: "Ingredients",
      fullIngredients: "Full ingredients:",
      readLess: "read less",
      readMore: "read more",
      nutritionalValues: "Nutritional Values",
      // Read out for the reviews section
      customerReviews: "Customer reviews",
      // After the number of reviews
      reviews: "reviews",
    },

    // A dish's sheet: its frame
    recipeSheet: {
      close: "Close",
      // The sheet's title until the dish has loaded
      fallbackTitle: "Recipe",
    },
  },
});
