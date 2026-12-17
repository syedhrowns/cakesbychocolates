import { useState } from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';
import { CUPCAKE_CONFIG } from '../data/patisserieData';
import { ScrollReveal } from './ScrollReveal';

interface CupcakeBarProps {
  onOpenEnquiry: (subject?: string) => void;
}

export function CupcakeBar({ onOpenEnquiry }: CupcakeBarProps) {
  const [base, setBase] = useState(CUPCAKE_CONFIG.bases[1]);
  const [topping, setTopping] = useState(CUPCAKE_CONFIG.toppings[0]);
  const [dripping, setDripping] = useState(CUPCAKE_CONFIG.drippings[2]);

  const handleEnquireCupcakes = () => {
    onOpenEnquiry(
      `Custom Cupcakes (₹40/pc): ${base.label} Base + ${topping.label} + ${dripping.label}`
    );
  };

  return (
    <section
      id="cupcakes"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FCEFF1] via-[#F9E7E9] to-[#FFFFFF] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.16em] text-[#881928]">
            Custom Cupcake Bar · Assorted ₹40 / Piece
          </p>
          <h2 className="mt-2 font-serif text-4xl font-normal text-[#261411] sm:text-5xl">
            Build Your Own{' '}
            <span className="italic text-[#881928]">Cupcake</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#5E4642]">
            Pick your favorite sponge base, whipped chocolate mousse topping,
            and rich sauce dripping—made fresh at our Siddhapudur counter.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Preview Card */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <div className="overflow-hidden rounded-3xl bg-[#FFFFFF] shadow-[0_18px_45px_-18px_rgba(38,20,17,0.12)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/cupcake-atelier.jpg"
                    alt="Assorted vanilla, chocolate, and red velvet cupcakes with mousse toppings and drippings"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 font-serif text-base font-semibold tabular-nums text-[#7D1624] shadow-sm backdrop-blur-sm">
                    ₹{CUPCAKE_CONFIG.pricePerPiece} / Piece
                  </span>
                </div>

                {/* Selected Combination Summary */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7D1624]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Your Selected Combination</span>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F9] px-4 py-3">
                      <span className="text-xs font-medium text-[#5E4642]">
                        1 · Base
                      </span>
                      <span className="flex items-center gap-2.5 text-sm font-medium text-[#261411]">
                        <span
                          className="h-3.5 w-3.5 rounded-full shadow-inner ring-1 ring-black/10"
                          style={{ backgroundColor: base.swatch }}
                        />
                        {base.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F9] px-4 py-3">
                      <span className="text-xs font-medium text-[#5E4642]">
                        2 · Topping
                      </span>
                      <span className="flex items-center gap-2.5 text-sm font-medium text-[#261411]">
                        <span
                          className="h-3.5 w-3.5 rounded-full shadow-inner ring-1 ring-black/10"
                          style={{ backgroundColor: topping.swatch }}
                        />
                        {topping.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F9] px-4 py-3">
                      <span className="text-xs font-medium text-[#5E4642]">
                        3 · Dripping
                      </span>
                      <span className="flex items-center gap-2.5 text-sm font-medium text-[#7D1624]">
                        <span
                          className="h-3.5 w-3.5 rounded-full shadow-inner ring-1 ring-black/10"
                          style={{ backgroundColor: dripping.swatch }}
                        />
                        {dripping.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Builder Controls */}
          <div className="lg:col-span-7">
            <ScrollReveal delayMs={100}>
              <div className="space-y-8 rounded-3xl bg-[#FFFFFF] p-6 shadow-[0_18px_45px_-18px_rgba(38,20,17,0.1)] sm:p-8">
                {/* Step 1: Base */}
                <div>
                  <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D1624]">
                    Step 1 · Choose Base
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {CUPCAKE_CONFIG.bases.map((opt) => {
                      const selected = opt.id === base.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBase(opt)}
                          className={`flex items-start gap-3 rounded-2xl p-3.5 text-left transition-all ${
                            selected
                              ? 'bg-gradient-to-br from-[#881928] to-[#63111C] text-[#FFFFFF] shadow-sm'
                              : 'bg-[#FFF9F9] text-[#261411] hover:bg-[#FAF2F3]'
                          }`}
                        >
                          <span
                            className="mt-1 h-4 w-4 shrink-0 rounded-full ring-1 ring-black/15"
                            style={{ backgroundColor: opt.swatch }}
                          />
                          <div>
                            <p className="text-sm font-medium">{opt.label}</p>
                            <p
                              className={`mt-0.5 text-[11px] ${
                                selected ? 'text-[#FFFFFF]/80' : 'text-[#5E4642]'
                              }`}
                            >
                              {opt.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Topping */}
                <div>
                  <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D1624]">
                    Step 2 · Choose Mousse Topping
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CUPCAKE_CONFIG.toppings.map((opt) => {
                      const selected = opt.id === topping.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTopping(opt)}
                          className={`flex items-start gap-3 rounded-2xl p-3.5 text-left transition-all ${
                            selected
                              ? 'bg-gradient-to-br from-[#881928] to-[#63111C] text-[#FFFFFF] shadow-sm'
                              : 'bg-[#FFF9F9] text-[#261411] hover:bg-[#FAF2F3]'
                          }`}
                        >
                          <span
                            className="mt-1 h-4 w-4 shrink-0 rounded-full ring-1 ring-black/15"
                            style={{ backgroundColor: opt.swatch }}
                          />
                          <div>
                            <p className="text-sm font-medium">{opt.label}</p>
                            <p
                              className={`mt-0.5 text-[11px] ${
                                selected ? 'text-[#FFFFFF]/80' : 'text-[#5E4642]'
                              }`}
                            >
                              {opt.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Dripping */}
                <div>
                  <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7D1624]">
                    Step 3 · Choose Sauce Dripping
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CUPCAKE_CONFIG.drippings.map((opt) => {
                      const selected = opt.id === dripping.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDripping(opt)}
                          className={`flex items-start gap-3 rounded-2xl p-3.5 text-left transition-all ${
                            selected
                              ? 'bg-gradient-to-br from-[#881928] to-[#63111C] text-[#FFFFFF] shadow-sm'
                              : 'bg-[#FFF9F9] text-[#261411] hover:bg-[#FAF2F3]'
                          }`}
                        >
                          <span
                            className="mt-1 h-4 w-4 shrink-0 rounded-full ring-1 ring-black/15"
                            style={{ backgroundColor: opt.swatch }}
                          />
                          <div>
                            <p className="text-sm font-medium">{opt.label}</p>
                            <p
                              className={`mt-0.5 text-[11px] ${
                                selected ? 'text-[#FFFFFF]/80' : 'text-[#5E4642]'
                              }`}
                            >
                              {opt.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Enquiry CTA */}
                <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#5E4642]">
                    Available fresh at our bakery counter or pre-booked for events.
                  </p>
                  <button
                    type="button"
                    onClick={handleEnquireCupcakes}
                    className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#881928] via-[#731320] to-[#5E0E19] px-7 py-3.5 font-brand text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] shadow-sm shadow-[#5E0E19]/20 transition-all hover:from-[#5E0E19] hover:to-[#261411]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Enquire for Cupcakes</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
