import { useState } from 'react';
import { CHOCOLATE_PERCENTAGES } from '../data/patisserieData';
import { ScrollReveal } from './ScrollReveal';

export function OurStory() {
  const [activeChocolate, setActiveChocolate] = useState(
    CHOCOLATE_PERCENTAGES[4]
  );

  return (
    <section
      id="story"
      className="relative overflow-x-clip bg-gradient-to-b from-[#F9ECEF] via-[#FDF7F7] to-[#FFFFFF] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Relevant photo showing roasted cashews, milled cashew flour, dark chocolate, and rose cake */}
        <div className="lg:col-span-5">
          <ScrollReveal>
            <div className="overflow-hidden rounded-3xl bg-[#FFFFFF] p-3 shadow-[0_18px_45px_-18px_rgba(46,32,28,0.1)]">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/story-kaju-chocolate.jpg"
                  alt="Diamond-cut silver-leaf kaju katli and whole roasted cashews beside a bowl of tempered dark chocolate ganache and pastry whisk"
                  className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-4 pb-2">
                <div>
                  <p className="font-serif text-xl font-medium text-[#2E201C]">
                    Kaju Katli &amp; Tempered Chocolate
                  </p>
                  <p className="text-xs text-[#6E5B55]">
                    Cashew-nut flour craft · Singapore-trained patisserie
                  </p>
                </div>
                <span className="rounded-full bg-[#FAF0F2] px-3 py-1 text-xs font-medium text-[#8C525C]">
                  Cashew Flour
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Story & Chocolate Guide */}
        <div className="lg:col-span-7">
          <ScrollReveal delayMs={90}>
            <p className="text-xs font-medium text-[#9C616B]">
              Our Story · Siddhapudur, Coimbatore
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-[1.12] text-[#2E201C] sm:text-5xl">
              From <span className="italic text-[#A0626C]">kaju katli</span>{' '}
              tradition to pure chocolate baking.
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#6E5B55] sm:text-[15px]">
              Trained at the International Culinary and Pastry Academy in
              Singapore with experience across the US and Central Asia, Chef{' '}
              <span className="font-medium text-[#2E201C]">Adhiban Shankar</span>{' '}
              and{' '}
              <span className="font-medium text-[#2E201C]">Rameez Raza</span>{' '}
              founded Cakes by Chocolates on a simple idea: let real ingredients
              shine. Instead of refined white flour or heavy fondant, signature
              cakes use dry-roasted, freshly ground cashew and almond flours paired
              with measured chocolate percentages.
            </p>

            {/* Interactive Chocolate Strength Guide */}
            <div className="mt-9 rounded-3xl bg-[#FFFFFF] p-6 shadow-[0_14px_38px_-16px_rgba(46,32,28,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#8C525C]">
                  Chocolate Strength Guide
                </span>
                <span className="text-xs text-[#6E5B55]">
                  Tap a percentage to see how it tastes
                </span>
              </div>

              <div className="mt-5 grid grid-cols-5 gap-2 sm:gap-3">
                {CHOCOLATE_PERCENTAGES.map((item) => {
                  const isActive = item.percent === activeChocolate.percent;
                  return (
                    <button
                      key={item.percent}
                      type="button"
                      onClick={() => setActiveChocolate(item)}
                      className={`rounded-2xl px-2 py-3 text-center transition-all duration-200 ${
                        isActive
                          ? 'bg-[#8C525C] text-[#FFFFFF] shadow-sm'
                          : 'bg-[#FAF0F2] text-[#6E5B55] hover:bg-[#F3E2E6] hover:text-[#2E201C]'
                      }`}
                    >
                      <span className="block font-serif text-xl font-semibold tabular-nums sm:text-2xl">
                        {item.percent}
                      </span>
                      <span className="mt-0.5 hidden text-[11px] opacity-85 sm:block">
                        {item.title.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-[#FCF9F4] p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-2xl font-medium tabular-nums text-[#2E201C]">
                    {activeChocolate.percent} {activeChocolate.title}
                  </span>
                  <span className="rounded-full bg-[#FAF0F2] px-3 py-0.5 text-xs font-medium text-[#8C525C]">
                    Used in {activeChocolate.use}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-light text-[#6E5B55]">
                  {activeChocolate.note}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
