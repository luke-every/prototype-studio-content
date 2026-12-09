import Image from "next/image";
import type { ComponentProps } from "react";
import type { BundleMeal } from "@/components/website/bundle-v3/types";
import { COPY } from "@/lib/copy";
import { HeroCopy } from "./HeroCopy";

type Props = Omit<ComponentProps<typeof HeroCopy>, "children"> & {
  /** Portrait-ish shot for the big tile */
  heroImage: string;
  backgroundColor: string;
  /** Four meals from the box; empty while the products load */
  meals: BundleMeal[];
  onSelectMeal: (meal: BundleMeal) => void;
};

const TILE_COUNT = 4;

/**
 * New: nothing in every-website does this. Hero variant where the image area is the menu: the hero shot beside four real meals from the
 * box, each one tappable to open its details. Text half is `HeroCopy`, so it reads the same as `ProductHeroV2`.
 */
export function ProductHeroMenu({ heroImage, backgroundColor, meals, onSelectMeal, ...copy }: Props) {
  return (
    <section className="w-full scroll-mt-19 rounded-b-4xl" style={{ backgroundColor }}>
      <div className="flex flex-col gap-6 pb-12 lg:mx-auto lg:max-w-[1440px] lg:gap-10 lg:px-40 lg:pt-[calc(4rem+var(--header-overlay-h,138px))] lg:pb-32">
        {/* Mobile: hero shot on top, a row of four meals below. Desktop: hero shot left, meals in a 2×2 beside it. */}
        <div className="grid grid-cols-4 gap-2 px-4 pt-[calc(1rem+var(--header-overlay-h,0px))] md:px-8 lg:max-w-[calc(100%-384px)] lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-2 lg:px-0 lg:pt-0">
          <div className="relative col-span-4 aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:rounded-4xl">
            <Image src={heroImage} alt="" fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
          </div>

          {meals.length === 0 ? (
            <MenuTilesLoading />
          ) : (
            <ul aria-label={COPY.hero_explore.menuLabel} className="contents">
              {meals.slice(0, TILE_COUNT).map((meal, index) => (
                <li key={meal.id} className="contents">
                  <MenuTile meal={meal} index={index} onSelect={() => onSelectMeal(meal)} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 md:px-8 lg:max-w-[calc(100%-384px)] lg:px-0">
          <HeroCopy {...copy} />
        </div>
      </div>
    </section>
  );
}

/** One meal: photo, name and protein. The name hides on the phone's small tiles and shows from `lg`. */
function MenuTile({ meal, index, onSelect }: { meal: BundleMeal; index: number; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${meal.title}${COPY.hero_explore.openMealSuffix}`}
      // Rises in as the meals arrive, 50ms apart: production's `blog-card-in` keyframes.
      style={{ animationDelay: `${index * 50}ms` }}
      className="group relative aspect-square animate-[blog-card-in_0.35s_ease-out_backwards] cursor-pointer overflow-hidden rounded-2xl bg-dark/6 text-left motion-reduce:animate-none lg:rounded-3xl"
    >
      <Image
        src={meal.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 200px, 25vw"
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      <div className="absolute inset-x-0 bottom-0 hidden flex-col gap-1 bg-gradient-to-t from-dark/70 to-dark/0 p-3 pt-8 lg:flex">
        <span className="line-clamp-2 font-sans text-xs leading-4 font-medium tracking-[-0.24px] text-white">{meal.title}</span>
        {meal.protein != null && (
          <span className="font-sans text-xs leading-4 tracking-[-0.24px] text-white/80">
            {meal.protein} {COPY.hero_explore.proteinUnit}
          </span>
        )}
      </div>
    </button>
  );
}

/** Four quiet tiles in the meals' places while the products load, so nothing jumps when they arrive. */
function MenuTilesLoading() {
  return (
    <>
      {Array.from({ length: TILE_COUNT }, (_, i) => (
        <div key={i} className="aspect-square animate-pulse rounded-2xl bg-dark/6 motion-reduce:animate-none lg:rounded-3xl" />
      ))}
      <span className="sr-only" role="status">
        {COPY.hero_explore.loadingMeals}
      </span>
    </>
  );
}
