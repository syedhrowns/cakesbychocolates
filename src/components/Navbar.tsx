import { useEffect, useRef, useState } from 'react';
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

interface LinkBox {
  left: number;
  width: number;
  center: number;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [waveState, setWaveState] = useState<{
    x: number;
    halfWidth: number;
    opacity: number;
    navWidth: number;
  }>({ x: -120, halfWidth: 55, opacity: 0, navWidth: 500 });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const boxesRef = useRef<Record<string, LinkBox>>({});
  const navWidthRef = useRef<number>(500);

  const targetRef = useRef<{ x: number; halfWidth: number; opacity: number }>({
    x: -120,
    halfWidth: 55,
    opacity: 0,
  });
  const currentRef = useRef<{ x: number; halfWidth: number; opacity: number }>({
    x: -120,
    halfWidth: 55,
    opacity: 0,
  });

  useEffect(() => {
    const measureNav = () => {
      if (navRef.current) {
        navWidthRef.current = navRef.current.offsetWidth || 500;
      }
      const nextBoxes: Record<string, LinkBox> = {};
      for (const link of NAV_LINKS) {
        const el = linkRefs.current[link.id];
        if (el) {
          nextBoxes[link.id] = {
            left: el.offsetLeft,
            width: el.offsetWidth,
            center: el.offsetLeft + el.offsetWidth / 2,
          };
        }
      }
      boxesRef.current = nextBoxes;
    };

    const computeScrollTarget = () => {
      const scrollY = window.scrollY;
      const winHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const boxes = boxesRef.current;

      const sectionRects = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        return {
          id: link.id,
          top: el ? el.getBoundingClientRect().top + scrollY : 0,
          height: el ? el.offsetHeight : 0,
        };
      });

      const triggerY = scrollY + 150;
      const firstTop = sectionRects[0]?.top ?? 600;

      // In Hero before Our Story: fade wave softly off to the left of Our Story
      if (triggerY < firstTop - 160) {
        const storyBox = boxes['story'];
        targetRef.current = {
          x: storyBox ? storyBox.left - 30 : -40,
          halfWidth: storyBox ? storyBox.width * 0.72 : 55,
          opacity: 0,
        };
        setActiveSection('');
        return;
      }

      // Near bottom of page -> Visit Us
      if (scrollY + winHeight >= docHeight - 60) {
        const visitBox = boxes['visit'];
        if (visitBox) {
          targetRef.current = {
            x: visitBox.center,
            halfWidth: visitBox.width * 0.78,
            opacity: 1,
          };
        }
        setActiveSection('visit');
        return;
      }

      // Smoothly plateau inside each section and glide continuously across the transition band into the next
      let continuousIdx = 0;
      let discreteId = NAV_LINKS[0].id;

      for (let i = 0; i < sectionRects.length; i++) {
        const curr = sectionRects[i];
        const next = sectionRects[i + 1];

        if (!next) {
          continuousIdx = i;
          discreteId = curr.id;
          break;
        }

        if (triggerY < next.top) {
          const span = Math.max(1, next.top - curr.top);
          const transitionZone = Math.min(240, span * 0.3);
          const transitionStart = next.top - transitionZone;

          if (triggerY <= transitionStart) {
            continuousIdx = i;
            discreteId = curr.id;
          } else {
            const rawT = (triggerY - transitionStart) / transitionZone;
            const easedT = rawT * rawT * (3 - 2 * rawT); // smoothstep
            continuousIdx = i + easedT;
            discreteId = rawT < 0.5 ? curr.id : next.id;
          }
          break;
        }
      }

      const lowerIdx = Math.floor(continuousIdx);
      const upperIdx = Math.min(NAV_LINKS.length - 1, Math.ceil(continuousIdx));
      const frac = continuousIdx - lowerIdx;

      const lowerBox = boxes[NAV_LINKS[lowerIdx].id];
      const upperBox = boxes[NAV_LINKS[upperIdx].id];

      if (lowerBox && upperBox) {
        const interpX =
          lowerBox.center + (upperBox.center - lowerBox.center) * frac;
        const interpHalf =
          (lowerBox.width + (upperBox.width - lowerBox.width) * frac) * 0.78;

        // Smooth fade-in as user leaves Hero into Our Story
        const entryOpacity =
          triggerY < firstTop
            ? Math.max(0, Math.min(1, (triggerY - (firstTop - 160)) / 160))
            : 1;

        targetRef.current = {
          x: interpX,
          halfWidth: interpHalf,
          opacity: entryOpacity,
        };
      }

      setActiveSection(discreteId);
    };

