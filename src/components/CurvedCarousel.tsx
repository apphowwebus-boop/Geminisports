import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UniformItem } from '../types/uniform';
import { BrandCrestSvg } from './BrandLogo';
import { UniformThumbnail } from './UniformThumbnail';

interface CurvedCarouselProps {
  items: UniformItem[];
  equippedItemId: string;
  equippedColorwayIndex: number;
  disabled?: boolean;
  onSelectItem: (item: UniformItem) => void;
  onHoverItem?: (item: UniformItem | null) => void;
}

// Arc slots flanking the unobstructed central athlete: +1 is the foreground active spotlight slot
const ARC_SLOTS = [-3, -2, -1, 1, 2, 3];

export const CurvedCarousel: React.FC<CurvedCarouselProps> = ({
  items,
  equippedItemId,
  equippedColorwayIndex,
  disabled = false,
  onSelectItem,
  onHoverItem,
}) => {
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440,
  );
  const wheelAccumRef = useRef(0);
  const lastStepTimeRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const currentIdx = Math.max(
    0,
    items.findIndex((i) => i.id === equippedItemId),
  );

  const stepAndAutoEquip = (dir: -1 | 1) => {
    if (items.length <= 1) return;
    const nextIdx = (currentIdx + dir + items.length) % items.length;
    onSelectItem(items[nextIdx]);
  };

  // Horizontal trackpad scroll, Shift+Wheel, drag, or Left/Right keys spin the uniform ring & auto-change outfit
  // while leaving normal vertical page scrolling free to explore all 5 sections below!
  useEffect(() => {
    if (disabled || items.length <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      if (window.scrollY > 120) return;
      const targetEl = e.target as HTMLElement | null;
      const onCarouselCard = Boolean(targetEl?.closest('[data-carousel-card="true"]'));
      const isHorizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalIntent && !onCarouselCard) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;
      e.preventDefault();

      const now = performance.now();
      wheelAccumRef.current += delta;

      if (Math.abs(wheelAccumRef.current) >= 42 && now - lastStepTimeRef.current > 150) {
        const dir: -1 | 1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastStepTimeRef.current = now;
        stepAndAutoEquip(dir);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepAndAutoEquip(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepAndAutoEquip(-1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [disabled, items, currentIdx]);

  if (items.length === 0) return null;

  const isCompact = viewportWidth < 900;
  const isNarrow = viewportWidth < 640;

  // Map items relative to currentIdx so currentIdx always sits at foreground slot +1 (right beside the model)
  const slotsToRender = isNarrow ? [-1, 1] : isCompact ? [-2, -1, 1, 2] : ARC_SLOTS;
  const slotToOffset: Record<number, number> = {
    1: 0,
    2: 1,
    3: 2,
    [-1]: -1,
    [-2]: -2,
    [-3]: -3,
  };

  const visibleCards = slotsToRender
    .map((slot) => {
      if (items.length <= 3 && Math.abs(slot) > 1) return null;
      if (items.length <= 5 && Math.abs(slot) > 2) return null;
      const relOffset = slotToOffset[slot] ?? 0;
      const itemIndex = ((currentIdx + relOffset) % items.length + items.length) % items.length;
      return { slot, item: items[itemIndex], isActiveSlot: slot === 1 };
    })
    .filter(Boolean) as { slot: number; item: UniformItem; isActiveSlot: boolean }[];

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 42) {
      stepAndAutoEquip(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
      style={{ perspective: '1450px' }}
    >
      {/* Left / Right stylish obsidian-gold studio arc steppers */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => stepAndAutoEquip(-1)}
            aria-label="Previous uniform"
            className="pointer-events-auto absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0B0F19]/80 hover:bg-amber-400 border border-amber-400/50 shadow-xl backdrop-blur-md flex items-center justify-center text-white hover:text-slate-950 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepAndAutoEquip(1)}
            aria-label="Next uniform"
            className="pointer-events-auto absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0B0F19]/80 hover:bg-amber-400 border border-amber-400/50 shadow-xl backdrop-blur-md flex items-center justify-center text-white hover:text-slate-950 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Curved 3D Arc of Smoked-Obsidian & Gold Studio Cards */}
      <div
        onPointerLeave={() => onHoverItem?.(null)}
        className="pointer-events-none relative w-full h-full flex items-center justify-center"
      >
        {visibleCards.map(({ slot, item, isActiveSlot }) => {
          const absSlot = Math.abs(slot);
          const sign = slot < 0 ? -1 : 1;

          const baseX = isNarrow
            ? 128
            : isCompact
              ? absSlot === 1
                ? 226
                : 380
              : absSlot === 1
                ? 304
                : absSlot === 2
                  ? 496
                  : 646;

          const translateX = sign * baseX;
          const translateZ = absSlot === 1 ? 26 : absSlot === 2 ? -95 : -220;
          const translateY = absSlot === 1 ? 26 : absSlot === 2 ? 14 : 0;
          const rotateY = sign * (absSlot === 1 ? -14 : absSlot === 2 ? -28 : -42);
          const scale = isNarrow
            ? 0.8
            : absSlot === 1
              ? 1
              : absSlot === 2
                ? 0.82
                : 0.65;
          const opacity = absSlot === 1 ? 1 : absSlot === 2 ? 0.88 : 0.68;
          const zIndex = absSlot === 1 ? 25 : absSlot === 2 ? 18 : 12;

          const activeColorway = isActiveSlot
            ? item.colorways[equippedColorwayIndex] || item.colorways[0]
            : item.colorways[0];

          return (
            <button
              key={`${slot}-${item.id}`}
              type="button"
              data-carousel-card="true"
              onClick={() => onSelectItem(item)}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') onHoverItem?.(item);
              }}
              onFocus={() => onHoverItem?.(item)}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`pointer-events-auto group absolute flex flex-col items-center justify-between text-center rounded-[20px] p-2 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                isNarrow ? 'w-[132px] h-[174px]' : 'w-[168px] h-[212px]'
              } ${
                isActiveSlot
                  ? 'spatial-card-glass-active -translate-y-1'
                  : 'spatial-card-glass hover:border-amber-400/45 hover:-translate-y-1'
              }`}
              aria-pressed={isActiveSlot}
              aria-label={`Equip ${item.name}`}
            >
              {/* Colorway-Reactive Spotlight Underglow on Active Card */}
              {isActiveSlot && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-28 h-5 rounded-full blur-lg opacity-65 transition-colors duration-500"
                  style={{
                    background: `radial-gradient(ellipse at center, ${
                      activeColorway?.primary || '#F8C300'
                    }cc 0%, transparent 72%)`,
                  }}
                />
              )}

              {/* Subtle Gold Top Highlight Bar on Active Card */}
              {isActiveSlot && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-6 h-[2px] rounded-b-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                />
              )}

              {/* Studio Product Tile */}
              <div className="relative w-full flex-1 rounded-[14px] bg-[#E3E7EE] ring-1 ring-white/20 flex items-center justify-center overflow-hidden shadow-inner">
                <div className="pointer-events-none absolute top-1.5 right-1.5 z-10 rounded bg-[#0B0F19]/88 px-1 py-0.5 shadow-sm border border-white/10">
                  <BrandCrestSvg className="w-8 h-3" />
                </div>
                <UniformThumbnail
                  item={item}
                  colorway={activeColorway}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Sleek Smoked-Obsidian Footer Label */}
              <div className="w-full pt-2 pb-0.5 px-1 flex items-center justify-center gap-1.5">
                {isActiveSlot && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                )}
                <p
                  className={`text-[12px] font-bold leading-tight truncate ${
                    isActiveSlot ? 'text-amber-300' : 'text-white/95'
                  }`}
                >
                  {item.name}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
