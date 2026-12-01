import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Trophy } from 'lucide-react';
import { SportType, UniformCategory } from '../types/uniform';
import { BrandCrestSvg, BrandLogo } from './BrandLogo';

interface LandingSectionsProps {
  onSelectCategoryForStudio: (category: UniformCategory, sport?: SportType) => void;
  onOpenCatalog: (sport?: SportType) => void;
  onOpenManufacturing: () => void;
  onOpenQuote: () => void;
}

const SPORT_LINE_CARDS: {
  stageIndex: number;
  cardSide: 'left' | 'right';
  title: string;
  sport: SportType;
  category: UniformCategory;
  productUrl: string;
  productAlt: string;
  modelUrl: string;
  modelAlt: string;
}[] = [
  {
    stageIndex: 0,
    cardSide: 'left',
    title: 'Crimson Cowhide Moto Jackets',
    sport: 'Motorbike',
    category: 'moto_leather',
    productUrl: '/src/assets/images/moto_leather_crimson_1795349149633.jpg',
    productAlt: 'DARSA IMPEX crimson red and obsidian cowhide leather motorbike racing jacket',
    modelUrl: '/src/assets/images/v4_model_couple_paddock_crimson.jpg',
    modelAlt: 'Biker couple in paddock garage wearing DARSA IMPEX crimson cowhide jackets',
  },
  {
    stageIndex: 1,
    cardSide: 'left',
    title: 'Cobalt GP Leather & 1-Piece Suits',
    sport: 'Motorbike',
    category: 'moto_leather',
    productUrl: '/src/assets/images/v3_moto_leather_cobalt.jpg',
    productAlt: 'DARSA IMPEX electric cobalt blue and black armored cowhide racing jacket',
    modelUrl: '/src/assets/images/v4_model_couple_paddock_cobalt.jpg',
    modelAlt: 'Sportbike couple in circuit paddock wearing electric cobalt DARSA IMPEX racing suits',
  },
  {
    stageIndex: 2,
    cardSide: 'left',
    title: 'Cordura Touring & MX Offroad Kits',
    sport: 'Motorbike',
    category: 'moto_touring',
    productUrl: '/src/assets/images/v3_mx_suit_orange.jpg',
    productAlt: 'DARSA IMPEX flame orange and matte black motocross offroad jersey and riding pants',
    modelUrl: '/src/assets/images/v4_model_couple_mx_orange.jpg',
    modelAlt: 'Motocross rider couple wearing flame orange DARSA IMPEX MX offroad kits',
  },
  {
    stageIndex: 3,
    cardSide: 'right',
    title: 'Crimson Slam Basketball Kits',
    sport: 'Basketball',
    category: 'jerseys',
    productUrl: '/src/assets/images/prod_di_basketball_kit_1795347024740.jpg',
    productAlt: 'DARSA IMPEX crimson micromesh sleeveless basketball jersey and shorts',
    modelUrl: '/src/assets/images/model_v2_basketball_1795347796441.jpg',
    modelAlt: 'Studio athlete wearing crimson DARSA IMPEX basketball kit',
  },
  {
    stageIndex: 5,
    cardSide: 'left',
    title: 'Crimson Velocity Football Kits',
    sport: 'Football',
    category: 'jerseys',
    productUrl: '/src/assets/images/v3_soccer_crimson.jpg',
    productAlt: 'DARSA IMPEX crimson red and hi-vis lime sublimated football match jersey',
    modelUrl: '/src/assets/images/v4_model_soccer_crimson.jpg',
    modelAlt: 'Studio athlete wearing crimson DARSA IMPEX football match kit',
  },
  {
    stageIndex: 4,
    cardSide: 'left',
    title: 'Royal Navy T20 Cricket Polos',
    sport: 'Cricket',
    category: 'jerseys',
    productUrl: '/src/assets/images/v3_cricket_royal.jpg',
    productAlt: 'DARSA IMPEX royal navy and gold collared cricket polo jersey',
    modelUrl: '/src/assets/images/v4_model_cricket_royal.jpg',
    modelAlt: 'Studio athlete wearing royal navy DARSA IMPEX cricket polo',
  },
  {
    stageIndex: 6,
    cardSide: 'right',
    title: 'Rooftop Streetwear & Varsity Line',
    sport: 'Streetwear',
    category: 'tracksuits',
    productUrl: '/src/assets/images/prod_di_hoodie_1795347023172.jpg',
    productAlt: 'DARSA IMPEX 420gsm washed carbon heavy streetwear hoodie',
    modelUrl: '/src/assets/images/v5_model_streetwear_rooftop.jpg',
    modelAlt: 'Male and female models wearing DARSA IMPEX washed hoodie and midnight varsity jacket',
  },
];