    let animId = 0;
    const tick = () => {
      const target = targetRef.current;
      const curr = currentRef.current;

      const dx = target.x - curr.x;
      const dw = target.halfWidth - curr.halfWidth;
      const doOpacity = target.opacity - curr.opacity;

      if (
        Math.abs(dx) > 0.15 ||
        Math.abs(dw) > 0.15 ||
        Math.abs(doOpacity) > 0.005
      ) {
        curr.x += dx * 0.16;
        curr.halfWidth += dw * 0.16;
        curr.opacity += doOpacity * 0.18;

        setWaveState({
          x: curr.x,
          halfWidth: curr.halfWidth,
          opacity: curr.opacity,
          navWidth: navWidthRef.current,
        });
      }

      animId = window.requestAnimationFrame(tick);
    };

    measureNav();
    computeScrollTarget();
    currentRef.current = { ...targetRef.current };
    setWaveState({
      ...currentRef.current,
      navWidth: navWidthRef.current,
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureNav();
        computeScrollTarget();
      });
    }

    const onScrollOrResize = () => {
      measureNav();
      computeScrollTarget();
    };

    window.addEventListener('scroll', computeScrollTarget, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('scroll', computeScrollTarget);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const buildNavTextGradient = () => {
    const { x, halfWidth, opacity } = waveState;
    if (opacity <= 0.01) {
      return 'linear-gradient(90deg, #7D6B65 0%, #7D6B65 100%)';
    }

    const leftEdge = Math.round(x - halfWidth);
    const leftCore = Math.round(x - halfWidth * 0.48);
    const rightCore = Math.round(x + halfWidth * 0.48);
    const rightEdge = Math.round(x + halfWidth);

    // Blend smoothly between muted taupe (#7D6B65) and rich damask rose (#9A3850)
    const rPeak = Math.round(125 + (154 - 125) * opacity);
    const gPeak = Math.round(107 + (56 - 107) * opacity);
    const bPeak = Math.round(101 + (80 - 101) * opacity);
    const peakColor = `rgb(${rPeak}, ${gPeak}, ${bPeak})`;

    const rMid = Math.round(125 + (176 - 125) * opacity);
    const gMid = Math.round(107 + (86 - 107) * opacity);
    const bMid = Math.round(101 + (106 - 101) * opacity);
    const midColor = `rgb(${rMid}, ${gMid}, ${bMid})`;

    return `linear-gradient(90deg, #7D6B65 ${leftEdge}px, ${midColor} ${leftCore}px, ${peakColor} ${Math.round(
      x
    )}px, ${midColor} ${rightCore}px, #7D6B65 ${rightEdge}px)`;
  };

  const sharedGradient = buildNavTextGradient();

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

        {/* Center: 5 Navigation Links Sharing One Continuous Fluid Color Wave */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="relative hidden items-center justify-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const box = boxesRef.current[link.id];
            const linkLeft = box ? box.left : 0;

            return (
              <a
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                aria-current={isActive ? 'page' : undefined}
                className="whitespace-nowrap py-2 text-sm font-medium transition-opacity duration-200 hover:opacity-80"
                style={{
                  backgroundImage: sharedGradient,
                  backgroundSize: `${waveState.navWidth}px 100%`,
                  backgroundPosition: `-${linkLeft}px 0`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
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
                      ? 'font-semibold text-[#9A3850]'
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
