import React, { useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BottomDock } from './components/BottomDock';
import { BrandCrestSvg, BrandLogo } from './components/BrandLogo';
import { CatalogDrawer } from './components/CatalogDrawer';
import { CenterStudioModel } from './components/CenterStudioModel';
import { CurvedCarousel } from './components/CurvedCarousel';
import { GlobalMatchBackdrop } from './components/GlobalMatchBackdrop';
import { HeroActiveBackdrop } from './components/HeroActiveBackdrop';
import { LandingSections } from './components/LandingSections';
import { ManufacturingModal } from './components/ManufacturingModal';
import { PrivacyGuard } from './components/PrivacyGuard';
import { QuoteDrawer } from './components/QuoteDrawer';
import {
  CATEGORY_TABS,
  getVolumeUnitPrice,
  SPORT_FILTERS,
  UNIFORM_CATALOG,
} from './data/uniformCatalog';
import {
  EquippedKit,
  QuoteOrderItem,
  SizeBreakdown,
  SportType,
  UniformCategory,
  UniformItem,
} from './types/uniform';

const DEFAULT_MOTO_LEATHER =
  UNIFORM_CATALOG.find((i) => i.id === 'di-moto-apex-crimson') || UNIFORM_CATALOG[0];
const DEFAULT_MOTO_TOURING =
  UNIFORM_CATALOG.find((i) => i.id === 'di-moto-cordura-gold') || UNIFORM_CATALOG[0];
const DEFAULT_JERSEY =
  UNIFORM_CATALOG.find((i) => i.id === 'di-soccer-crimson-v3') || UNIFORM_CATALOG[0];
const DEFAULT_STREETWEAR =
  UNIFORM_CATALOG.find((i) => i.id === 'di-street-hoodie-v3') || UNIFORM_CATALOG[0];
const DEFAULT_TRACKSUIT =
  UNIFORM_CATALOG.find((i) => i.id === 'di-tracksuit-cobalt-v3') || UNIFORM_CATALOG[0];
const DEFAULT_FOOTWEAR =
  UNIFORM_CATALOG.find((i) => i.id === 'di-court-sneakers-v3') || UNIFORM_CATALOG[0];
