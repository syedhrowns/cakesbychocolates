import { useEffect, useState } from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, HERO_GALLERY } from '../data/patisserieData';

interface HeroSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

const SLIDE_TRACK = [...HERO_GALLERY, HERO_GALLERY[0]];

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEnableTransition(true);
      setSlideIdx((prev) => prev + 1);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const handleTransitionEnd = () => {
    if (slideIdx >= HERO_GALLERY.length) {
      setEnableTransition(false);
      setSlideIdx(0);
    }
  };

  useEffect(() => {
    if (!enableTransition) {
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [enableTransition]);

  const activeDot = slideIdx % HERO_GALLERY.length;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F9] to-[#FCEFF1] pt-24 pb-16 lg:pt-24 lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FCEFF1] px-4 py-1.5 ring-1 ring-[#881928]/15">
            <Sparkles className="h-3.5 w-3.5 text-[#881928]" />
            <span className="font-brand text-[11px] font-medium tracking-[0.06em] text-[#7D1624]">
              797, VKK Menon Rd · Siddhapudur, Coimbatore
            </span>
          </div>

          <h1 className="font-serif text-5xl font-normal leading-[1.06] tracking-[-0.01em] text-[#261411] sm:text-6xl lg:text-[62px]">
            Chocolate-First{' '}
            <span className="block italic text-[#881928]">
              Cakes &amp; Desserts.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-[#5E4642] sm:text-[15px]">
            World&apos;s 1st Creamy Cashew Flour Cakes, Brownies &amp;
            Macaroons—crafted in Siddhapudur using measured chocolate
            percentages, house-milled nut flours, and available via walk-in, own
            delivery, Swiggy, and Zomato.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#881928] via-[#731320] to-[#5E0E19] px-7 py-3.5 font-brand text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] shadow-sm shadow-[#5E0E19]/20 transition-all duration-200 hover:from-[#5E0E19] hover:to-[#261411]"
            >
              <span>View Menu</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Bakery Visit & Custom Cake Enquiry')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF2F3] px-7 py-3.5 font-brand text-xs font-semibold uppercase tracking-[0.12em] text-[#7D1624] ring-1 ring-[#881928]/15 transition-all duration-200 hover:bg-[#F3E2E4] hover:text-[#5E0E19]"
            >
              <span>Make an Enquiry</span>
            </button>
          </div>

          {/* Light Editorial Metrics */}
          <div className="mt-11 grid grid-cols-3 gap-5 pt-2">
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#881928] sm:text-3xl">
                35% – 55%
              </p>
              <p className="mt-1 text-xs text-[#5E4642]">
                Real Melted Chocolate
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#881928] sm:text-3xl">
                {BUSINESS_INFO.ratings.justdial}
              </p>
              <p className="mt-1 text-xs text-[#5E4642]">
                {BUSINESS_INFO.ratings.justdialCount} on Justdial
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-[#881928] sm:text-3xl">
                The Hindu
              </p>
              <p className="mt-1 text-xs text-[#5E4642]">
                Featured Cashew Cakes
              </p>
            </div>
          </div>
        </div>

        {/* Right 7-Photo Continuous Leftward Sliding Track Gallery */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-3xl bg-[#FFFFFF] shadow-[0_22px_50px_-20px_rgba(38,20,17,0.16)]">
              <div
                onTransitionEnd={handleTransitionEnd}
                className="flex"
                style={{
                  transform: `translateX(-${slideIdx * 100}%)`,
                  transition: enableTransition
                    ? 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
              >
                {SLIDE_TRACK.map((photo, idx) => (
                  <div key={`${photo.src}-${idx}`} className="w-full shrink-0">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[4/3.6] w-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Dot Indicators */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {HERO_GALLERY.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Show product photo ${idx + 1}`}
                  onClick={() => {
                    setEnableTransition(true);
                    setSlideIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeDot === idx
                      ? 'w-7 bg-[#881928]'
                      : 'w-1.5 bg-[#E6C5C9] hover:bg-[#A62838]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
