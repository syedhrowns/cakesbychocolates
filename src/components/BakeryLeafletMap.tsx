import { useEffect, useRef, useState } from 'react';
import type LType from 'leaflet';
import { Compass, Hand, Lock, RotateCcw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/patisserieData';

export function BakeryLeafletMap() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LType.Map | null>(null);
  const markerRef = useRef<LType.Marker | null>(null);

  const [shouldMount, setShouldMount] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPanActive, setIsPanActive] = useState(false);

  const BAKERY_COORDS = BUSINESS_INFO.coordinates;
  const DEFAULT_ZOOM = 16;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldMount) return;
    let isMounted = true;
    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.innerWidth < 1024 || 'ontouchstart' in window);
    setIsMobile(isTouchDevice);

    let timer1: number | undefined;
    let timer2: number | undefined;

    const handleResize = () => {
      mapInstanceRef.current?.invalidateSize();
    };

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;

      const leafletModule = await import('leaflet');
      const L = (leafletModule.default || leafletModule) as typeof LType;

      if (!isMounted || !mapContainerRef.current) return;

      const map = L.map(mapContainerRef.current, {
        center: BAKERY_COORDS,
        zoom: DEFAULT_ZOOM,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: !isTouchDevice,
      });

      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        subdomains: 'abc',
        className: 'bakery-map-tiles',
      }).addTo(map);

      // Single Locked Branded WebP Logo Pin for Cakes by Chocolates
      const iconHtml = `
        <div class="bakery-pin-pulse relative flex items-center justify-center">
          <div class="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] p-1.5 shadow-lg ring-2 ring-[#881928]">
            <img src="${BUSINESS_INFO.mark}" alt="${BUSINESS_INFO.name}" class="h-full w-full object-contain" />
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-bakery-marker',
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -24],
      });

      const marker = L.marker(BAKERY_COORDS, { icon: customIcon }).addTo(map);
      markerRef.current = marker;

      const popupHtml = `
        <div class="p-4 max-w-[260px] font-sans bg-[#FFFFFF]">
          <div class="text-[10px] font-medium uppercase tracking-[0.16em] text-[#881928] mb-1">
            Walk-In Bakery · Own Delivery
          </div>
          <h4 class="font-serif text-lg font-medium text-[#261411] leading-snug mb-1">
            ${BUSINESS_INFO.name}
          </h4>
          <p class="text-xs text-[#5E4642] leading-relaxed">
            ${BUSINESS_INFO.fullAddress}
          </p>
        </div>
      `;

      marker.bindPopup(popupHtml);

      timer1 = window.setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 150);

      timer2 = window.setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 500);

      window.addEventListener('resize', handleResize);
    }

    initMap();

    return () => {
      isMounted = false;
      if (timer1) window.clearTimeout(timer1);
      if (timer2) window.clearTimeout(timer2);
      window.removeEventListener('resize', handleResize);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [shouldMount]);

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleResetView = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo(BAKERY_COORDS, DEFAULT_ZOOM, {
      duration: 0.9,
    });
  };

  const handleTogglePan = () => {
    if (!mapInstanceRef.current) return;
    if (isPanActive) {
      mapInstanceRef.current.dragging.disable();
      setIsPanActive(false);
    } else {
      mapInstanceRef.current.dragging.enable();
      setIsPanActive(true);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative min-h-[360px] w-full flex-1 overflow-hidden rounded-2xl bg-[#FFF9F9]"
    >
      {shouldMount ? (
        <div ref={mapContainerRef} className="h-full min-h-[360px] w-full" />
      ) : (
        <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-3 bg-[#FFF9F9]">
          <Compass className="h-7 w-7 text-[#B51A2E]" />
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#5E4642]">
            Loading Siddhapudur Map...
          </span>
        </div>
      )}

      {/* Mobile Pan / Scroll Lock Toggle */}
      {shouldMount && isMobile && (
        <div className="absolute top-3 left-3 z-20">
          <button
            type="button"
            onClick={handleTogglePan}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium shadow-md transition-colors ${
              isPanActive
                ? 'bg-[#881928] text-[#FFFFFF]'
                : 'bg-[#FFFFFF]/95 text-[#261411] ring-1 ring-[#261411]/10 backdrop-blur-sm'
            }`}
            aria-label={
              isPanActive ? 'Lock map and scroll page' : 'Enable pan map'
            }
          >
            {isPanActive ? (
              <>
                <Lock className="h-3 w-3" />
                <span>Lock Map</span>
              </>
            ) : (
              <>
                <Hand className="h-3 w-3 text-[#B51A2E]" />
                <span>Pan Map</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Top-Right Palette-Matched Map Controls */}
      {shouldMount && (
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleZoomIn}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF]/95 text-base font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 backdrop-blur-sm transition-colors hover:bg-[#FAF2F3] hover:text-[#881928]"
            aria-label="Zoom In"
          >
            +
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF]/95 text-base font-medium text-[#261411] shadow-sm ring-1 ring-[#261411]/10 backdrop-blur-sm transition-colors hover:bg-[#FAF2F3] hover:text-[#881928]"
            aria-label="Zoom Out"
          >
            &minus;
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFFFF]/95 text-[#261411] shadow-sm ring-1 ring-[#261411]/10 backdrop-blur-sm transition-colors hover:bg-[#FAF2F3] hover:text-[#881928]"
            aria-label="Reset Map View"
            title="Center on Cakes by Chocolates"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
