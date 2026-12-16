import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/patisserieData';

interface EnquiryModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

const ENQUIRY_OPTIONS = [
  {
    label: 'Custom Celebration Cake',
    subtitle: 'Silky Rose, Swiss Truffle, Opera & custom tiers',
  },
  {
    label: 'Assorted Cupcakes Box (₹40/pc)',
    subtitle: 'Custom Base, Mousse Topping & Sauce Dripping',
  },
  {
    label: 'Brownies & Choco Lava',
    subtitle: '35% – 55% chocolate bakes & warm lava cakes',
  },
  {
    label: 'Visit / Walk-In Tasting',
    subtitle: 'Plan a visit to our Siddhapudur bakery counter',
  },
];

export function EnquiryModal({
  open,
  initialSubject,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_OPTIONS[0].label);
  const [topicOpen, setTopicOpen] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setTopicOpen(false);
      if (initialSubject) {
        setNotes(initialSubject);
        const lower = initialSubject.toLowerCase();
        if (lower.includes('cupcake')) {
          setTopic(ENQUIRY_OPTIONS[1].label);
        } else if (
          lower.includes('brownie') ||
          lower.includes('lava') ||
          lower.includes('hot chocolate') ||
          lower.includes('tres leches')
        ) {
          setTopic(ENQUIRY_OPTIONS[2].label);
        } else if (lower.includes('visit')) {
          setTopic(ENQUIRY_OPTIONS[3].label);
        } else {
          setTopic(ENQUIRY_OPTIONS[0].label);
        }
      } else {
        setTopic(ENQUIRY_OPTIONS[0].label);
      }
    }
  }, [open, initialSubject]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setTopicOpen(false);
      }
    };
    if (topicOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [topicOpen]);

  if (!open) return null;

  const buildWhatsAppHref = () => {
    const details = [
      `Hello Cakes by Chocolates (Siddhapudur),`,
      `I would like to make an enquiry:`,
      `• Topic: ${topic}`,
      name.trim() ? `• Name: ${name.trim()}` : null,
      phone.trim() ? `• Contact: ${phone.trim()}` : null,
      visitDate.trim() ? `• Preferred Date/Time: ${visitDate.trim()}` : null,
      notes.trim() ? `• Details: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      details
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTopicOpen(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#2E201C]/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Bakery Enquiry"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-[#FFFFFF] text-[#2E201C] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#FCF9F4] px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium text-[#8C525C]">
              In-Store &amp; Cake Enquiries
            </p>
            <h3 className="mt-1 font-serif text-3xl font-normal text-[#2E201C]">
              Bakery Enquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white p-2.5 text-[#6E5B55] shadow-sm transition-colors hover:text-[#2E201C]"
            aria-label="Close enquiry dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="py-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h4 className="mt-4 font-serif text-3xl text-[#2E201C]">
                Enquiry Ready to Send
              </h4>
              <p className="mx-auto mt-2 max-w-sm text-sm font-light leading-relaxed text-[#6E5B55]">
                Send your enquiry directly to our Siddhapudur bakery team on
                WhatsApp or call us to confirm availability.
              </p>

              {/* Customized Enquiry Summary Table */}
              <div className="mt-6 overflow-hidden rounded-2xl bg-[#FCF9F4] text-left ring-1 ring-[#C9A87C]/25">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF0F2] text-[#8C525C]">
                      <th className="px-4 py-2.5 font-medium" colSpan={2}>
                        Enquiry Summary
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E201C]/10">
                    <tr>
                      <td className="px-4 py-2.5 text-[#6E5B55]">Enquiry For</td>
                      <td className="px-4 py-2.5 font-medium text-[#2E201C]">
                        {topic}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-[#6E5B55]">Guest</td>
                      <td className="px-4 py-2.5 font-medium text-[#2E201C]">
                        {name} · <span className="tabular-nums">{phone}</span>
                      </td>
                    </tr>
                    {visitDate.trim() && (
                      <tr>
                        <td className="px-4 py-2.5 text-[#6E5B55]">
                          Visit / Date
                        </td>
                        <td className="px-4 py-2.5 font-medium text-[#2E201C]">
                          {visitDate}
                        </td>
                      </tr>
                    )}
                    {notes.trim() && (
                      <tr>
                        <td className="px-4 py-2.5 text-[#6E5B55]">Details</td>
                        <td className="px-4 py-2.5 font-medium text-[#2E201C]">
                          {notes}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#8C525C] py-3.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E201C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FAF0F2] py-3.5 text-xs font-medium text-[#8C525C] transition-colors hover:bg-[#F2E0E4]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Bakery Directly</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Customized Store Details Table */}
              <div className="overflow-hidden rounded-2xl bg-[#FCF9F4] ring-1 ring-[#C9A87C]/25">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF0F2] text-left text-[#8C525C]">
                      <th className="px-4 py-2.5 font-medium">
                        Store Counter
                      </th>
                      <th className="px-4 py-2.5 text-right font-medium">
                        Walk-In Bakery
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E201C]/10 text-[#6E5B55]">
                    <tr>
                      <td className="px-4 py-2.5">Location</td>
                      <td className="px-4 py-2.5 text-right font-medium text-[#2E201C]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#8C525C]" />
                          797, VKK Menon Rd, Siddhapudur
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5">Hours</td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#2E201C]">
                        Daily · 9:00 AM – 11:00 PM
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5">Direct Line</td>
                      <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#8C525C]">
                        {BUSINESS_INFO.phoneDisplay}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#6E5B55]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ananya"
                    className="mt-1.5 w-full rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 placeholder:text-[#9E8B85] focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E5B55]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="mt-1.5 w-full rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 placeholder:text-[#9E8B85] focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Custom Styled Dropdown (Replaces native <select>) */}
                <div ref={dropdownRef} className="relative">
                  <label className="block text-xs font-medium text-[#6E5B55]">
                    Enquiry For
                  </label>
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={topicOpen}
                    onClick={() => setTopicOpen((prev) => !prev)}
                    className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-left text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 transition-colors hover:bg-[#FAF0F2] focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                  >
                    <span className="truncate font-medium">{topic}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8C525C] transition-transform duration-200 ${
                        topicOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {topicOpen && (
                    <ul
                      role="listbox"
                      aria-label="Enquiry For Options"
                      className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl bg-[#FFFFFF] p-1.5 shadow-xl ring-1 ring-[#2E201C]/10"
                    >
                      {ENQUIRY_OPTIONS.map((option) => {
                        const isSelected = option.label === topic;
                        return (
                          <li key={option.label}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setTopic(option.label);
                                setTopicOpen(false);
                              }}
                              className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? 'bg-[#FAF0F2] text-[#8C525C]'
                                  : 'text-[#2E201C] hover:bg-[#FCF9F4]'
                              }`}
                            >
                              <div>
                                <p className="text-xs font-medium">
                                  {option.label}
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#6E5B55]">
                                  {option.subtitle}
                                </p>
                              </div>
                              {isSelected && (
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C525C]" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6E5B55]">
                    Preferred Visit / Event Date
                  </label>
                  <input
                    type="text"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    placeholder="e.g., Saturday 6 PM"
                    className="mt-1.5 w-full rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 placeholder:text-[#9E8B85] focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6E5B55]">
                  Flavor, Weight or Message
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us what cake, brownies, cupcakes, or flavor you'd like to enquire about..."
                  className="mt-1.5 w-full rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 placeholder:text-[#9E8B85] focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#8C525C] px-6 py-3.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#2E201C]"
                >
                  <span>Prepare Enquiry</span>
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF0F2] px-5 py-3.5 text-xs font-medium text-[#8C525C] transition-colors hover:bg-[#F2E0E4]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
