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
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FCF9F6] to-[#FAF2F3] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9C616B]">
              Made to Order · Celebration Cakes
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#2E201C] sm:text-5xl">
              Signature{' '}
              <span className="italic text-[#A0626C]">Celebration Cakes</span>
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] font-light leading-relaxed text-[#6E5B55]">
            Baked fresh to order without heavy fondant—decorated with macarons,
            fresh flowers, and nut flours. Ask in store about Jackfruit,
            Rasamalai, and handmade chocolates too.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {SIGNATURE_CAKES.map((cake, idx) => (
            <ScrollReveal key={cake.id} delayMs={idx * 90}>
            <article
              className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#FCF9F4] to-[#FAF2F4]/90 shadow-[0_16px_42px_-18px_rgba(46,32,28,0.1)]"
            >
              <div>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF0F2]">
                  <img
                    src={cake.image}
                    alt={cake.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-medium text-[#8C525C] shadow-sm backdrop-blur-sm">
                    {cake.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-xs font-medium text-[#9C616B]">
                    {cake.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-normal text-[#2E201C]">
                    {cake.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] font-light leading-relaxed text-[#6E5B55]">
                    {cake.description}
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF0F2] px-6 py-5 sm:px-7">
                <p className="text-xs text-[#6E5B55]">{cake.ingredients}</p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry(`Custom Cake Enquiry: ${cake.title}`)
                  }
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8C525C] transition-colors hover:text-[#2E201C]"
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
