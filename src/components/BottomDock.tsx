import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Plus, SlidersHorizontal } from 'lucide-react';
import { UniformItem } from '../types/uniform';
import { UniformThumbnail } from './UniformThumbnail';

interface BottomDockProps {
  activeItem: UniformItem;
  activeColorwayIndex: number;
  squadNumber: string;
  teamName: string;
  showBagOnStage: boolean;
  onSelectColorway: (index: number) => void;
  onChangeSquadNumber: (val: string) => void;
  onChangeTeamName: (val: string) => void;
  onToggleBagOnStage: () => void;
  onAddToQuote: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeItem,
  activeColorwayIndex,
  squadNumber,
  teamName,
  showBagOnStage,
  onSelectColorway,
  onChangeSquadNumber,
  onChangeTeamName,
  onToggleBagOnStage,
  onAddToQuote,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showCustomPrint, setShowCustomPrint] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeColorway = activeItem.colorways[activeColorwayIndex] || activeItem.colorways[0];

  const handleAdd = () => {
    onAddToQuote();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  if (collapsed) {
    return (
      <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B0F19]/88 hover:bg-[#0B0F19] backdrop-blur-xl border border-amber-400/50 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] text-xs font-semibold text-white whitespace-nowrap transition-colors"
        >
          <ChevronUp className="w-3.5 h-3.5 text-amber-400" />
          <span>Show Studio Dock</span>
        </button>
      </div>
    );
  }

  return (
    <div className="pointer-events-auto absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(860px,94vw)] flex flex-col items-center gap-2">
      {/* Optional Popover for Live 3D Squad Number & Team Name Customization */}
      {showCustomPrint && (
        <div className="w-full max-w-md rounded-2xl bg-[#0B0F19]/92 backdrop-blur-xl border border-white/15 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.75)] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[160px]">
            <label htmlFor="studio-team-name" className="text-xs font-medium text-slate-300 whitespace-nowrap">
              Team Print
            </label>
            <input
              id="studio-team-name"
              type="text"
              maxLength={14}
              value={teamName}
              onChange={(e) => onChangeTeamName(e.target.value)}
              placeholder="DARSA IMPEX"
              className="w-full px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold uppercase text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="studio-squad-num" className="text-xs font-medium text-slate-300 whitespace-nowrap">
              Squad #
            </label>
            <input
              id="studio-squad-num"
              type="text"
              maxLength={2}
              value={squadNumber}
              onChange={(e) => onChangeSquadNumber(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="10"
              className="w-14 px-2 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-mono-tabular font-semibold text-center text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          {activeItem.category !== 'bags' && (
            <button
              type="button"
              onClick={onToggleBagOnStage}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                showBagOnStage
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {showBagOnStage ? 'Hide Kit Bag' : 'Show Kit Bag'}
            </button>
          )}
        </div>
      )}

      {/* Main Bottom Control Dock */}
      <div className="relative w-full rounded-2xl bg-[#0B0F19]/88 backdrop-blur-xl border border-white/15 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.78)] px-3.5 py-2.5 md:px-5 md:py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-3">
        {/* Top subtle gold edge gleam */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent"
        />

        {/* Collapse Toggle Tab */}
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Hide studio dock"
          className="hidden md:flex absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-5 rounded-t-lg bg-[#0B0F19]/90 border border-b-0 border-white/20 items-center justify-center text-slate-300 hover:text-amber-400 transition-colors"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>

        {/* Left: Active Uniform Thumbnail & Minimal Info */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-12 h-12 rounded-xl bg-[#E3E7EE] border border-white/15 overflow-hidden shrink-0">
            <UniformThumbnail item={activeItem} colorway={activeColorway} className="w-full h-full" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-white truncate">
              {activeItem.name}
            </h2>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 truncate">
              {activeItem.sport}
            </p>
          </div>
        </div>

        {/* Center: Interactive Colorway Swatches */}
        <div
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 shrink-0"
          role="radiogroup"
          aria-label="Select team colorway"
        >
          {activeItem.colorways.map((cw, idx) => {
            const isSelected = idx === activeColorwayIndex;
            return (
              <button
                key={cw.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Colorway ${cw.name}`}
                title={cw.name}
                onClick={() => onSelectColorway(idx)}
                className={`relative w-6 h-6 rounded-full transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isSelected
                    ? 'scale-110 ring-2 ring-amber-400 ring-offset-2 ring-offset-[#0B0F19]'
                    : 'hover:scale-105 opacity-90 hover:opacity-100'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${cw.primary} 0%, ${cw.primary} 62%, ${cw.trim} 100%)`,
                }}
              />
            );
          })}
        </div>

        {/* Right: Print Customizer & Add to Quote CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomPrint((v) => !v)}
            aria-expanded={showCustomPrint}
            title="Customize team name & squad number"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              showCustomPrint
                ? 'bg-amber-400/20 text-amber-300 border-amber-400/60'
                : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print #{squadNumber || '10'}</span>
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-slate-950" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
