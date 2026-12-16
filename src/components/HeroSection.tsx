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
      className="relative flex min-h-screen items-center overflow-x-clip bg-gradient-to-br from-[#FFFFFF] via-[#FCF9F4] to-[#FAF0F2] pt-24 pb-16 lg:pt-24 lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FAF0F2] px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#9C616B]" />
            <span className="text-xs font-medium text-[#8C525C]">
              797, VKK Menon Rd · Siddhapudur, Coimbatore
            </span>
          </div>

          <h1 className="font-serif text-5xl font-normal leading-[1.06] tracking-[-0.01em] text-[#2E201C] sm:text-6xl lg:text-[62px]">
            Rich Chocolate.{' '}
            <span className="block italic text-[#A0626C]">
              Honest Ingredients.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#6E5B55] sm:text-lg">
            Coimbatore&apos;s neighborhood specialty chocolate bakery—handcrafting
            brownies, warm choco lava, custom cupcakes, and celebration cakes
            using pure chocolate percentages and house-milled cashew and almond
            flours.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#8C525C] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#2E201C]"
            >
              <span>View Menu</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Bakery Visit & Custom Cake Enquiry')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F7F3EC] px-7 py-3.5 text-sm font-medium text-[#2E201C] transition-all duration-200 hover:bg-[#EFE8DC]"
            >
              <span>Make an Enquiry</span>
            </button>
          </div>

          {/* Light Editorial Metrics */}
          <div className="mt-11 grid grid-cols-3 items-start gap-5 pt-2">
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#8C525C] sm:text-3xl">
                35% – 55%
              </p>
              <p className="mt-1 text-xs text-[#6E5B55]">
                Real Melted Chocolate
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold tabular-nums text-[#8C525C] sm:text-3xl">
                {BUSINESS_INFO.ratings.justdial}
              </p>
              <p className="mt-1 text-xs text-[#6E5B55]">
                {BUSINESS_INFO.ratings.justdialCount} on Justdial
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFFFF]/80 px-3.5 py-2.5 ring-1 ring-[#C9A87C]/40 shadow-[0_8px_24px_-16px_rgba(184,152,103,0.45)]">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B89867]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#9E7B48]">
                  Featured In
                </span>
              </div>
              <p className="mt-0.5 font-serif text-xl font-semibold tracking-wide text-[#2E201C] sm:text-2xl">
                The Hindu
              </p>
            </div>
          </div>
        </div>

        {/* Right 7-Photo Continuous Leftward Sliding Track Gallery */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-3xl bg-[#F7F3EC] shadow-[0_22px_50px_-20px_rgba(46,32,28,0.14)]">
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
                      ? 'w-7 bg-[#8C525C]'
                      : 'w-1.5 bg-[#DFC8CD] hover:bg-[#B87882]'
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
