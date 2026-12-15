// The website's public layout around the page (app/[locale]/(public)/layout.tsx): its header, with the cart in it, and
// what the cart reads from Storyblok (its words, discount and shipping, from the `global/layout` story). Production reads
// the story on its server; here it is read from the public Storyblok CDN when the prototype is built. The header, the
// cart drawer and everything in them are production's own, unchanged; their /api requests are answered by the stand-in
// (lib/fake-shop/cart.ts, through the account kit's lib/fake-account/api.ts).
//
// Left out: the footer, the cart's upsell meals (production prices them in Shopify), the country and influencer pop-ups.
import type { ReactNode } from "react";
import { Header } from "@/components/website/HeaderV2";
import { WebCartStoreInit } from "@/components/website/WebCartStoreInit";
import { getTranslations } from "@/lib/server/translations";
import { getPublicTranslations } from "@/lib/server/public-translations";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/lib/locale";
import { getMarketDefaultLocale } from "@/lib/market";
import { CartCmsProvider } from "@/lib/storyblok/cart-cms-context";
import { resolveCmsDiscount } from "@/lib/storyblok/cart-discount";
import type { SbBlok, SbCart, SbHeaderV2 } from "@/lib/storyblok/types";
import { MealDetailProvider } from "@/providers/MealDetailProvider";
import { PublicTranslationsProvider } from "@/providers/PublicTranslationsProvider";
import { TranslationsProvider } from "@/providers/TranslationsProvider";
import { FakeAccountRuntime } from "@/lib/fake-account/FakeAccountRuntime";
import { storyWithRels } from "@/lib/fake-account/storyblok-cdn";
import { MARKET } from "@/lib/fake-shop/market";
import { BoxRing } from "@/components/byob/BoxRing";
import { BoxCard } from "@/components/byob/BoxCard";
import { MiniCartBar } from "@/components/byob/MiniCartBar";
import { MiniCartList } from "@/components/byob/MiniCartList";
import { BoxFlyer } from "@/components/byob/BoxFlyer";

// Every language the site has, built ahead: the studio's Language switch opens /<lang>/collections/all-products.
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type LayoutContent = SbBlok & { header?: SbHeaderV2[]; cart?: SbCart[]; quantity_eligible_tag?: string };

export default async function ShopLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: asked } = await params;
  const locale = isLocale(asked) ? asked : DEFAULT_LOCALE;
  const { story } = await storyWithRels<LayoutContent>("global/layout", locale, { resolveRelations: "Header_V2.affected_pages,global_promo_offer_bar.pages" });
  const header = story.content.header?.[0];
  const cart = story.content.cart?.[0];

  const content = (
    // Production's [locale] layout gives every page the account's words and the meal modal; the public layout adds its own words.
    <TranslationsProvider translations={getTranslations(locale)}>
      <PublicTranslationsProvider translations={getPublicTranslations(locale)}>
        <MealDetailProvider>
          <FakeAccountRuntime />
          {header ? <Header blok={header} market={MARKET} locale={locale} marketDefaultLocale={getMarketDefaultLocale(MARKET)} customer={null} links={{}} /> : null}
          {children}
          <BoxRing />
          <BoxCard />
          <MiniCartBar />
          <MiniCartList />
          <BoxFlyer />
          <WebCartStoreInit discount={resolveCmsDiscount(cart, MARKET)} quantityDiscountTag={story.content.quantity_eligible_tag ?? ""} />
        </MealDetailProvider>
      </PublicTranslationsProvider>
    </TranslationsProvider>
  );
  return cart ? <CartCmsProvider cart={cart} market={MARKET} upsellProducts={[]}>{content}</CartCmsProvider> : content;
}
