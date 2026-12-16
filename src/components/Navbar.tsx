import { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: (subject?: string) => void;
}

const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Cupcakes', href: '#cupcakes' },
  { label: 'Signature Cakes', href: '#signatures' },
  { label: 'Visit Us', href: '#visit' },
];

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 py-4 backdrop-blur-md shadow-[0_1px_0_rgba(46,32,28,0.06)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-10">
        {/* Monogram & Wordmark */}
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF0F2] font-serif text-sm font-semibold tracking-wider text-[#8C525C] transition-colors group-hover:bg-[#F4E3E6]">
            C·C
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-serif text-lg font-medium tracking-[0.01em] text-[#2E201C] sm:text-xl">
              Cakes by Chocolates
            </span>
            <span className="block truncate text-[11px] font-normal text-[#8C525C]">
              Siddhapudur, Coimbatore
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6E5B55] transition-colors duration-200 hover:text-[#8C525C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#8C525C] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#2E201C]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Enquiry</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCF9F4] text-[#2E201C] md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="bg-[#FFFFFF] px-6 py-5 shadow-md md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#6E5B55] transition-colors hover:text-[#8C525C]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