const MANUFACTURING_STAGES = [
  {
    code: '01',
    title: 'Custom Mill Knitting & Cowhide',
    summary:
      'Sialkot in-house circular knitting produces breathable interlock, 420gsm washed streetwear terry, and abrasion-tested 1.3mm motorbike cowhide.',
    spec: '130–500 GSM · 600D Cordura & Leather',
  },
  {
    code: '02',
    title: 'Italian Ink Dye-Sublimation',
    summary:
      'Pantone-matched rotary heat presses fuse DARSA IMPEX club graphics permanently into fibers—zero cracking, peeling, or extra weight.',
    spec: 'Pantone Delta-E < 1.0 · Washproof 100+ Cycles',
  },
  {
    code: '03',
    title: '4-Needle Flatlock & Chenille Crests',
    summary:
      'Chafe-free flatlock seams, raised silicone DARSA IMPEX heat transfers, boucle varsity embroidery, and Kevlar-stitched armor zones.',
    spec: 'ISO 9001 Cut & Sew · CE Armor Pockets',
  },
  {
    code: '04',
    title: 'AQL 2.5 Audit & Global Export',
    summary:
      'Every shipment from Sialkot passes pull-force, colorfastness, and S–XXL grading QC before DARSA IMPEX or private-label export packing.',
    spec: '7-Day Sample · 14–21 Day Bulk Dispatch',
  },
];

interface FabricProfile {
  id: string;
  name: string;
  gsm: string;
  stretch: string;
  idealFor: string;
  sport: SportType;
  category: UniformCategory;
  summary: string;
  metrics: {
    breathability: number;
    mobility: number;
    durability: number;
    wicking: number;
  };
}

