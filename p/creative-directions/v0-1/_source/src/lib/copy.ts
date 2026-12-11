import { tagged } from "@/lib/studio-copy";

// Every line of words on the page, each written once, so a line is changed in one place and the studio can save an edit to it.
// TODO(lift): sample copy — replace with the copy from the CMS
export const COPY = tagged({
  hero: {
    headline_tagline: "23 g protein per meal.",
    subheadline: "Chef-crafted meals built on legumes, beans and whole grains. Delivered frozen, ready in under 10 minutes.",
    reviews_label: "Excellent",
    bullets: [
      "Ø 23 g plant protein per meal",
      "Ø 11 g fibre to keep you full",
      "Flexible plan: Skip or cancel anytime"
    ],
    ctaLabel: "Discover bundle"
  },
  below_hero_usp: {
    headline: "The easiest way to eat well.",
    subheadline: "Deciding, shopping, cooking – eating well is a daily job. every takes care of it, so you can enjoy protein-packed, delicious meals instead."
  },
  mealList: [
    {
      title: "Peas & Love"
    },
    {
      title: "Coco Curry Pasta"
    },
    {
      title: "Pasta Arrabbiata"
    },
    {
      title: "Naked Taco"
    },
    {
      title: "Brilliant Bolognese"
    },
    {
      title: "Peanut Noodles"
    },
    {
      title: "Creamy Paprika Pasta"
    },
    {
      title: "Creamy Fricassée"
    },
    {
      title: "Lemongrass Thai Ragout"
    },
    {
      title: "Paprika Thai Ragout"
    },
    {
      title: "Lemon Zucchini Gnocchi"
    },
    {
      title: "Sesame Fried Rice"
    },
    {
      title: "Green Forest Bowl"
    },
    {
      title: "Dal Delight"
    },
    {
      title: "Paella Del Sol"
    },
    {
      title: "Red Pesto Gnocchi"
    }
  ],
  bundle: {
    kicker: "MADE FOR ACTIVE DAYS",
    name: "Protein",
    headline: {
      lead: "The Protein ",
      italic: "Bundle"
    },
    subheadline: "High-protein eating usually means two things: the same three meals on repeat or another shake. This bundle is neither. From hearty curries to creamy pasta: our most protein-packed dishes, built to keep you full with protein and fibre in every meal.",
    boxHeadline: {
      lead: "Choose your ",
      italic: "box size"
    }
  },
  boxes: [
    {
      label: "Start your routine"
    },
    {
      label: "Build your habit",
      badge: "POPULAR"
    },
    {
      label: "Make it your lifestyle"
    }
  ],
  sticky: {
    label: "Add to cart",
    footnote: "from 5,43€ / meal · Skip or cancel anytime"
  },
  reviews: {
    headline: "Over 200,000 happy customers",
    reviews: [
      {
        name: "Gabriela Bossard",
        title: "CONVENIENCE"
      },
      {
        name: "Mala",
        title: "TAG"
      },
      {
        name: "Name, City",
        title: "TAG"
      },
      {
        name: "Name, City ",
        title: "TAG"
      }
    ]
  },
  routine: {
    eyebrow: "YOUR ROUTINE",
    headline: {
      lead: "Every detail. ",
      italic: "Thought through."
    },
    pillars: [
      {
        title: "30 plants a week.",
        body: "The easy way to add more variety to your plate."
      },
      {
        title: "Frozen within hours of harvest.",
        body: "To preserve the highest amount of nutrients."
      },
      {
        title: "Delivered to your door.",
        body: "No shopping, no carrying."
      },
      {
        title: "Ready under 10 minutes.",
        body: "From freezer to table. No prep, no planning."
      }
    ]
  },
  ingredients: {
    eyebrow: "INGREDIENTS",
    headline: {
      lead: "Can frozen food ",
      italic: "really be fresh?"
    },
    body: "Vegetables can lose up to 90% of their vitamins within days of harvest. Ours are flash-frozen within hours – locking in the vitamins, minerals and macros your body actually needs. Nothing artificial, no preservatives.",
    note: "It's 30°C+ — your food still arrives frozen.",
    experts: {
      title: "Approved and recommended by experts",
      experts: [
        {
          name: "Christin Price-Gewiehs",
          credentials: "Health Coach, Sports Scientist & Nutritionist",
          quote: "As a health coach, sports scientist, and nutritionist, I have been working with people who want to optimally support their bodies which includes practical, high-quality, and honest nutrition. As every is made from the best ingredients and provide wholesome satiety, it is the ideal solution for anyone who wants to eat quickly, healthily, and mindfully – without compromises."
        },
        {
          name: "Felicitas Döring",
          credentials: "Mom & Certified Pilates",
          quote: "The meals from Every taste incredibly delicious—and for me, as a Pilates trainer and mom, they’re perfect because I can prepare a super healthy, nutrient-rich, high-protein meal in just a few minutes without having to think about it. Truly the best thing that could have happened for my everyday life."
        },
        {
          name: "Lisa & Sebastian Vavra",
          credentials: "MSc Psychologists",
          quote: "As nutrition psychologists who stand for stress-free, mindful self-care, we value Every Foods as a genuine everyday aid. Warm, nutrient-rich, uncomplicated and fully aligned with our body peace philosophy."
        }
      ]
    }
  },
  featured_by: {
    headline: "Curious to try? You can also find us here!"
  },
  faq: {
    eyebrow: "COMMON QUESTIONS",
    headline: {
      lead: "Everything you ",
      italic: "want to know"
    },
    items: [
      {
        question: "Is the protein content enough to support my goals?",
        answer: "Each meal contains 26g of protein from whole-food sources. Whether that covers your full daily needs depends on factors like body weight, activity level and how many meals you eat throughout the day."
      },
      {
        question: "Do I still need protein shakes or supplements?",
        answer: "That depends on your body weight, activity level and individual protein target. A useful starting point: most guidelines recommend around 0.8–1.6 g of protein per kg of body weight per day. Each meal in this bundle provides 26 g – a meaningful contribution, but whether it covers your full daily needs depends on how many meals you have and what else you eat throughout the day."
      },
      {
        question: "Can I swap meals?",
        answer: "Yes. From your second order onwards, you can adjust your selection directly in your account. For your first box, we've curated a selection of our best meals, based on protein and fibre content."
      },
      {
        question: "How does the subscription work?",
        answer: "Simply choose your box size, select your meals and pick your preferred delivery date and frequency. Your box will arrive at your door, ready to enjoy. Our subscription is fully flexible, so you can update your box size, swap meals, adjust your delivery schedule, skip a box or cancel anytime – all to fit your routine."
      },
      {
        question: "How many meals can I store in my freezer?",
        answer: "Even a small freezer usually fits around 12 meals easily. The packaging is compact and stackable, so you can keep meals ready without needing extra space. You can also keep meals in the fridge for 1–2 days before eating."
      }
    ]
  },
  global_subscribe_section: {
    strapline: "DON’T MISS A BITE",
    title: {
      lead: "Good food. ",
      italic: "Every day."
    },
    subtitle: "Be the first to hear about new dishes, seasonal recipes and limited bundles. Straight to your inbox. No spam. Unsubscribe anytime.",
    email_input_field: "Your email address...",
    email_submit_button: "Subscribe",
    footnote: "No spam, ever. Unsubscribe with one click at any time."
  },
  variant2: {
    hero: {
      headline_tagline: "23 g protein per meal.",
      subheadline: "Chef-crafted meals built on legumes, beans and whole grains. Delivered frozen, ready in under 10 minutes.",
      reviews_label: "Excellent",
      bullets: [
        "Ø 23 g plant protein per meal",
        "Ø 11 g fibre to keep you full",
        "Flexible plan: Skip or cancel anytime"
      ],
      ctaLabel: "Discover bundle"
    },
    below_hero_usp: {
      headline: "The easiest way to eat well.",
      subheadline: "Deciding, shopping, cooking – eating well is a daily job. every takes care of it, so you can enjoy protein-packed, delicious meals instead."
    },
    mealList: [
      {
        title: "Peas & Love"
      },
      {
        title: "Coco Curry Pasta"
      },
      {
        title: "Pasta Arrabbiata"
      },
      {
        title: "Naked Taco"
      },
      {
        title: "Brilliant Bolognese"
      },
      {
        title: "Peanut Noodles"
      },
      {
        title: "Creamy Paprika Pasta"
      },
      {
        title: "Creamy Fricassée"
      },
      {
        title: "Lemongrass Thai Ragout"
      },
      {
        title: "Paprika Thai Ragout"
      },
      {
        title: "Lemon Zucchini Gnocchi"
      },
      {
        title: "Sesame Fried Rice"
      },
      {
        title: "Green Forest Bowl"
      },
      {
        title: "Dal Delight"
      },
      {
        title: "Paella Del Sol"
      },
      {
        title: "Red Pesto Gnocchi"
      }
    ],
    bundle: {
      kicker: "MADE FOR ACTIVE DAYS",
      name: "Protein",
      headline: {
        lead: "The Protein ",
        italic: "Bundle"
      },
      subheadline: "High-protein eating usually means two things: the same three meals on repeat or another shake. This bundle is neither. From hearty curries to creamy pasta: our most protein-packed dishes, built to keep you full with protein and fibre in every meal.",
      boxHeadline: {
        lead: "Choose your ",
        italic: "box size"
      }
    },
    boxes: [
      {
        label: "Start your routine"
      },
      {
        label: "Build your habit",
        badge: "POPULAR"
      },
      {
        label: "Make it your lifestyle"
      }
    ],
    sticky: {
      label: "Add to cart",
      footnote: "from 5,43€ / meal · Skip or cancel anytime"
    },
    reviews: {
      headline: "Over 200,000 happy customers",
      reviews: [
        {
          name: "Gabriela Bossard",
          title: "CONVENIENCE"
        },
        {
          name: "Mala",
          title: "TAG"
        },
        {
          name: "Name, City",
          title: "TAG"
        },
        {
          name: "Name, City ",
          title: "TAG"
        }
      ]
    },
    routine: {
      eyebrow: "YOUR ROUTINE",
      headline: {
        lead: "Every detail. ",
        italic: "Thought through."
      },
      pillars: [
        {
          title: "30 plants a week.",
          body: "The easy way to add more variety to your plate."
        },
        {
          title: "Frozen within hours of harvest.",
          body: "To preserve the highest amount of nutrients."
        },
        {
          title: "Delivered to your door.",
          body: "No shopping, no carrying."
        },
        {
          title: "Ready under 10 minutes.",
          body: "From freezer to table. No prep, no planning."
        }
      ]
    },
    ingredients: {
      eyebrow: "INGREDIENTS",
      headline: {
        lead: "Can frozen food ",
        italic: "really be fresh?"
      },
      body: "Vegetables can lose up to 90% of their vitamins within days of harvest. Ours are flash-frozen within hours – locking in the vitamins, minerals and macros your body actually needs. Nothing artificial, no preservatives.",
      note: "It's 30°C+ — your food still arrives frozen.",
      experts: {
        title: "Approved and recommended by experts",
        experts: [
          {
            name: "Christin Price-Gewiehs",
            credentials: "Health Coach, Sports Scientist & Nutritionist",
            quote: "As a health coach, sports scientist, and nutritionist, I have been working with people who want to optimally support their bodies which includes practical, high-quality, and honest nutrition. As every is made from the best ingredients and provide wholesome satiety, it is the ideal solution for anyone who wants to eat quickly, healthily, and mindfully – without compromises."
          },
          {
            name: "Felicitas Döring",
            credentials: "Mom & Certified Pilates",
            quote: "The meals from Every taste incredibly delicious—and for me, as a Pilates trainer and mom, they’re perfect because I can prepare a super healthy, nutrient-rich, high-protein meal in just a few minutes without having to think about it. Truly the best thing that could have happened for my everyday life."
          },
          {
            name: "Lisa & Sebastian Vavra",
            credentials: "MSc Psychologists",
            quote: "As nutrition psychologists who stand for stress-free, mindful self-care, we value Every Foods as a genuine everyday aid. Warm, nutrient-rich, uncomplicated and fully aligned with our body peace philosophy."
          }
        ]
      }
    },
    featured_by: {
      headline: "Curious to try? You can also find us here!"
    },
    faq: {
      eyebrow: "COMMON QUESTIONS",
      headline: {
        lead: "Everything you ",
        italic: "want to know"
      },
      items: [
        {
          question: "Is the protein content enough to support my goals?",
          answer: "Each meal contains 26g of protein from whole-food sources. Whether that covers your full daily needs depends on factors like body weight, activity level and how many meals you eat throughout the day."
        },
        {
          question: "Do I still need protein shakes or supplements?",
          answer: "That depends on your body weight, activity level and individual protein target. A useful starting point: most guidelines recommend around 0.8–1.6 g of protein per kg of body weight per day. Each meal in this bundle provides 26 g – a meaningful contribution, but whether it covers your full daily needs depends on how many meals you have and what else you eat throughout the day."
        },
        {
          question: "Can I swap meals?",
          answer: "Yes. From your second order onwards, you can adjust your selection directly in your account. For your first box, we've curated a selection of our best meals, based on protein and fibre content."
        },
        {
          question: "How does the subscription work?",
          answer: "Simply choose your box size, select your meals and pick your preferred delivery date and frequency. Your box will arrive at your door, ready to enjoy. Our subscription is fully flexible, so you can update your box size, swap meals, adjust your delivery schedule, skip a box or cancel anytime – all to fit your routine."
        },
        {
          question: "How many meals can I store in my freezer?",
          answer: "Even a small freezer usually fits around 12 meals easily. The packaging is compact and stackable, so you can keep meals ready without needing extra space. You can also keep meals in the fridge for 1–2 days before eating."
        }
      ]
    },
    global_subscribe_section: {
      strapline: "DON’T MISS A BITE",
      title: {
        lead: "Good food. ",
        italic: "Every day."
      },
      subtitle: "Be the first to hear about new dishes, seasonal recipes and limited bundles. Straight to your inbox. No spam. Unsubscribe anytime.",
      email_input_field: "Your email address...",
      email_submit_button: "Subscribe",
      footnote: "No spam, ever. Unsubscribe with one click at any time."
    },
    // Every image address on the page. A picture replaced in the studio is saved here, as a file in public/img/uploads/.
    images: {
      hero: {
        image: "/img/lp/hero-mobile.png",
        desktopImage: "https://a.storyblok.com/f/291086118523370/2944x1344/808791ae9a/protein-hero-desktop.png"
      },
      foundation: {
        image: "/img/lp/foundation.png"
      },
      routine: {
        slides: [
          "/img/lp/routine-1.png",
          "/img/lp/routine-2.png",
          "/img/lp/routine-3.png",
          "/img/lp/routine-4.png"
        ],
        pillars: [
          {
            icon: "/img/lp/pillar-1.svg"
          },
          {
            icon: "/img/lp/pillar-2.svg"
          },
          {
            icon: "/img/lp/pillar-3.svg"
          },
          {
            icon: "/img/lp/pillar-4.svg"
          }
        ]
      },
      ingredients: {
        image: "/img/lp/ingredients.png",
        experts: {
          experts: [
            {
              image: "/img/lp/expert-christin.png"
            },
            {
              image: "/img/lp/expert-felicitas.png"
            },
            {
              image: "/img/lp/expert-lisa.png"
            }
          ]
        }
      },
      retailers: {
        logos: [
          {
            src: "/img/lp/rewe.png"
          },
          {
            src: "/img/lp/wolt.png"
          },
          {
            src: "/img/lp/picnic.png"
          },
          {
            src: "/img/lp/knuspr.png"
          },
          {
            src: "/img/lp/crisp.png"
          }
        ]
      }
    },
  },
  variant3: {
    hero: {
      headline_tagline: "23 g protein per meal.",
      subheadline: "Chef-crafted meals built on legumes, beans and whole grains. Delivered frozen, ready in under 10 minutes.",
      reviews_label: "Excellent",
      bullets: [
        "Ø 23 g plant protein per meal",
        "Ø 11 g fibre to keep you full",
        "Flexible plan: Skip or cancel anytime"
      ],
      ctaLabel: "Discover bundle"
    },
    below_hero_usp: {
      headline: "The easiest way to eat well.",
      subheadline: "Deciding, shopping, cooking – eating well is a daily job. every takes care of it, so you can enjoy protein-packed, delicious meals instead."
    },
    mealList: [
      {
        title: "Peas & Love"
      },
      {
        title: "Coco Curry Pasta"
      },
      {
        title: "Pasta Arrabbiata"
      },
      {
        title: "Naked Taco"
      },
      {
        title: "Brilliant Bolognese"
      },
      {
        title: "Peanut Noodles"
      },
      {
        title: "Creamy Paprika Pasta"
      },
      {
        title: "Creamy Fricassée"
      },
      {
        title: "Lemongrass Thai Ragout"
      },
      {
        title: "Paprika Thai Ragout"
      },
      {
        title: "Lemon Zucchini Gnocchi"
      },
      {
        title: "Sesame Fried Rice"
      },
      {
        title: "Green Forest Bowl"
      },
      {
        title: "Dal Delight"
      },
      {
        title: "Paella Del Sol"
      },
      {
        title: "Red Pesto Gnocchi"
      }
    ],
    bundle: {
      kicker: "MADE FOR ACTIVE DAYS",
      name: "Protein",
      headline: {
        lead: "The Protein ",
        italic: "Bundle"
      },
      subheadline: "High-protein eating usually means two things: the same three meals on repeat or another shake. This bundle is neither. From hearty curries to creamy pasta: our most protein-packed dishes, built to keep you full with protein and fibre in every meal.",
      boxHeadline: {
        lead: "Choose your ",
        italic: "box size"
      }
    },
    boxes: [
      {
        label: "Start your routine"
      },
      {
        label: "Build your habit",
        badge: "POPULAR"
      },
      {
        label: "Make it your lifestyle"
      }
    ],
    sticky: {
      label: "Add to cart",
      footnote: "from 5,43€ / meal · Skip or cancel anytime"
    },
    reviews: {
      headline: "Over 200,000 happy customers",
      reviews: [
        {
          name: "Gabriela Bossard",
          title: "CONVENIENCE"
        },
        {
          name: "Mala",
          title: "TAG"
        },
        {
          name: "Name, City",
          title: "TAG"
        },
        {
          name: "Name, City ",
          title: "TAG"
        }
      ]
    },
    routine: {
      eyebrow: "YOUR ROUTINE",
      headline: {
        lead: "Every detail. ",
        italic: "Thought through."
      },
      pillars: [
        {
          title: "30 plants a week.",
          body: "The easy way to add more variety to your plate."
        },
        {
          title: "Frozen within hours of harvest.",
          body: "To preserve the highest amount of nutrients."
        },
        {
          title: "Delivered to your door.",
          body: "No shopping, no carrying."
        },
        {
          title: "Ready under 10 minutes.",
          body: "From freezer to table. No prep, no planning."
        }
      ]
    },
    ingredients: {
      eyebrow: "INGREDIENTS",
      headline: {
        lead: "Can frozen food ",
        italic: "really be fresh?"
      },
      body: "Vegetables can lose up to 90% of their vitamins within days of harvest. Ours are flash-frozen within hours – locking in the vitamins, minerals and macros your body actually needs. Nothing artificial, no preservatives.",
      note: "It's 30°C+ — your food still arrives frozen.",
      experts: {
        title: "Approved and recommended by experts",
        experts: [
          {
            name: "Christin Price-Gewiehs",
            credentials: "Health Coach, Sports Scientist & Nutritionist",
            quote: "As a health coach, sports scientist, and nutritionist, I have been working with people who want to optimally support their bodies which includes practical, high-quality, and honest nutrition. As every is made from the best ingredients and provide wholesome satiety, it is the ideal solution for anyone who wants to eat quickly, healthily, and mindfully – without compromises."
          },
          {
            name: "Felicitas Döring",
            credentials: "Mom & Certified Pilates",
            quote: "The meals from Every taste incredibly delicious—and for me, as a Pilates trainer and mom, they’re perfect because I can prepare a super healthy, nutrient-rich, high-protein meal in just a few minutes without having to think about it. Truly the best thing that could have happened for my everyday life."
          },
          {
            name: "Lisa & Sebastian Vavra",
            credentials: "MSc Psychologists",
            quote: "As nutrition psychologists who stand for stress-free, mindful self-care, we value Every Foods as a genuine everyday aid. Warm, nutrient-rich, uncomplicated and fully aligned with our body peace philosophy."
          }
        ]
      }
    },
    featured_by: {
      headline: "Curious to try? You can also find us here!"
    },
    faq: {
      eyebrow: "COMMON QUESTIONS",
      headline: {
        lead: "Everything you ",
        italic: "want to know"
      },
      items: [
        {
          question: "Is the protein content enough to support my goals?",
          answer: "Each meal contains 26g of protein from whole-food sources. Whether that covers your full daily needs depends on factors like body weight, activity level and how many meals you eat throughout the day."
        },
        {
          question: "Do I still need protein shakes or supplements?",
          answer: "That depends on your body weight, activity level and individual protein target. A useful starting point: most guidelines recommend around 0.8–1.6 g of protein per kg of body weight per day. Each meal in this bundle provides 26 g – a meaningful contribution, but whether it covers your full daily needs depends on how many meals you have and what else you eat throughout the day."
        },
        {
          question: "Can I swap meals?",
          answer: "Yes. From your second order onwards, you can adjust your selection directly in your account. For your first box, we've curated a selection of our best meals, based on protein and fibre content."
        },
        {
          question: "How does the subscription work?",
          answer: "Simply choose your box size, select your meals and pick your preferred delivery date and frequency. Your box will arrive at your door, ready to enjoy. Our subscription is fully flexible, so you can update your box size, swap meals, adjust your delivery schedule, skip a box or cancel anytime – all to fit your routine."
        },
        {
          question: "How many meals can I store in my freezer?",
          answer: "Even a small freezer usually fits around 12 meals easily. The packaging is compact and stackable, so you can keep meals ready without needing extra space. You can also keep meals in the fridge for 1–2 days before eating."
        }
      ]
    },
    global_subscribe_section: {
      strapline: "DON’T MISS A BITE",
      title: {
        lead: "Good food. ",
        italic: "Every day."
      },
      subtitle: "Be the first to hear about new dishes, seasonal recipes and limited bundles. Straight to your inbox. No spam. Unsubscribe anytime.",
      email_input_field: "Your email address...",
      email_submit_button: "Subscribe",
      footnote: "No spam, ever. Unsubscribe with one click at any time."
    },
    // Every image address on the page. A picture replaced in the studio is saved here, as a file in public/img/uploads/.
    images: {
      hero: {
        image: "/img/lp/hero-mobile.png",
        desktopImage: "https://a.storyblok.com/f/291086118523370/2944x1344/808791ae9a/protein-hero-desktop.png"
      },
      foundation: {
        image: "/img/lp/foundation.png"
      },
      routine: {
        slides: [
          "/img/lp/routine-1.png",
          "/img/lp/routine-2.png",
          "/img/lp/routine-3.png",
          "/img/lp/routine-4.png"
        ],
        pillars: [
          {
            icon: "/img/lp/pillar-1.svg"
          },
          {
            icon: "/img/lp/pillar-2.svg"
          },
          {
            icon: "/img/lp/pillar-3.svg"
          },
          {
            icon: "/img/lp/pillar-4.svg"
          }
        ]
      },
      ingredients: {
        image: "/img/lp/ingredients.png",
        experts: {
          experts: [
            {
              image: "/img/lp/expert-christin.png"
            },
            {
              image: "/img/lp/expert-felicitas.png"
            },
            {
              image: "/img/lp/expert-lisa.png"
            }
          ]
        }
      },
      retailers: {
        logos: [
          {
            src: "/img/lp/rewe.png"
          },
          {
            src: "/img/lp/wolt.png"
          },
          {
            src: "/img/lp/picnic.png"
          },
          {
            src: "/img/lp/knuspr.png"
          },
          {
            src: "/img/lp/crisp.png"
          }
        ]
      }
    },
  },
  // Every image address on the page. A picture replaced in the studio is saved here, as a file in public/img/uploads/.
  images: {
    hero: {
      image: "/img/lp/hero-mobile.png",
      desktopImage: "https://a.storyblok.com/f/291086118523370/2944x1344/808791ae9a/protein-hero-desktop.png"
    },
    foundation: {
      image: "/img/lp/foundation.png"
    },
    routine: {
      slides: [
        "/img/lp/routine-1.png",
        "/img/lp/routine-2.png",
        "/img/lp/routine-3.png",
        "/img/lp/routine-4.png"
      ],
      pillars: [
        {
          icon: "/img/lp/pillar-1.svg"
        },
        {
          icon: "/img/lp/pillar-2.svg"
        },
        {
          icon: "/img/lp/pillar-3.svg"
        },
        {
          icon: "/img/lp/pillar-4.svg"
        }
      ]
    },
    ingredients: {
      image: "/img/lp/ingredients.png",
      experts: {
        experts: [
          {
            image: "/img/lp/expert-christin.png"
          },
          {
            image: "/img/lp/expert-felicitas.png"
          },
          {
            image: "/img/lp/expert-lisa.png"
          }
        ]
      }
    },
    retailers: {
      logos: [
        {
          src: "/img/lp/rewe.png"
        },
        {
          src: "/img/lp/wolt.png"
        },
        {
          src: "/img/lp/picnic.png"
        },
        {
          src: "/img/lp/knuspr.png"
        },
        {
          src: "/img/lp/crisp.png"
        }
      ]
    }
  }
});
