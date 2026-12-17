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
      className="relative overflow-x-clip bg-gradient-to-b from-[#FCEFF1] via-[#FFF7F8] to-[#FFFFFF] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Relevant photo showing roasted cashews, milled cashew flour, dark chocolate, and kaju katli */}
        <div className="lg:col-span-5">
          <ScrollReveal>
            <div className="overflow-hidden rounded-3xl bg-[#FFFFFF] p-3 shadow-[0_18px_45px_-18px_rgba(38,20,17,0.12)]">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/story-kaju-chocolate.jpg"
                  alt="Diamond-cut silver-leaf kaju katli and whole roasted cashews beside a bowl of tempered dark chocolate ganache and pastry whisk"
                  className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-4 pb-2">
                <div>
                  <p className="font-serif text-xl font-medium text-[#261411]">
                    Kaju Katli &amp; Tempered Chocolate
                  </p>
                  <p className="text-xs text-[#5E4642]">
                    Cashew-nut flour craft · Singapore-trained patisserie
                  </p>
                </div>
                <span className="rounded-full bg-[#FAF2F3] px-3 py-1 font-brand text-[10px] font-semibold uppercase tracking-[0.1em] text-[#7D1624]">
                  Cashew Flour
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Story & Chocolate Guide */}
        <div className="lg:col-span-7">
          <ScrollReveal delayMs={90}>
            <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.16em] text-[#881928]">
              Our Story · Siddhapudur, Coimbatore
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-[1.12] text-[#261411] sm:text-5xl">
              From <span className="italic text-[#881928]">kaju katli</span>{' '}
              tradition to pure chocolate baking.
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#5E4642] sm:text-[15px]">
              Trained at the International Culinary and Pastry Academy in
              Singapore with experience across the US and Central Asia, Chef{' '}
              <span className="font-medium text-[#261411]">Adhiban Shankar</span>{' '}
              and{' '}
              <span className="font-medium text-[#261411]">Rameez Raza</span>{' '}
              created the world&apos;s 1st creamy cashew flour cakes alongside
              chocolate-first brownies and macaroons—replacing heavy fondant and
              refined maida with dry-roasted nut flours and measured chocolate
              percentages.
            </p>

            {/* Interactive Chocolate Strength Guide */}
            <div className="mt-9 rounded-3xl bg-[#FFFFFF] p-6 shadow-[0_14px_38px_-16px_rgba(38,20,17,0.1)] ring-1 ring-[#261411]/5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#881928]">
                  Chocolate Strength Guide
                </span>
                <span className="text-xs text-[#5E4642]">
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
                          ? 'bg-gradient-to-b from-[#881928] to-[#63111C] text-[#FFFFFF] shadow-sm'
                          : 'bg-[#FAF2F3] text-[#5E4642] hover:bg-[#F3E2E4] hover:text-[#261411]'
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

              <div className="mt-5 rounded-2xl bg-[#FFF9F9] p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-serif text-2xl font-medium tabular-nums text-[#261411]">
                    {activeChocolate.percent} {activeChocolate.title}
                  </span>
                  <span className="rounded-full bg-[#FAF2F3] px-3 py-0.5 text-xs font-medium text-[#7D1624]">
                    Used in {activeChocolate.use}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-light text-[#5E4642]">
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