const DEFAULT_BAG =
  UNIFORM_CATALOG.find((i) => i.id === 'di-wheelie-bag-v3') || UNIFORM_CATALOG[0];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<UniformCategory>('moto_leather');
  const [sportFilter, setSportFilter] = useState<SportType>('All');

  const [kit, setKit] = useState<EquippedKit>({
    top: { item: DEFAULT_JERSEY, colorwayIndex: 0 },
    streetwear: { item: DEFAULT_STREETWEAR, colorwayIndex: 0 },
    motorbike: { item: DEFAULT_MOTO_LEATHER, colorwayIndex: 0 },
    motoTouring: { item: DEFAULT_MOTO_TOURING, colorwayIndex: 0 },
    tracksuit: { item: DEFAULT_TRACKSUIT, colorwayIndex: 0 },
    activeTopLayer: 'moto_leather',
    footwear: { item: DEFAULT_FOOTWEAR, colorwayIndex: 0 },
    bag: { item: DEFAULT_BAG, colorwayIndex: 0 },
    showBagOnStage: false,
    squadNumber: '10',
    teamName: 'DARSA IMPEX',
  });

  const [catalogOpen, setCatalogOpen] = useState(false);
  const [manufacturingOpen, setManufacturingOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState<QuoteOrderItem[]>([]);
  const [hoveredItem, setHoveredItem] = useState<UniformItem | null>(null);

  // Items shown in the curved 3D carousel for the active category & optional sport filter
  const carouselItems = useMemo(() => {
    const byCategory = UNIFORM_CATALOG.filter((i) => i.category === activeCategory);
    if (sportFilter === 'All') return byCategory;
    const bySport = byCategory.filter((i) => i.sport === sportFilter);
    return bySport.length > 0 ? bySport : byCategory;
  }, [activeCategory, sportFilter]);

  // Currently active slot corresponding to the active top category tab
  const activeSlot = useMemo(() => {
    if (activeCategory === 'moto_leather' || activeCategory === 'motorbike') return kit.motorbike;
    if (activeCategory === 'moto_touring') return kit.motoTouring;
    if (activeCategory === 'jerseys') return kit.top;
    if (activeCategory === 'streetwear') return kit.streetwear;
    if (activeCategory === 'tracksuits') return kit.tracksuit;
    if (activeCategory === 'footwear') return kit.footwear;
    return kit.bag;
  }, [activeCategory, kit]);

  const handleCategoryFromLanding = (cat: UniformCategory, sport?: SportType) => {
    const resolvedCat: UniformCategory = cat === 'motorbike' ? 'moto_leather' : cat;
    handleCategoryChange(resolvedCat);
    if (sport && sport !== 'All') {
      setSportFilter(sport);
      const match = UNIFORM_CATALOG.find((i) => i.category === resolvedCat && i.sport === sport);
      if (match) handleSelectItem(match);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (cat: UniformCategory) => {
    const resolvedCat: UniformCategory = cat === 'motorbike' ? 'moto_leather' : cat;
    setHoveredItem(null);
    setActiveCategory(resolvedCat);
    setSportFilter('All');
    setKit((prev) => ({
      ...prev,
      activeTopLayer:
        resolvedCat === 'jerseys'
          ? 'jersey'
          : resolvedCat === 'streetwear'
            ? 'streetwear'
            : resolvedCat === 'moto_leather'
              ? 'moto_leather'
              : resolvedCat === 'moto_touring'
                ? 'moto_touring'
                : resolvedCat === 'tracksuits'
                  ? 'tracksuit'
                  : prev.activeTopLayer,
      showBagOnStage:
        resolvedCat === 'bags'
          ? true
          : resolvedCat === 'streetwear' ||
              resolvedCat === 'jerseys' ||
              resolvedCat === 'moto_leather' ||
              resolvedCat === 'moto_touring' ||
              resolvedCat === 'tracksuits'
            ? false
            : prev.showBagOnStage,
    }));
  };

  const handleSelectItem = (item: UniformItem) => {
    setHoveredItem(null);
    setActiveCategory(item.category);
    setKit((prev) => {
      if (item.category === 'moto_leather' || item.category === 'motorbike') {
        const sameItem = prev.motorbike.item.id === item.id;
        return {
          ...prev,
          activeTopLayer: 'moto_leather',
          showBagOnStage: false,
          motorbike: { item, colorwayIndex: sameItem ? prev.motorbike.colorwayIndex : 0 },
        };
      }
      if (item.category === 'moto_touring') {
        const sameItem = prev.motoTouring.item.id === item.id;
        return {
          ...prev,
          activeTopLayer: 'moto_touring',
          showBagOnStage: false,
          motoTouring: { item, colorwayIndex: sameItem ? prev.motoTouring.colorwayIndex : 0 },
        };
      }
      if (item.category === 'jerseys') {
        const sameItem = prev.top.item.id === item.id;
        return {
          ...prev,
          activeTopLayer: 'jersey',
          showBagOnStage: false,
          top: { item, colorwayIndex: sameItem ? prev.top.colorwayIndex : 0 },
        };
      }
      if (item.category === 'streetwear') {
        const sameItem = prev.streetwear.item.id === item.id;
        return {
          ...prev,
          activeTopLayer: 'streetwear',
          showBagOnStage: false,
          streetwear: { item, colorwayIndex: sameItem ? prev.streetwear.colorwayIndex : 0 },
        };
      }
      if (item.category === 'tracksuits') {
        const sameItem = prev.tracksuit.item.id === item.id;
        return {
          ...prev,
          activeTopLayer: 'tracksuit',
          showBagOnStage: false,
          tracksuit: { item, colorwayIndex: sameItem ? prev.tracksuit.colorwayIndex : 0 },
        };
      }
      if (item.category === 'footwear') {
        const sameItem = prev.footwear.item.id === item.id;
        return {
          ...prev,
          showBagOnStage: false,
          footwear: { item, colorwayIndex: sameItem ? prev.footwear.colorwayIndex : 0 },
        };
      }
      const sameItem = prev.bag.item.id === item.id;
      return {
        ...prev,
        showBagOnStage: true,
        bag: { item, colorwayIndex: sameItem ? prev.bag.colorwayIndex : 0 },
      };
    });
  };

  const handleSelectColorway = (idx: number) => {
    setKit((prev) => {
      if (activeCategory === 'moto_leather' || activeCategory === 'motorbike') {
        return { ...prev, motorbike: { ...prev.motorbike, colorwayIndex: idx } };
      }
      if (activeCategory === 'moto_touring') {
        return { ...prev, motoTouring: { ...prev.motoTouring, colorwayIndex: idx } };
      }
      if (activeCategory === 'jerseys') {
        return { ...prev, top: { ...prev.top, colorwayIndex: idx } };
      }
      if (activeCategory === 'streetwear') {
        return { ...prev, streetwear: { ...prev.streetwear, colorwayIndex: idx } };
      }
      if (activeCategory === 'tracksuits') {
        return { ...prev, tracksuit: { ...prev.tracksuit, colorwayIndex: idx } };
      }
      if (activeCategory === 'footwear') {
        return { ...prev, footwear: { ...prev.footwear, colorwayIndex: idx } };
      }
      return { ...prev, bag: { ...prev.bag, colorwayIndex: idx } };
    });
  };

  const addConfiguredItemToQuote = (
    item: UniformItem,
    colorwayIndex: number,
  ) => {
    const colorway = item.colorways[colorwayIndex] || item.colorways[0];
    const defaultSizes: SizeBreakdown = {
      S: 3,
      M: 5,
      L: 5,
      XL: 3,
      XXL: 2,
    };
    const totalQty = 18;
    const unitPriceAfterTier = getVolumeUnitPrice(item.unitPriceUsd, totalQty);

    const newEntry: QuoteOrderItem = {
      uid: `${item.id}-${colorway.id}-${Date.now()}`,
      item,
      colorway,
      squadNumber: kit.squadNumber || '10',
      teamName: kit.teamName || 'DARSA IMPEX',
      sizes: defaultSizes,
      totalQty,
      unitPriceAfterTier,
    };

    setQuoteItems((prev) => [...prev, newEntry]);
  };

  const handleUpdateQuoteSizes = (uid: string, sizes: SizeBreakdown) => {
    setQuoteItems((prev) =>
      prev.map((entry) => {
        if (entry.uid !== uid) return entry;
        const totalQty = sizes.S + sizes.M + sizes.L + sizes.XL + sizes.XXL;
        return {
          ...entry,
          sizes,
          totalQty,
          unitPriceAfterTier: getVolumeUnitPrice(entry.item.unitPriceUsd, totalQty),
        };
      }),
    );
  };

  const handleRemoveQuoteItem = (uid: string) => {
    setQuoteItems((prev) => prev.filter((entry) => entry.uid !== uid));
  };

  const totalManifestUnits = quoteItems.reduce((acc, item) => acc + item.totalQty, 0);

  return (
    <div className="relative w-full min-h-screen bg-[#090C14] select-none">
      {/* Global Anti-Screenshot, Anti-Download & Anti-Copy/Paste Privacy Shield */}
      <PrivacyGuard />

      {/* Fixed Global Scroll-Linked Multi-Category Live Action Background Across Entire Homepage */}
      <GlobalMatchBackdrop />

      {/* Sticky Obsidian & Gold 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 w-full px-5 md:px-10 h-16 flex items-center justify-between gap-8 bg-[#0B0F19]/95 backdrop-blur-md border-b border-white/10">
        {/* Zone 1: Official DARSA IMPEX Logo & Heritage Tagline */}
        <a
          href="#studio"
          onClick={(e) => {
            e.preventDefault();
            setCatalogOpen(false);
            setManufacturingOpen(false);
            setQuoteOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
          aria-label="DARSA IMPEX Home"
        >
          <BrandLogo variant="dark" size="md" showTagline />
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <button
            type="button"
            onClick={() => {
              setCatalogOpen(false);
              setManufacturingOpen(false);
              setQuoteOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-400/50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            3D Studio
          </button>
          <button
            type="button"
            onClick={() => setCatalogOpen(true)}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Full Catalog
          </button>
          <button
            type="button"
            onClick={() => setManufacturingOpen(true)}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Manufacturing
          </button>
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Inquiry Bag
          </button>
        </nav>

        {/* Zone 3: Single Gold Brand Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {totalManifestUnits > 0 ? (
              <span>
                Inquiry Bag <span className="font-mono-tabular">({quoteItems.length})</span>
              </span>
            ) : (
              'Inquiry Bag'
            )}
          </button>
        </div>
      </header>

      {/* HERO SECTION: Full-Viewport Interactive Fitting Studio Over Live Matching Active Player / Rider Backdrop */}
      <section className="relative z-20 w-full h-[calc(100vh-4rem)] min-h-[640px] max-h-[920px] overflow-hidden bg-[#080C15] select-none">
        {/* Dynamic Active Athlete / Streetwear / Motorbike Scene matching the selected or hovered product */}
        <HeroActiveBackdrop
          activeItem={hoveredItem || activeSlot.item}
          colorway={
            hoveredItem && hoveredItem.id !== activeSlot.item.id
              ? hoveredItem.colorways[0]
              : activeSlot.item.colorways[activeSlot.colorwayIndex]
          }
        />

        {/* Top-Center Floating Obsidian-Glass Segmented Category Control */}
        <div className="pointer-events-none absolute top-4 md:top-5 inset-x-0 z-30 flex flex-col items-center gap-2 px-4">
          <div
            className="pointer-events-auto max-w-[95vw] overflow-x-auto no-scrollbar inline-flex items-center gap-1 p-1 rounded-full bg-[#0B0F19]/85 backdrop-blur-xl border border-white/15 shadow-[0_14px_36px_-8px_rgba(0,0,0,0.65)]"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-sm font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Clean Single-Line Line Filter Strip */}
          <div className="pointer-events-auto max-w-[92vw] overflow-x-auto no-scrollbar flex items-center gap-1 px-2 py-1 rounded-full bg-[#0B0F19]/72 backdrop-blur-lg border border-white/12 shadow-lg">
            {SPORT_FILTERS.map((sport) => {
              const isActive = sportFilter === sport;
              const hasItems =
                sport === 'All' ||
                UNIFORM_CATALOG.some(
                  (i) => i.category === activeCategory && i.sport === sport,
                );
              if (!hasItems) return null;

              return (
                <button
                  key={sport}
                  type="button"
                  onClick={() => setSportFilter(sport)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {sport === 'All' ? 'All Lines' : sport}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setCatalogOpen(true)}
              className="md:hidden px-2.5 py-1 rounded-full text-[11px] font-semibold text-amber-400 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full Catalog
            </button>
          </div>
        </div>

        {/* Subtle Architectural DARSA IMPEX Watermark Over Active Backdrop */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-0 flex flex-col items-center justify-center opacity-[0.14]"
          aria-hidden="true"
        >
          <BrandCrestSvg className="w-56 md:w-80 h-auto" />
        </div>

        {/* Central Photorealistic Studio Model Viewport */}
        <main id="studio" className="absolute inset-0 z-10 pointer-events-none">
          <CenterStudioModel
            kit={kit}
            activeCategory={activeCategory}
            previewItem={hoveredItem}
          />
        </main>

        {/* Curved 3D Floating Product Carousel Surrounding the Model */}
        <CurvedCarousel
          items={carouselItems}
          equippedItemId={activeSlot.item.id}
          equippedColorwayIndex={activeSlot.colorwayIndex}
          disabled={catalogOpen || manufacturingOpen || quoteOpen}
          onSelectItem={handleSelectItem}
          onHoverItem={setHoveredItem}
        />

        {/* Bottom Floating Studio Dock */}
        <BottomDock
          activeItem={hoveredItem || activeSlot.item}
          activeColorwayIndex={
            hoveredItem && hoveredItem.id !== activeSlot.item.id ? 0 : activeSlot.colorwayIndex
          }
          squadNumber={kit.squadNumber}
          teamName={kit.teamName}
          showBagOnStage={kit.showBagOnStage}
          onSelectColorway={handleSelectColorway}
          onChangeSquadNumber={(val) => setKit((prev) => ({ ...prev, squadNumber: val }))}
          onChangeTeamName={(val) => setKit((prev) => ({ ...prev, teamName: val }))}
          onToggleBagOnStage={() =>
            setKit((prev) => ({ ...prev, showBagOnStage: !prev.showBagOnStage }))
          }
          onAddToQuote={() =>
            addConfiguredItemToQuote(activeSlot.item, activeSlot.colorwayIndex)
          }
        />

        {/* Subtle Bottom-Right Scroll Cue to Explore Homepage Over Live Action Backdrop */}
        <button
          type="button"
          onClick={() => {
            document.getElementById('sport-lines')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-5 right-6 z-30 px-3.5 py-2 rounded-full bg-[#0B0F19]/85 hover:bg-amber-400 border border-white/15 hover:border-amber-300 shadow-lg text-[11px] font-semibold text-white hover:text-slate-950 backdrop-blur-md transition-all cursor-pointer"
        >
          <span>Explore Brand Reel</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* SECTIONS 01–05: FLOATING OVER THE FULL-PAGE SCROLLING ACTION BACKDROP */}
      <LandingSections
        onSelectCategoryForStudio={handleCategoryFromLanding}
        onOpenCatalog={(sport) => {
          if (sport) setSportFilter(sport);
          setCatalogOpen(true);
        }}
        onOpenManufacturing={() => setManufacturingOpen(true)}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      {/* Full DARSA IMPEX Product Catalog Drawer */}
      <CatalogDrawer
        open={catalogOpen}
        initialSport={sportFilter}
        onClose={() => setCatalogOpen(false)}
        onEquipInStudio={handleSelectItem}
        onAddToQuote={(item) => {
          addConfiguredItemToQuote(item, 0);
          setQuoteOpen(true);
        }}
      />

      {/* Manufacturer Capabilities & Wholesale Specs Modal */}
      <ManufacturingModal
        open={manufacturingOpen}
        onClose={() => setManufacturingOpen(false)}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      {/* Bulk Order & Factory Inquiry Manifest Drawer */}
      <QuoteDrawer
        open={quoteOpen}
        items={quoteItems}
        onClose={() => setQuoteOpen(false)}
        onUpdateSizes={handleUpdateQuoteSizes}
        onRemoveItem={handleRemoveQuoteItem}
        onClearQuote={() => setQuoteItems([])}
      />
    </div>
  );
}
