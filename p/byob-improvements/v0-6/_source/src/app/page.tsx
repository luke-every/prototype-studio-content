"use client";
// Where the studio opens the prototype. The page lives under a language, as on the site (/de/collections/all-products), so
// production's own code reads the locale from the address as it does there. This goes to it in the language the studio asks
// for (`?lang=`), else German: the German shop's own.
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { currentLanguage } from "@/lib/studio-lang";
import { getMarketDefaultLocale } from "@/lib/market";
import { MARKET } from "@/lib/fake-shop/market";

/** The website's All Meals page, where a box is built meal by meal. */
const START = "/collections/all-products";

export default function Start() {
  const router = useRouter();
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).has("lang");
    router.replace(`/${asked ? currentLanguage() : getMarketDefaultLocale(MARKET)}${START}${window.location.search}`);
  }, [router]);
  return null;
}
