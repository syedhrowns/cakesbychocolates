import { useEffect, useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: (subject?: string) => void;
}

const NAV_LINKS = [
  { id: 'story', label: 'Our Story', href: '#story' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'cupcakes', label: 'Cupcakes', href: '#cupcakes' },
  { id: 'signatures', label: 'Signature Cakes', href: '#signatures' },
  { id: 'visit', label: 'Visit Us', href: '#visit' },
];

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const detectActiveSection = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY + winHeight >= docHeight - 60) {
        setActiveSection('visit');
        return;
      }

      const offset = 150;
      let current = '';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          current = link.id;
          break;
        }
      }

      if (!current) {
        for (const link of NAV_LINKS) {
          const el = document.getElementById(link.id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = link.id;
          }
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(detectActiveSection);
    };

    detectActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 py-4 backdrop-blur-md shadow-[0_1px_0_rgba(46,32,28,0.06)]">
      <div className="flex w-full items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        {/* Far Left: Brand Name */}
        <div className="flex min-w-0 justify-start">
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
        </div>

        {/* Center: 5 Navigation Links with Smooth Color-Change ScrollSpy */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center justify-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap py-2 text-sm transition-colors duration-300 ${
                  isActive
                    ? 'font-semibold text-[#9A4256]'
                    : 'font-normal text-[#7D6B65] hover:text-[#2E201C]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Far Right: Enquiry Button + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCF9F4] text-[#2E201C] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="bg-[#FFFFFF] px-6 py-5 shadow-md lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-sm transition-colors duration-300 ${
                    isActive
                      ? 'font-semibold text-[#9A4256]'
                      : 'font-normal text-[#7D6B65] hover:text-[#2E201C]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
