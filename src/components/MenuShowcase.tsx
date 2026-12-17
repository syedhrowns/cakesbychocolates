import { useState } from 'react';
import {
  MENU_ITEMS,
  MenuCategory,
  VANILLA_SCOOP_ADDON,
} from '../data/patisserieData';
import { ScrollReveal } from './ScrollReveal';

interface MenuShowcaseProps {
  onOpenEnquiry: (subject?: string) => void;
}

const CATEGORIES: Array<'All' | MenuCategory> = [
  'All',
  'Brownies',
  'Choco Lava',
  'Beverages',
];

const CATEGORY_EDITORIAL: Record<
  MenuCategory,
  { image: string; caption: string; eyebrow: string }
> = {
  Brownies: {
    image: '/images/brownie-bright.jpg',
    caption:
      'Baked fresh with real milk and dark chocolate · Optional Vanilla Scoop (+₹30)',
    eyebrow: '01 · Freshly Baked',
  },
  'Choco Lava': {
    image: '/images/choco-lava-hot.jpg',
    caption:
      'Served warm with a flowing chocolate center · Optional Vanilla Scoop (+₹30)',
    eyebrow: '02 · Warm Molten Cakes',
  },
  Beverages: {
    image: '/images/beverages-hot-choc.jpg',
    caption:
      'Whisked from real melted chocolate and chilled three-milk classics',
    eyebrow: '03 · Pure Veg Drinks & Tres Leches',
  },
};

export function MenuShowcase({ onOpenEnquiry }: MenuShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>(
    'All'
  );
  const [scoopMap, setScoopMap] = useState<Record<string, boolean>>({});

  const visibleCategories: MenuCategory[] =
    activeCategory === 'All'
      ? ['Brownies', 'Choco Lava', 'Beverages']
      : [activeCategory];

  const handleToggleScoop = (id: string) => {
    setScoopMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="menu"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FFFDFD] to-[#FCF7F8] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Filters */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium text-[#9C616B]">
              In-Store Menu · Freshly Made Daily
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#2E201C] sm:text-5xl">
              Our Bakery <span className="italic text-[#A0626C]">Menu</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:flex-nowrap">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-xs font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#8C525C] text-[#FFFFFF] shadow-sm'
                      : 'bg-[#F7F3EC] text-[#6E5B55] hover:bg-[#FAF0F2] hover:text-[#2E201C]'
                  }`}
                >
                  {category === 'All' ? 'All Items' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Sections — Sticky left photo stays anchored while scrolling items */}
        <div className="mt-6 space-y-24">
          {visibleCategories.map((category) => {
            const items = MENU_ITEMS.filter((i) => i.category === category);
            const editorial = CATEGORY_EDITORIAL[category];

            return (
              <div
                key={category}
                className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Left Sticky Photo Card */}
                <div className="lg:sticky lg:top-24 lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-[#FCF9F4] to-[#FAF2F4] p-3 shadow-[0_18px_45px_-18px_rgba(46,32,28,0.1)]">
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#FAF0F2]">
                      <img
                        src={editorial.image}
                        alt={category}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="px-3 pt-5 pb-3">
                      <span className="text-xs font-medium text-[#9C616B]">
                        {editorial.eyebrow}
                      </span>
                      <h3 className="mt-1 font-serif text-3xl font-normal text-[#2E201C]">
                        {category}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#6E5B55]">
                        {editorial.caption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Clean Minimal Menu Cards (No repetitive photos) */}
                <div className="space-y-5 lg:col-span-7">
                  {items.map((item, idx) => {
                    const withScoop = Boolean(
                      item.supportsVanillaScoop && scoopMap[item.id]
                    );
                    const displayPrice =
                      item.price +
                      (withScoop ? VANILLA_SCOOP_ADDON.price : 0);

                    return (
                      <ScrollReveal key={item.id} delayMs={Math.min(idx * 55, 220)}>
                        <article
                          className="rounded-3xl bg-gradient-to-br from-[#FCF9F4] to-[#FAF2F4]/80 p-6 shadow-[0_8px_24px_-14px_rgba(46,32,28,0.08)] transition-all duration-200 hover:from-[#FAF0F2] hover:to-[#F7EAE8] sm:p-7"
                        >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-2.5">
                            {/* Dietary Indicator */}
                            <span
                              title={
                                item.dietary === 'veg'
                                  ? 'Pure Vegetarian'
                                  : 'Bakery Specialty'
                              }
                              className={`flex h-4 w-4 items-center justify-center rounded-[3px] border ${
                                item.dietary === 'veg'
                                  ? 'border-emerald-600'
                                  : 'border-[#C89452]'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  item.dietary === 'veg'
                                    ? 'bg-emerald-600'
                                    : 'bg-[#C89452]'
                                }`}
                              />
                            </span>

                            {item.cacaoPercent && (
                              <span className="rounded-full bg-[#FFFFFF] px-3 py-0.5 text-xs font-medium tabular-nums text-[#8C525C] shadow-sm">
                                {item.cacaoPercent}
                              </span>
                            )}
                          </div>

                          <span className="font-serif text-2xl font-semibold tabular-nums text-[#2E201C]">
                            ₹{displayPrice}
                          </span>
                        </div>

                        <h4 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#2E201C]">
                          {item.name}
                        </h4>

                        <p className="mt-1.5 text-[13.5px] font-light leading-relaxed text-[#6E5B55]">
                          {item.notes}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {item.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[#FFFFFF] px-3 py-1 text-[11px] font-medium text-[#6E5B55]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onOpenEnquiry(
                                `${item.name}${
                                  withScoop ? ' + Vanilla Scoop (₹30)' : ''
                                } — ₹${displayPrice}`
                              )
                            }
                            className="rounded-full bg-[#FFFFFF] px-5 py-2 text-xs font-medium text-[#8C525C] shadow-sm transition-colors hover:bg-[#8C525C] hover:text-[#FFFFFF]"
                          >
                            Enquire in Store
                          </button>
                        </div>

                        {item.supportsVanillaScoop && (
                          <label className="mt-4 flex cursor-pointer items-center justify-between rounded-2xl bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#6E5B55]">
                            <span className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={withScoop}
                                onChange={() => handleToggleScoop(item.id)}
                                className="h-3.5 w-3.5 rounded accent-[#8C525C]"
                              />
                              <span>Add On: Vanilla Scoop</span>
                            </span>
                            <span className="font-semibold tabular-nums text-[#8C525C]">
                              +₹{VANILLA_SCOOP_ADDON.price}
                            </span>
                          </label>
                        )}
                      </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
