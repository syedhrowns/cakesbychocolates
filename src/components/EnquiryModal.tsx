import { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Phone, CheckCircle2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/patisserieData';

interface EnquiryModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

const ENQUIRY_TYPES = [
  'Custom Celebration Cake',
  'Assorted Cupcakes Box (₹40/pc)',
  'Brownies & Choco Lava',
  'Visit / Walk-In Tasting',
];

export function EnquiryModal({
  open,
  initialSubject,
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_TYPES[0]);
  const [visitDate, setVisitDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      if (initialSubject) {
        setNotes(initialSubject);
        const lower = initialSubject.toLowerCase();
        if (lower.includes('cupcake')) {
          setTopic(ENQUIRY_TYPES[1]);
        } else if (
          lower.includes('brownie') ||
          lower.includes('lava') ||
          lower.includes('hot chocolate') ||
          lower.includes('tres leches')
        ) {
          setTopic(ENQUIRY_TYPES[2]);
        } else if (lower.includes('visit')) {
          setTopic(ENQUIRY_TYPES[3]);
        } else {
          setTopic(ENQUIRY_TYPES[0]);
        }
      } else {
        setTopic(ENQUIRY_TYPES[0]);
      }
    }
  }, [open, initialSubject]);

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
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-[#FFFFFF] text-[#2E201C] shadow-2xl"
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

        <div className="max-h-[80vh] overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h4 className="mt-4 font-serif text-3xl text-[#2E201C]">
                Enquiry Ready to Send
              </h4>
              <p className="mx-auto mt-2 max-w-sm text-sm font-light leading-relaxed text-[#6E5B55]">
                Since we serve guests directly from our Siddhapudur bakery, send
                your note straight to our team on WhatsApp or give us a quick
                call.
              </p>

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
              <div className="rounded-2xl bg-[#FCF9F4] p-4 text-xs text-[#6E5B55]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C525C]" />
                  <span>
                    <strong className="font-medium text-[#2E201C]">
                      Walk-In Bakery:
                    </strong>{' '}
                    {BUSINESS_INFO.fullAddress}
                  </span>
                </div>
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
                <div>
                  <label className="block text-xs font-medium text-[#6E5B55]">
                    Enquiry For
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl bg-[#FCF9F4] px-3.5 py-2.5 text-sm text-[#2E201C] ring-1 ring-[#2E201C]/10 focus:outline-none focus:ring-2 focus:ring-[#8C525C]"
                  >
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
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
