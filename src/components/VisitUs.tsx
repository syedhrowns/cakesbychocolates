import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  Quote,
  Truck,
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
      {/* Press & Guest Reviews — Seamless Champagne-Cocoa to White Vertical Flow */}
      <section className="relative overflow-x-clip bg-gradient-to-b from-[#F7F0EE] via-[#FAF4F3] to-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <ScrollReveal>
            <Quote className="mx-auto h-7 w-7 text-[#B51A2E]/75" />
            <blockquote className="mt-6 font-serif text-2xl font-normal italic leading-snug text-[#261411] sm:text-[32px]">
              “Bypassing heavy fondant and regular white flour, Coimbatore&apos;s
              Cakes by Chocolates crafts naturally gluten-free cashew-flour cakes
              and silky rose ganache with effortless simplicity.”
            </blockquote>
            <p className="mt-6 text-xs font-medium text-[#A41628]">
              Featured in The Hindu · Loved Across Coimbatore
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-xs text-[#5E4642]">
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm ring-1 ring-[#261411]/5">
                {BUSINESS_INFO.ratings.justdial} ·{' '}
                {BUSINESS_INFO.ratings.justdialCount} (Justdial)
              </span>
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm ring-1 ring-[#261411]/5">
                Siddhapudur · Near Gandhipuram
              </span>
              <span className="rounded-full bg-[#FFFFFF] px-4 py-2 font-medium shadow-sm ring-1 ring-[#261411]/5">
                Own Delivery · Swiggy · Zomato
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visit & Store Info */}
      <section
        id="visit"
        className="relative overflow-x-clip bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F9] to-[#FCEFF1] py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <p className="text-xs font-medium text-[#B51A2E]">
                Visit Our Bakery · Coimbatore
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#261411] sm:text-5xl">
                Find Us in{' '}
                <span className="italic text-[#B51A2E]">Siddhapudur</span>
              </h2>
              <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-[#5E4642]">
                Drop by our VKK Menon Road store for warm choco lava cakes,
                freshly made hot chocolate, and custom celebration cakes—or
                reach us via own delivery, Swiggy, and Zomato.
              </p>

              <div className="mt-9 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEFF1] text-[#A41628]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#A41628]">
                      Address
                    </p>
                    <p className="mt-1 text-base text-[#261411]">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5E4642]">
                      {BUSINESS_INFO.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEFF1] text-[#A41628]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#A41628]">
                      Store Hours
                    </p>
                    <p className="mt-1 text-base text-[#261411]">
                      {BUSINESS_INFO.hours.store}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5E4642]">
                      {BUSINESS_INFO.hours.note}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEFF1] text-[#A41628]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#A41628]">
                      Phone, WhatsApp &amp; Own Delivery
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 block text-base font-medium tabular-nums text-[#261411] hover:text-[#A41628]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEFF1] text-[#A41628]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#A41628]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-1 block text-base text-[#261411] hover:text-[#A41628]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Primary Actions */}
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry()}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C81B32] via-[#A61527] to-[#87101F] px-6 py-3 text-xs font-medium text-[#FFFFFF] transition-all hover:from-[#261411] hover:to-[#3E231D]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send Enquiry</span>
                </button>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FCEFF1] px-6 py-3 text-xs font-medium text-[#A41628] transition-colors hover:bg-[#F7DCE0]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-5 py-3 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-colors hover:bg-[#FCEFF1] hover:text-[#A41628]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#A41628]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Delivery & Social Channels — Unified in Scarlet Red, White & Dark Brown */}
              <div className="mt-8 pt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5E4642]">
                  Delivery &amp; Official Socials
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {/* Own Delivery */}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-all hover:bg-[#FCEFF1] hover:text-[#A41628] hover:ring-[#A41628]/30"
                  >
                    <Truck className="h-3.5 w-3.5 text-[#B51A2E]" />
                    <span>Own Delivery</span>
                  </a>

                  {/* Swiggy (Palette-matched pin icon) */}
                  <a
                    href={BUSINESS_INFO.swiggyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-all hover:bg-[#FCEFF1] hover:text-[#A41628] hover:ring-[#A41628]/30"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#B51A2E]"
                    >
                      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                      <path d="M9.5 10.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5c0 1.6-2.5 3.5-2.5 3.5s-2.5-1.9-2.5-3.5z" />
                    </svg>
                    <span>Swiggy</span>
                  </a>

                  {/* Zomato (Palette-matched fork & spoon icon) */}
                  <a
                    href={BUSINESS_INFO.zomatoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-all hover:bg-[#FCEFF1] hover:text-[#A41628] hover:ring-[#A41628]/30"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#B51A2E]"
                    >
                      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                      <path d="M7 2v20" />
                      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                    </svg>
                    <span>Zomato</span>
                  </a>

                  {/* Instagram */}
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-all hover:bg-[#FCEFF1] hover:text-[#A41628] hover:ring-[#A41628]/30"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#B51A2E]"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>

                  {/* Facebook */}
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 transition-all hover:bg-[#FCEFF1] hover:text-[#A41628] hover:ring-[#A41628]/30"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#B51A2E]"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Interactive Leaflet Map Card (Single Address Pin in Our Palette) */}
          <div className="lg:col-span-6">
            <ScrollReveal delayMs={100} className="h-full">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#FFFFFF] p-3 shadow-[0_18px_45px_-18px_rgba(38,20,17,0.12)] ring-1 ring-[#261411]/5">
                <BakeryLeafletMap />

                <div className="flex flex-wrap items-center justify-between gap-4 px-3 pt-4 pb-2">
                  <div>
                    <p className="font-serif text-xl font-medium text-[#261411]">
                      Tanny&apos;s B Enclave · Door 797
                    </p>
                    <p className="text-xs text-[#5E4642]">
                      VKK Menon Road, New Siddhapudur, Coimbatore 641044
                    </p>
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#A41628]">
                    11.019° N · 76.974° E
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Silky Scarlet-Blush Footer */}
      <footer className="bg-gradient-to-b from-[#FCEFF1] to-[#F6E2E5] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
          <div className="flex items-center gap-3.5">
            <img
              src={BUSINESS_INFO.logo}
              alt="Cakes by Chocolates"
              className="h-10 w-10 rounded-full object-cover shadow-sm"
            />
            <div>
              <p className="font-serif text-2xl font-medium text-[#261411]">
                Cakes by Chocolates
              </p>
              <p className="mt-0.5 text-xs text-[#5E4642]">
                797, VKK Menon Rd, Siddhapudur, Coimbatore ·{' '}
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5E4642]">
            <a href="#story" className="hover:text-[#A41628]">
              Our Story
            </a>
            <a href="#menu" className="hover:text-[#A41628]">
              Menu
            </a>
            <a href="#cupcakes" className="hover:text-[#A41628]">
              Cupcakes
            </a>
            <a href="#signatures" className="hover:text-[#A41628]">
              Signature Cakes
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="font-medium text-[#A41628] hover:text-[#261411]"
            >
              Enquiry
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