const FABRIC_PROFILES: FabricProfile[] = [
  {
    id: 'cordura-leather',
    name: '600D Cordura & 1.3mm Cowhide',
    gsm: '600D / 1.3mm',
    stretch: 'Accordion Flex Panels',
    idealFor: 'MotoGP Suits, Crimson/Cobalt Leather Jackets & MX Kits',
    sport: 'Motorbike',
    category: 'moto_leather',
    summary:
      'Sialkot flagship armored textile and full-grain cowhide leather engineered with internal CE Level-2 armor pockets and Kevlar seams.',
    metrics: { breathability: 74, mobility: 88, durability: 99, wicking: 70 },
  },
  {
    id: 'dry-fit',
    name: 'Dry-Fit Interlock Polyester',
    gsm: '160 gsm',
    stretch: '4-Way Comfort',
    idealFor: 'Football Match Kits, Cricket Polos & Pro Court Tops',
    sport: 'Football',
    category: 'jerseys',
    summary:
      'Matchday double-knit polyester balancing razor-sharp sublimation clarity with rapid sweat dispersion across full 90-minute play.',
    metrics: { breathability: 92, mobility: 92, durability: 89, wicking: 95 },
  },
  {
    id: 'tricot',
    name: 'Brushed Poly-Spandex Tricot',
    gsm: '240–310 gsm',
    stretch: '4-Way Recovery',
    idealFor: 'Cobalt Drill Tracksuits, Aero Cycling & Windbreakers',
    sport: 'All',
    category: 'tracksuits',
    summary:
      'Smooth matte exterior with brushed thermal comfort inside—retains articulated knee recovery across club travel.',
    metrics: { breathability: 74, mobility: 94, durability: 95, wicking: 80 },
  },
  {
    id: 'french-terry',
    name: 'Washed Heavy Street French Terry',
    gsm: '420 gsm',
    stretch: 'Heavyweight Loopback',
    idealFor: 'Streetwear Hoodies & Midnight Melton Varsity Jackets',
    sport: 'Streetwear',
    category: 'tracksuits',
    summary:
      'Combed heavy cotton French terry enzyme-washed for vintage hand-feel and structured boxy drape with raised puff and chenille crests.',
    metrics: { breathability: 78, mobility: 88, durability: 96, wicking: 74 },
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function getElementProgress(el: HTMLElement | null): number {
  if (!el) return 0.5;
  const rect = el.getBoundingClientRect();
  const winH = window.innerHeight || 900;
  return clamp((winH - rect.top) / (winH + rect.height), 0, 1);
}

export const LandingSections: React.FC<LandingSectionsProps> = ({
  onSelectCategoryForStudio,
  onOpenCatalog,
  onOpenManufacturing,
  onOpenQuote,
}) => {
  const sec2Ref = useRef<HTMLElement | null>(null);
  const [s2Progress, setS2Progress] = useState(0.3);
  const [manualStageIdx, setManualStageIdx] = useState<number | null>(null);
  const [activeFabricId, setActiveFabricId] = useState(FABRIC_PROFILES[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const p = Number(getElementProgress(sec2Ref.current).toFixed(3));
      setS2Progress((prev) => (Math.abs(prev - p) > 0.006 ? p : prev));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollStageIdx = Math.min(3, Math.floor(clamp((s2Progress - 0.15) / 0.65) * 3.99));
  const activeStageIdx = manualStageIdx !== null ? manualStageIdx : scrollStageIdx;
  const activeStage = MANUFACTURING_STAGES[activeStageIdx];
  const activeFabric =
    FABRIC_PROFILES.find((f) => f.id === activeFabricId) || FABRIC_PROFILES[0];

  const factoryImgScale = reducedMotion ? 1.02 : 1.02 + s2Progress * 0.08;

  return (
    <div id="sport-lines" className="relative z-10 w-full bg-transparent text-white">
      {/* SECTION 01: OPPOSITE-SIDE SPLIT SHOWCASE — CARD ON ONE SIDE, CLEAR MATCHING BRAND MODEL / RIDER ON OPPOSITE */}
      <section className="w-full pt-20 md:pt-28 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div
            data-bg-stage="0"
            className="lg:w-[54%] rounded-3xl bg-[#080C15]/84 backdrop-blur-xl border border-white/15 p-6 md:p-8 shadow-2xl"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-amber-400">
              <BrandCrestSvg className="w-12 h-4 shrink-0" />
              <span>01. Motorbike Leather · Touring · Sports Wears</span>
            </div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-white text-balance leading-[1.08]">
              DARSA IMPEX armored moto gear &amp; pro sports apparel engineered in Sialkot
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenCatalog('All')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 shadow-lg text-xs font-bold text-slate-950 transition-colors cursor-pointer"
              >
                <span>Browse All DARSA IMPEX Lines</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectCategoryForStudio('moto_touring', 'Motorbike')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Explore Touring &amp; MX Gear</span>
              </button>
            </div>
          </div>

          <div className="mt-24 md:mt-32 space-y-32 md:space-y-44">
            {SPORT_LINE_CARDS.map((card) => {
              const isCardOnRight = card.cardSide === 'right';

              return (
                <div
                  key={card.title}
                  data-bg-stage={card.stageIndex}
                  className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8"
                >
                  {/* Open Left Viewport Window when Background Subject is Left-Aligned */}
                  {isCardOnRight && (
                    <div className="hidden lg:block lg:col-span-6 pointer-events-none" />
                  )}

                  <article className="lg:col-span-6 group relative rounded-3xl bg-[#080C15]/84 backdrop-blur-xl border border-white/15 p-5 md:p-6 shadow-2xl hover:border-amber-400/50 transition-all duration-300">
                    <div className="grid grid-cols-12 gap-3.5 items-stretch">
                      <div className="col-span-7 rounded-2xl overflow-hidden aspect-square bg-[#D6DBE3]">
                        <img
                          src={card.productUrl}
                          alt={card.productAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="col-span-5 rounded-2xl overflow-hidden aspect-[4/5] bg-[#D6DBE3]">
                        <img
                          src={card.modelUrl}
                          alt={card.modelAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 truncate">
                          DARSA IMPEX · {card.sport === 'All' ? 'Team & Travel' : card.sport}
                        </p>
                        <h3 className="mt-0.5 font-display text-xl md:text-2xl font-bold text-white truncate">
                          {card.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectCategoryForStudio(card.category, card.sport)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Equip in Studio</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>

                  {/* Open Right Viewport Window when Background Subject is Right-Aligned */}
                  {!isCardOnRight && (
                    <div className="hidden lg:block lg:col-span-6 pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02: MANUFACTURING ATELIER ON LEFT — OPEN CLEAR RIGHT CRICKETER */}
      <section
        ref={sec2Ref}
        data-bg-stage="4"
        className="w-full py-24 md:py-36 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-[#080C15]/84 border border-white/15 p-6 md:p-9 shadow-2xl space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                02. DARSA IMPEX · Sialkot Factory Since 2015
              </p>
              <span className="text-[11px] font-mono-tabular text-slate-400">
                Stage {activeStage.code} / 04
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white text-balance leading-tight">
              Sublimation, 420gsm French terry &amp; armored Cordura craft
            </h2>

            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-white/12 aspect-[16/9]">
              <img
                src="/src/assets/images/factory_sublimation_craft_1795119462052.jpg"
                alt="DARSA IMPEX precision cut-and-sew and dye sublimation facility in Sialkot"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform transition-transform duration-200"
                style={{ transform: `scale(${factoryImgScale})` }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/88 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl bg-black/75 border border-white/15 px-4 py-2.5 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-white">
                  Sialkot Direct Exporter · Vertical Knitting &amp; Stitching
                </span>
                <span className="text-xs font-mono-tabular text-amber-400 shrink-0">
                  99.4% AQL Pass
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {MANUFACTURING_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    onClick={() => setManualStageIdx(idx)}
                    className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg'
                        : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/[0.1] hover:text-white'
                    }`}
                  >
                    <div className="text-[11px] font-mono-tabular font-bold opacity-80">
                      Stage {stage.code}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold truncate">
                      {stage.title.split(' ')[0]} {stage.title.split(' ')[1]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white/[0.05] border border-white/12 p-5">
              <p className="text-xs font-mono-tabular text-amber-400">{activeStage.spec}</p>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                {activeStage.code}. {activeStage.title}
              </h3>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">{activeStage.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenManufacturing}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                View Production Specs
              </button>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                Request Custom Sample
              </button>
            </div>
          </div>

          {/* Open Right Viewing Window for Clear Right-Side DARSA IMPEX Cricketer */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />
        </div>
      </section>

      {/* SECTION 03: MATERIAL & GSM LAB ON RIGHT — OPEN CLEAR LEFT BASKETBALL ATHLETE */}
      <section data-bg-stage="3" className="w-full py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Open Left Viewing Window for Clear Left-Side Basketball Athlete */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

          <div className="lg:col-span-7 rounded-3xl bg-[#080C15]/84 border border-white/15 p-6 md:p-9 shadow-2xl space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                03. Interactive Material &amp; GSM Engineering Lab
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
                Performance meshes, 420gsm cotton &amp; motorcycle leather
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FABRIC_PROFILES.map((fab) => {
                const selected = fab.id === activeFabric.id;
                return (
                  <button
                    key={fab.id}
                    type="button"
                    onClick={() => setActiveFabricId(fab.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-white text-slate-950 border-white shadow-xl'
                        : 'bg-white/[0.04] text-slate-200 border-white/10 hover:bg-white/[0.09]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{fab.name}</span>
                      <span
                        className={`text-[11px] font-mono-tabular shrink-0 ${
                          selected ? 'text-amber-600 font-bold' : 'text-amber-400'
                        }`}
                      >
                        {fab.gsm}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] truncate ${
                        selected ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      {fab.idealFor}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white/[0.05] border border-white/12 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{activeFabric.name}</h3>
                  <p className="text-xs text-slate-400">
                    {activeFabric.gsm} · {activeFabric.stretch}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCategoryForStudio(activeFabric.category, activeFabric.sport)
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Equip in Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">{activeFabric.summary}</p>

              <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-1">
                {(
                  [
                    ['Breathability', activeFabric.metrics.breathability],
                    ['4-Way Mobility', activeFabric.metrics.mobility],
                    ['Abrasion Shield', activeFabric.metrics.durability],
                    ['Sweat Wicking', activeFabric.metrics.wicking],
                  ] as const
                ).map(([label, val]) => (
                  <div key={label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-300">{label}</span>
                      <span className="font-mono-tabular font-semibold text-white">{val}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-300"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: WHOLESALE TIERS ON LEFT — OPEN CLEAR RIGHT GOLD TOURING RIDER */}
      <section data-bg-stage="2" className="w-full py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-[#080C15]/84 border border-white/15 p-6 md:p-9 shadow-2xl space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">
              <Trophy className="w-4 h-4" />
              <span>04. Global B2B Supply &amp; Private Label</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              Direct Sialkot export for clubs, moto brands &amp; streetwear labels
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <p className="text-[11px] font-mono-tabular text-slate-400">Team Capsules</p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  Pro Match Standard
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  Custom numbers, player names, and crest application in 12–16 days.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/50 bg-amber-400/[0.1] p-4">
                <p className="text-[11px] font-mono-tabular text-amber-300">
                  Academy &amp; Riders
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  Full-Squad &amp; CE Moto
                </h3>
                <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">
                  Complete S–XXL runs with physical pre-production sample verification.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                <p className="text-[11px] font-mono-tabular text-slate-400">200+ Units</p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  OEM Private Label
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  Custom woven neck labels, branded polybags, and priority air cargo.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <blockquote className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-200 leading-relaxed">
                  &ldquo;We moved 18 football squads plus our heavyweight hoodie line to DARSA
                  IMPEX. Zero color fade even after 40+ commercial washes.&rdquo;
                </p>
                <footer className="mt-2.5 text-[11px] text-slate-400">
                  <span className="font-semibold text-white">Tariq Mahmood</span> · Crescent FC
                </footer>
              </blockquote>
              <blockquote className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-slate-200 leading-relaxed">
                  &ldquo;Cordura touring jackets and custom cricket T20 polos arrived in 16 days
                  from Sialkot with flawless stitching and hardware.&rdquo;
                </p>
                <footer className="mt-2.5 text-[11px] text-slate-400">
                  <span className="font-semibold text-white">Daniel Henderson</span> · Midlands
                  Academy
                </footer>
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                <Check className="w-4 h-4" />
                <span>7-Day Sample Turnaround · Mixed Sizes Included</span>
              </div>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Open Inquiry Bag
              </button>
            </div>
          </div>

          {/* Open Right Viewing Window for Clear Right-Side DARSA IMPEX Streetwear Model */}
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />
        </div>
      </section>

      {/* SECTION 05: COMPACT BRANDED FOOTER OVER CLEAR LEFT SQUAD ATHLETES */}
      <footer
        data-bg-stage="6"
        className="w-full pt-12 pb-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

          <div className="lg:col-span-7 rounded-3xl bg-[#080C15]/88 border border-white/15 p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <BrandLogo variant="dark" size="lg" showTagline />
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to 3D Studio
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              DARSA IMPEX (Sialkot, Pakistan · Est. 2015) — Direct-from-factory manufacturer and
              global exporter of Sports Wears, Streetwear, Motorbike Cordura &amp; Leather Gear,
              Tracksuits, and Kit Bags.
            </p>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
              <span>DARSA IMPEX · Sports, Streetwear &amp; Motorbike Gear OEM</span>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onSelectCategoryForStudio('moto_leather', 'Motorbike')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Moto Leather
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCategoryForStudio('moto_touring', 'Motorbike')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Touring &amp; MX
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCategoryForStudio('jerseys', 'Football')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Sports Wears
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCatalog('All')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Full Catalog
                </button>
                <button
                  type="button"
                  onClick={onOpenManufacturing}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Manufacturing
                </button>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Inquiry Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
