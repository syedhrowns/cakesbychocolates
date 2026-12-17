import { ArrowUpRight } from 'lucide-react';
import { SIGNATURE_CAKES } from '../data/patisserieData';
import { ScrollReveal } from './ScrollReveal';

interface SignatureCakesProps {
  onOpenEnquiry: (subject?: string) => void;
}

export function SignatureCakes({ onOpenEnquiry }: SignatureCakesProps) {
  return (
    <section
      id="signatures"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FCF8F7] to-[#F7F0EE] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.16em] text-[#881928]">
              Made to Order · Celebration Cakes
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#261411] sm:text-5xl">
              Signature{' '}
              <span className="italic text-[#881928]">Celebration Cakes</span>
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] font-light leading-relaxed text-[#5E4642]">
            World&apos;s 1st creamy cashew flour cakes baked fresh without heavy
            fondant—finished with macaroons and fresh blooms. Also featuring
            Jackfruit, Rasamalai, and handmade chocolates.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {SIGNATURE_CAKES.map((cake, idx) => (
            <ScrollReveal key={cake.id} delayMs={idx * 90}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#FFFFFF] shadow-[0_16px_42px_-18px_rgba(38,20,17,0.12)] ring-1 ring-[#261411]/5">
                <div>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#FCEFF1]">
                    <img
                      src={cake.image}
                      alt={cake.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 font-brand text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D1624] shadow-sm backdrop-blur-sm">
                      {cake.badge}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-medium text-[#881928]">
                      {cake.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-normal text-[#261411]">
                      {cake.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] font-light leading-relaxed text-[#5E4642]">
                      {cake.description}
                    </p>
                  </div>
                </div>

                <div className="bg-[#FFF9F9] px-6 py-5 sm:px-7">
                  <p className="text-xs text-[#5E4642]">{cake.ingredients}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(`Custom Cake Enquiry: ${cake.title}`)
                    }
                    className="mt-3 inline-flex items-center gap-1.5 font-brand text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7D1624] transition-colors hover:text-[#261411]"
                  >
                    <span>Enquire About This Cake</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
