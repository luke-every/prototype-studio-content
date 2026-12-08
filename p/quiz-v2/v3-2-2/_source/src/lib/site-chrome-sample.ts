import type { NavItem } from "@/components/website/nav-types";
import { COPY } from "@/lib/copy";

// TODO(lift): sample data — header nav and footer, from the live global/layout story (Storyblok)

const MENU = COPY.home.menu;
const FOOTER_COPY = COPY.home.footer;

const SOCIAL_HREFS = [
  "https://www.instagram.com/every_foods/",
  "https://www.facebook.com/everyfoodsofficial/",
  "https://www.youtube.com/channel/UCm6hIcCmauHXGBl7tTQApIQ",
  "https://www.linkedin.com/company/every-foods/",
  "https://www.tiktok.com/@every_foods",
];

export const NAV_ITEMS: NavItem[] = [
  {
    label: MENU.bundles,
    href: "#",
    items: [
      { label: MENU.immunityBundle, href: "#" },
      { label: MENU.postpartumBundle, href: "#" },
      { label: MENU.perfectPortionsPlan, href: "#" },
    ],
  },
  { label: MENU.allMeals, href: "#" },
  { label: MENU.howItWorks, href: "#" },
  { label: MENU.about, href: "#" },
];

export const FOOTER = {
  logoSrc: FOOTER_COPY.images.logo,
  tagline: FOOTER_COPY.tagline,
  nav: FOOTER_COPY.columns.map((column) => ({
    title: column.title,
    links: column.links.map((label) => ({ label, href: "#" })),
  })),
  social: FOOTER_COPY.social.map((label, i) => ({ label, icon: FOOTER_COPY.images.social[i], href: SOCIAL_HREFS[i] })),
  legal: FOOTER_COPY.legal.map((label) => ({ label, href: "#" })),
  payments: FOOTER_COPY.payments.map((label, i) => ({ label, icon: FOOTER_COPY.images.payments[i] })),
};
