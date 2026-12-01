import React, { useEffect, useState } from 'react';
import { EquippedKit, UniformCategory, UniformItem } from '../types/uniform';
import { BrandCrestSvg } from './BrandLogo';

interface CenterStudioModelProps {
  kit: EquippedKit;
  activeCategory: UniformCategory;
  previewItem?: UniformItem | null;
}

export const CenterStudioModel: React.FC<CenterStudioModelProps> = ({
  kit,
  activeCategory,
  previewItem = null,
}) => {
  const [imgError, setImgError] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const activeSlot = (() => {
    if (activeCategory === 'bags' || kit.showBagOnStage) {
      return kit.bag;
    }
    if (activeCategory === 'footwear') {
      return kit.footwear;
    }
    if (activeCategory === 'moto_touring' || kit.activeTopLayer === 'moto_touring') {
      return kit.motoTouring;
    }
    if (
      activeCategory === 'moto_leather' ||
      activeCategory === 'motorbike' ||
      kit.activeTopLayer === 'moto_leather'
    ) {
      return kit.motorbike;
    }
    if (kit.activeTopLayer === 'streetwear') {
      return kit.streetwear;
    }
    if (kit.activeTopLayer === 'tracksuit') {
      return kit.tracksuit;
    }
    return kit.top;
  })();

  const displayItem = previewItem || activeSlot.item;
  const displayColorwayIndex =
    previewItem && previewItem.id !== activeSlot.item.id ? 0 : activeSlot.colorwayIndex;

  const activeModelUrl = displayItem.modelImageUrl;
  const activeColorway = displayItem.colorways[displayColorwayIndex] || displayItem.colorways[0];
  const rimAccent = activeColorway?.primary || '#F8C300';
  const rimTrim = activeColorway?.trim || '#F8C300';

  useEffect(() => {
    setImgError(false);
  }, [activeModelUrl]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const isFootwearFocus = activeCategory === 'footwear';

  // Cursor-driven specular glass glint coordinates
  const glintX = 50 + parallax.x * 28;
  const glintY = 26 + parallax.y * 22;

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none pt-20 pb-20"
      aria-label="DARSA IMPEX live fitting studio model"
    >
      {/* Ambient Color-Reactive Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] sm:w-[370px] h-[460px] rounded-full blur-3xl opacity-40 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${rimAccent}66 0%, ${rimTrim}22 48%, transparent 74%)`,
        }}
      />

      {/* Sculptural Floor Horizon Reflection Underglow Beneath Pedestal Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] w-[240px] sm:w-[270px] h-9 rounded-full blur-xl opacity-55 transition-colors duration-500"
        style={{
          background: `radial-gradient(ellipse at center, ${rimAccent}99 0%, transparent 72%)`,
        }}
      />

      {/* Sculptural 3D-Tilt Obsidian & Color-Reactive Rim Showcase Frame */}
      <div
        className="relative z-10 w-[228px] sm:w-[272px] md:w-[300px] h-[min(54vh,440px)] rounded-[28px] p-[1.5px] shadow-[0_36px_80px_-12px_rgba(0,0,0,0.88)] transition-transform duration-300 ease-out"
        style={{
          background: `linear-gradient(155deg, ${rimTrim}cc 0%, rgba(255,255,255,0.28) 45%, ${rimAccent}aa 100%)`,
          transform: `perspective(1000px) translate3d(${parallax.x * -7}px, ${
            isFootwearFocus ? -6 : 6
          }px, 0) rotateY(${parallax.x * 5}deg) rotateX(${parallax.y * -3.5}deg) scale(${
            isFootwearFocus ? 1.03 : 1
          })`,
        }}
      >
        {/* Inner Smoked-Obsidian Chassis */}
        <div className="relative w-full h-full rounded-[26.5px] p-2 bg-[#090D16]/85 backdrop-blur-xl flex flex-col">
          {/* Precision Architectural Corner Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-amber-400/90 rounded-tl-md z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-amber-400/90 rounded-tr-md z-20"
          />

          {/* Studio Portrait Viewport */}
          <div className="relative flex-1 w-full rounded-[19px] overflow-hidden bg-gradient-to-b from-[#EDF1F6] via-[#E1E6EE] to-[#CBD2DC] shadow-inner">
            {!imgError ? (
              <img
                key={activeModelUrl}
                src={activeModelUrl}
                alt={`${displayItem.name} worn by DARSA IMPEX Studio Model`}
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setImgError(true)}
                className={`w-full h-full object-cover ${
                  isFootwearFocus ? 'object-bottom' : 'object-top'
                } select-none animate-[fadeIn_280ms_ease-out]`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-600">
                Studio model preview
              </div>
            )}

            {/* Cursor-Reactive Specular Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle 190px at ${glintX}% ${glintY}%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.08) 42%, transparent 72%)`,
              }}
            />

            {/* Subtle Bottom Vignette Blending Image Smoothly Into Obsidian Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080C15]/95 via-[#080C15]/50 to-transparent"
            />

            {/* Sleek Lookbook Caption Strip */}
            <div className="pointer-events-none absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-amber-400 truncate">
                  {displayItem.sport}
                </p>
                <p className="text-[11.5px] font-bold text-white leading-tight truncate">
                  {displayItem.name}
                </p>
              </div>
              <div className="rounded-md bg-[#0B0F19]/90 border border-white/15 px-1.5 py-0.5 shrink-0">
                <BrandCrestSvg className="w-9 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
