import React, { useEffect, useState } from 'react';
import { Colorway, UniformItem } from '../types/uniform';

interface HeroActiveBackdropProps {
  activeItem: UniformItem;
  colorway?: Colorway;
}

export const HeroActiveBackdrop: React.FC<HeroActiveBackdropProps> = ({
  activeItem,
  colorway,
}) => {
  const [liveTime, setLiveTime] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    let rafId = 0;
    let lastTick = 0;
    const tick = (now: number) => {
      if (!mq.matches && now - lastTick > 42) {
        lastTick = now;
        setLiveTime(now * 0.00045);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  const driftX = reducedMotion ? 0 : Math.sin(liveTime) * 1.3;
  const driftY = reducedMotion ? 0 : Math.cos(liveTime * 0.85) * 0.85;
  const scale = reducedMotion ? 1.03 : 1.05 + (Math.sin(liveTime * 0.7) + 1) * 0.015;

  const accentGlow = colorway?.primary || '#F8C300';
  const trimGlow = colorway?.trim || '#F8C300';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#060912]"
    >
      {/* Active Rider / Athlete Live Scene matching selected product */}
      <div
        key={activeItem.actionBackdropUrl}
        className="absolute inset-0 will-change-transform animate-[fadeIn_450ms_ease-out]"
        style={{
          transform: `translate3d(${driftX}%, ${driftY}%, 0) scale(${scale})`,
        }}
      >
        <img
          src={activeItem.actionBackdropUrl}
          alt={`${activeItem.name} live action backdrop`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
          style={{
            objectPosition: activeItem.actionBackdropPosition || '50% 25%',
          }}
        />
      </div>

      {/* Balanced Atmospheric Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 9, 18, 0.34) 0%, rgba(6, 9, 18, 0.08) 42%, rgba(6, 9, 18, 0.2) 72%, rgba(6, 9, 18, 0.65) 100%)',
        }}
      />

      {/* Dual-Tone Studio Spotlight Cones Reactive to Product Colorway */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[78vw] h-[55vh] opacity-30 blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 18%, ${accentGlow}55 0%, ${trimGlow}22 45%, transparent 75%)`,
        }}
      />

      {/* Subtle Kinetic Horizon Light Streaks for Track & Sport Depth */}
      <div className="hero-speed-streak absolute inset-x-[-10%] top-[46%] h-px opacity-30 transition-colors duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${trimGlow}66 35%, ${accentGlow}99 55%, transparent 100%)`,
        }}
      />
      <div
        className="hero-speed-streak absolute inset-x-[-15%] top-[62%] h-[2px] opacity-20 blur-[1px] transition-colors duration-500"
        style={{
          animationDelay: '-3.5s',
          background: `linear-gradient(90deg, transparent 0%, ${accentGlow}88 45%, ${trimGlow}66 70%, transparent 100%)`,
        }}
      />
    </div>
  );
};
