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

interface VisitUsProps {
  onOpenEnquiry: (subject?: string) => void;
}

export function VisitUs({ onOpenEnquiry }: VisitUsProps) {
  return (
    <>
      {/* Press & Guest Reviews — Light Champagne Linen with Minimal Rich The Hindu Editorial Highlight */}
      <section className="relative overflow-x-clip bg-[#F7F3EC] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <ScrollReveal>
            <div className="rounded-3xl bg-[#FFFFFF]/90 px-6 py-12 text-center shadow-[0_20px_50px_-24px_rgba(184,152,103,0.38)] ring-1 ring-[#C9A87C]/35 sm:px-12 sm:py-14">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#FCF9F4] px-4 py-1.5 ring-1 ring-[#C9A87C]/35">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B89867]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8E6F40]">
                  Featured in The Hindu
                </span>
              </div>

              <Quote className="mx-auto mt-6 h-6 w-6 text-[#B89867]/80" />

              <blockquote className="mt-4 font-serif text-2xl font-normal italic leading-snug text-[#2E201C] sm:text-4xl">
                “Bypassing heavy fondant and regular white flour, Coimbatore&apos;s
                Cakes by Chocolates crafts naturally gluten-free cashew-flour cakes
                and silky rose ganache with effortless simplicity.”
              </blockquote>

              <div className="mx-auto mt-7 h-px w-16 bg-[#C9A87C]/45" />

              <p className="mt-5 font-serif text-lg tracking-wide text-[#2E201C]">
                The Hindu <span className="text-[#8C525C]">· Culinary Feature</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-[#6E5B55]">
                <span className="rounded-full bg-[#FCF9F4] px-4 py-2 font-medium ring-1 ring-[#C9A87C]/30">
                  {BUSINESS_INFO.ratings.justdial} ·{' '}
                  {BUSINESS_INFO.ratings.justdialCount} (Justdial)
                </span>
                <span className="rounded-full bg-[#FCF9F4] px-4 py-2 font-medium ring-1 ring-[#C9A87C]/30">
                  Siddhapudur · Near Gandhipuram
                </span>
                <span className="rounded-full bg-[#FCF9F4] px-4 py-2 font-medium ring-1 ring-[#C9A87C]/30">
                  Freshly Baked Walk-In Store
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visit & Store Info */}
      <section
        id="visit"
        className="relative overflow-x-clip bg-[#FFFFFF] py-24 lg:py-32"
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
            <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-[#6E5B55] sm:text-base">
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
                className="inline-flex items-center gap-2 rounded-full bg-[#8C525C] px-6 py-3 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E201C]"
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

          {/* Minimal Warm Store Map Card */}
          <div className="lg:col-span-6">
          <ScrollReveal delayMs={100} className="h-full">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#FCF9F4] p-3 shadow-[0_18px_45px_-18px_rgba(46,32,28,0.1)]">
              <div className="relative flex min-h-[360px] flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-[#FDF7F8] p-6">
                <svg
                  viewBox="0 0 560 360"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g stroke="#2E201C" strokeOpacity="0.06" strokeWidth="1">
                    <line x1="0" y1="60" x2="560" y2="60" />
                    <line x1="0" y1="120" x2="560" y2="120" />
                    <line x1="0" y1="180" x2="560" y2="180" />
                    <line x1="0" y1="240" x2="560" y2="240" />
                    <line x1="0" y1="300" x2="560" y2="300" />
                    <line x1="90" y1="0" x2="90" y2="360" />
                    <line x1="180" y1="0" x2="180" y2="360" />
                    <line x1="270" y1="0" x2="270" y2="360" />
                    <line x1="360" y1="0" x2="360" y2="360" />
                    <line x1="450" y1="0" x2="450" y2="360" />
                  </g>
                  <path
                    d="M 40 275 L 520 115"
                    stroke="#8C525C"
                    strokeOpacity="0.35"
                    strokeWidth="3"
                  />
                  <path
                    d="M 110 35 L 220 330"
                    stroke="#B89867"
                    strokeOpacity="0.35"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M 350 25 L 445 335"
                    stroke="#2E201C"
                    strokeOpacity="0.12"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 70 120 L 490 245"
                    stroke="#2E201C"
                    strokeOpacity="0.1"
                    strokeWidth="1.5"
                  />
                  <text
                    x="325"
                    y="156"
                    fill="#8C525C"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="2"
                    transform="rotate(-18 325 156)"
                  >
                    VKK MENON ROAD
                  </text>
                  <text
                    x="125"
                    y="110"
                    fill="#6E5B55"
                    fontSize="9"
                    letterSpacing="1.5"
                    transform="rotate(71 125 110)"
                  >
                    100 FEET RD · GANDHIPURAM
                  </text>
                  <text
                    x="388"
                    y="285"
                    fill="#6E5B55"
                    fontSize="9"
                    letterSpacing="1.5"
                  >
                    NEW SIDDHAPUDUR
                  </text>

                  <circle
                    cx="285"
                    cy="193"
                    r="34"
                    stroke="#8C525C"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <circle
                    cx="285"
                    cy="193"
                    r="18"
                    fill="#8C525C"
                    fillOpacity="0.14"
                    stroke="#8C525C"
                    strokeWidth="1.5"
                  />
                  <circle cx="285" cy="193" r="6" fill="#8C525C" />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-medium text-[#8C525C] shadow-sm">
                    Coimbatore Store Map
                  </span>
                  <span className="text-xs font-medium tabular-nums text-[#6E5B55]">
                    PIN 641044
                  </span>
                </div>

                <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-white/95 p-4 shadow-sm backdrop-blur-md">
                  <div>
                    <p className="text-xs font-medium text-[#9C616B]">
                      Cakes by Chocolates
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-[#2E201C]">
                      797, Tanny&apos;s B Enclave
                    </p>
                    <p className="text-xs text-[#6E5B55]">
                      VKK Menon Rd · Siddhapudur · Near Gandhipuram
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#8C525C] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E201C]"
                  >
                    <Navigation className="h-3 w-3" />
                    <span>Open Google Maps</span>
                  </a>
                </div>
              </div>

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
                  11.019° N · 76.968° E
                </span>
              </div>
            </div>
          </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Light Champagne-Blush Footer */}
      <footer className="bg-[#FAF0F2] py-12">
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
