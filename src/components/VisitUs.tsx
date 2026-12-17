import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  Quote,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/patisserieData';
import { ScrollReveal } from './ScrollReveal';
import { BakeryLeafletMap } from './BakeryLeafletMap';

interface VisitUsProps {
  onOpenEnquiry: (subject?: string) => void;
}

export function VisitUs({ onOpenEnquiry }: VisitUsProps) {
  return (
    <>
      {/* Press & Guest Reviews — Mild Champagne-to-Blush Gradient */}
      <section className="relative overflow-x-clip bg-gradient-to-r from-[#F7F3EC] via-[#F9F2F0] to-[#F6EFF0] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <ScrollReveal>
            <Quote className="mx-auto h-7 w-7 text-[#9C616B]/75" />
            <blockquote className="mt-6 font-serif text-2xl font-normal italic leading-snug text-[#2E201C] sm:text-[32px]">
              “Bypassing heavy fondant and regular white flour, Coimbatore&apos;s
              Cakes by Chocolates crafts naturally gluten-free cashew-flour cakes
              and silky rose ganache with effortless simplicity.”
            </blockquote>
            <p className="mt-6 text-xs font-medium text-[#8C525C]">
              Featured in The Hindu · Loved Across Coimbatore
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-xs text-[#6E5B55]">
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm">
                {BUSINESS_INFO.ratings.justdial} ·{' '}
                {BUSINESS_INFO.ratings.justdialCount} (Justdial)
              </span>
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm">
                Siddhapudur · Near Gandhipuram
              </span>
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm">
                Freshly Baked Walk-In Store
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visit & Store Info */}
      <section
        id="visit"
        className="relative overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FCF9F7] to-[#FAF2F4] py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
          <ScrollReveal>
            <p className="text-xs font-medium text-[#9C616B]">
              Visit Our Bakery · Coimbatore
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#2E201C] sm:text-5xl">
              Find Us in{' '}
              <span className="italic text-[#A0626C]">Siddhapudur</span>
            </h2>
            <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#6E5B55]">
              Drop by our VKK Menon Road store for warm choco lava cakes, freshly
              made hot chocolate, assorted cupcakes, or to plan a custom
              celebration cake in person.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF0F2] text-[#8C525C]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#8C525C]">Address</p>
                  <p className="mt-1 text-base text-[#2E201C]">
                    {BUSINESS_INFO.fullAddress}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5B55]">
                    {BUSINESS_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF0F2] text-[#8C525C]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#8C525C]">
                    Store Hours
                  </p>
                  <p className="mt-1 text-base text-[#2E201C]">
                    {BUSINESS_INFO.hours.store}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5B55]">
                    {BUSINESS_INFO.hours.note}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF0F2] text-[#8C525C]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#8C525C]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 block text-base font-medium tabular-nums text-[#2E201C] hover:text-[#8C525C]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF0F2] text-[#8C525C]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#8C525C]">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-1 block text-base text-[#2E201C] hover:text-[#8C525C]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8C525C] to-[#A0626C] px-6 py-3 text-xs font-medium text-[#FFFFFF] transition-all hover:from-[#2E201C] hover:to-[#45312B]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Send Enquiry</span>
              </button>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF0F2] px-6 py-3 text-xs font-medium text-[#8C525C] transition-colors hover:bg-[#F4E3E6]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-5 py-3 text-xs font-medium text-[#2E201C] transition-colors hover:bg-[#EFE8DC]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#8C525C]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-5 py-3 text-xs font-medium text-[#2E201C] transition-colors hover:bg-[#EFE8DC]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 text-[#8C525C]"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </ScrollReveal>
          </div>

          {/* Interactive Leaflet Map Card (Single Address Pin in Our Palette) */}
          <div className="lg:col-span-6">
          <ScrollReveal delayMs={100} className="h-full">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#FCF9F4] p-3 shadow-[0_18px_45px_-18px_rgba(46,32,28,0.1)]">
              <BakeryLeafletMap />

              <div className="flex flex-wrap items-center justify-between gap-4 px-3 pt-4 pb-2">
                <div>
                  <p className="font-serif text-xl font-medium text-[#2E201C]">
                    Tanny&apos;s B Enclave · Door 797
                  </p>
                  <p className="text-xs text-[#6E5B55]">
                    VKK Menon Road, New Siddhapudur, Coimbatore 641044
                  </p>
                </div>
                <span className="text-xs font-medium tabular-nums text-[#8C525C]">
                  11.019° N · 76.974° E
                </span>
              </div>
            </div>
          </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mild Rose-Champagne Footer Gradient */}
      <footer className="bg-gradient-to-r from-[#FAF0F2] via-[#F8EDF0] to-[#F5ECEA] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="font-serif text-2xl font-medium text-[#2E201C]">
              Cakes by Chocolates
            </p>
            <p className="mt-1 text-xs text-[#6E5B55]">
              797, VKK Menon Rd, Siddhapudur, Coimbatore ·{' '}
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#6E5B55]">
            <a href="#story" className="hover:text-[#8C525C]">
              Our Story
            </a>
            <a href="#menu" className="hover:text-[#8C525C]">
              Menu
            </a>
            <a href="#cupcakes" className="hover:text-[#8C525C]">
              Cupcakes
            </a>
            <a href="#signatures" className="hover:text-[#8C525C]">
              Signature Cakes
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="font-medium text-[#8C525C] hover:text-[#2E201C]"
            >
              Enquiry
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
