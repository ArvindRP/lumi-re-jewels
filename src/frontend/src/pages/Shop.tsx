import { Layout } from "@/components/layout/Layout";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { ProductCard } from "@/components/ui/ProductCard";
import { useProducts } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type {
  GemstoneType,
  JewelleryCategory,
  MetalType,
  OccasionType,
} from "@/types";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronRight,
  Gem,
  LayoutGrid,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ─── Filter data ──────────────────────────────────────────────────────────────

const CATEGORIES: JewelleryCategory[] = [
  "Ring",
  "Necklace",
  "Earrings",
  "Bracelet",
  "Pendant",
  "Brooch",
];
const METALS: MetalType[] = [
  "Yellow Gold",
  "White Gold",
  "Rose Gold",
  "Platinum",
  "Silver",
];
const GEMSTONES: GemstoneType[] = [
  "Diamond",
  "Sapphire",
  "Emerald",
  "Ruby",
  "Pearl",
  "Amethyst",
];
const OCCASIONS: OccasionType[] = [
  "Everyday",
  "Wedding",
  "Engagement",
  "Anniversary",
  "Gift",
  "Statement",
];
const PRICE_RANGES = [
  { label: "Under $10k", min: 0, max: 10000, key: "u10" },
  { label: "$10k – $20k", min: 10000, max: 20000, key: "10-20" },
  { label: "$20k – $40k", min: 20000, max: 40000, key: "20-40" },
  { label: "$40k+", min: 40000, max: Number.POSITIVE_INFINITY, key: "o40" },
];
const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "New Arrivals", value: "new" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

// ─── Filter Section Component (sidebar) ───────────────────────────────────────

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border/20 pb-4 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 text-xs font-body font-medium tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-smooth"
      >
        {title}
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 pt-1 pb-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Filter Chip ──────────────────────────────────────────────────────────────

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  "data-ocid"?: string;
}

function FilterChip({ label, active, onClick, ...rest }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={rest["data-ocid"]}
      className={cn(
        "px-3 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth whitespace-nowrap",
        active
          ? "border-primary bg-primary/15 text-primary shadow-[0_0_10px_oklch(var(--primary)/0.2)]"
          : "border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

// ─── Active Filter Badge ───────────────────────────────────────────────────────

interface ActiveBadgeProps {
  label: string;
  onRemove: () => void;
}

function ActiveBadge({ label, onRemove }: ActiveBadgeProps) {
  return (
    <motion.button
      type="button"
      onClick={onRemove}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-xs font-body text-primary hover:bg-primary/20 transition-smooth"
      data-ocid={`active-filter-${label.toLowerCase().replace(/\s/g, "-")}`}
    >
      {label}
      <X className="w-3 h-3" />
    </motion.button>
  );
}

// ─── Sidebar Content ──────────────────────────────────────────────────────────

interface SidebarContentProps {
  category?: JewelleryCategory;
  metal?: MetalType;
  gemstone?: GemstoneType;
  occasion?: OccasionType;
  priceKey?: string;
  setCategory: (v?: JewelleryCategory) => void;
  setMetal: (v?: MetalType) => void;
  setGemstone: (v?: GemstoneType) => void;
  setOccasion: (v?: OccasionType) => void;
  setPriceKey: (v?: string) => void;
  onClose?: () => void;
}

function SidebarContent({
  category,
  metal,
  gemstone,
  occasion,
  priceKey,
  setCategory,
  setMetal,
  setGemstone,
  setOccasion,
  setPriceKey,
  onClose,
}: SidebarContentProps) {
  const hasFilters = !!(category || metal || gemstone || occasion || priceKey);

  function clearAll() {
    setCategory(undefined);
    setMetal(undefined);
    setGemstone(undefined);
    setOccasion(undefined);
    setPriceKey(undefined);
    onClose?.();
  }

  return (
    <div className="space-y-1">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border/20 mb-1">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span className="text-xs font-body font-medium tracking-[0.2em] uppercase text-foreground">
            Refine
          </span>
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-[10px] font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth"
          >
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Category">
        {CATEGORIES.map((c) => (
          <FilterChip
            key={c}
            label={c}
            active={category === c}
            onClick={() => setCategory(category === c ? undefined : c)}
            data-ocid={`filter-category-${c.toLowerCase()}`}
          />
        ))}
      </FilterSection>

      <FilterSection title="Metal">
        {METALS.map((m) => (
          <FilterChip
            key={m}
            label={m}
            active={metal === m}
            onClick={() => setMetal(metal === m ? undefined : m)}
            data-ocid={`filter-metal-${m.toLowerCase().replace(/\s/g, "-")}`}
          />
        ))}
      </FilterSection>

      <FilterSection title="Gemstone">
        {GEMSTONES.map((g) => (
          <FilterChip
            key={g}
            label={g}
            active={gemstone === g}
            onClick={() => setGemstone(gemstone === g ? undefined : g)}
            data-ocid={`filter-gemstone-${g.toLowerCase()}`}
          />
        ))}
      </FilterSection>

      <FilterSection title="Occasion">
        {OCCASIONS.map((o) => (
          <FilterChip
            key={o}
            label={o}
            active={occasion === o}
            onClick={() => setOccasion(occasion === o ? undefined : o)}
            data-ocid={`filter-occasion-${o.toLowerCase()}`}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price Range" defaultOpen={false}>
        {PRICE_RANGES.map((r) => (
          <FilterChip
            key={r.key}
            label={r.label}
            active={priceKey === r.key}
            onClick={() => setPriceKey(priceKey === r.key ? undefined : r.key)}
            data-ocid={`filter-price-${r.key}`}
          />
        ))}
      </FilterSection>
    </div>
  );
}

// ─── Mobile Drawer ─────────────────────────────────────────────────────────────

interface MobileFilterDrawerProps extends SidebarContentProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileFilterDrawer({
  isOpen,
  onClose,
  ...props
}: MobileFilterDrawerProps) {
  // Lock body scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 md:hidden"
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border/20 rounded-t-3xl max-h-[85vh] overflow-y-auto"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border/40" />
            </div>
            <div className="px-6 pb-8 pt-2">
              <SidebarContent {...props} onClose={onClose} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ShopPage() {
  const navigate = useNavigate({ from: "/shop" });
  const searchParams = useSearch({ from: "/shop" });

  // Derive typed filter values from URL search params
  const category = (searchParams.category || undefined) as
    | JewelleryCategory
    | undefined;
  const metal = (searchParams.metal || undefined) as MetalType | undefined;
  const gemstone = (searchParams.gemstone || undefined) as
    | GemstoneType
    | undefined;
  const occasion = (searchParams.occasion || undefined) as
    | OccasionType
    | undefined;
  const priceKey = searchParams.priceKey || undefined;
  const sort = searchParams.sort || "featured";
  const search = searchParams.search || "";

  // Helpers to update URL search params
  const setFilter = useCallback(
    (key: string, value: string | undefined) => {
      navigate({
        search: (prev) => ({ ...prev, [key]: value ?? "" }),
        replace: true,
      });
    },
    [navigate],
  );

  const setCategory = useCallback(
    (v?: JewelleryCategory) => setFilter("category", v),
    [setFilter],
  );
  const setMetal = useCallback(
    (v?: MetalType) => setFilter("metal", v),
    [setFilter],
  );
  const setGemstone = useCallback(
    (v?: GemstoneType) => setFilter("gemstone", v),
    [setFilter],
  );
  const setOccasion = useCallback(
    (v?: OccasionType) => setFilter("occasion", v),
    [setFilter],
  );
  const setPriceKey = useCallback(
    (v?: string) => setFilter("priceKey", v),
    [setFilter],
  );
  const setSort = useCallback((v: string) => setFilter("sort", v), [setFilter]);
  const setSearch = useCallback(
    (v: string) => setFilter("search", v || undefined),
    [setFilter],
  );

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close sort dropdown on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // Resolve price range from key
  const priceRange = useMemo(
    () => PRICE_RANGES.find((r) => r.key === priceKey),
    [priceKey],
  );

  const { data: rawProducts, isLoading } = useProducts({
    category,
    metal,
    gemstone,
    occasion,
    minPrice: priceRange?.min,
    maxPrice: priceRange?.max,
    search: search || undefined,
  });

  const totalCount = rawProducts?.length ?? 0;

  const sorted = useMemo(() => {
    if (!rawProducts) return [];
    const list = [...rawProducts];
    if (sort === "new")
      return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "price_asc") return list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") return list.sort((a, b) => b.price - a.price);
    if (sort === "rating") return list.sort((a, b) => b.rating - a.rating);
    return list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }, [rawProducts, sort]);

  const activeFilters = useMemo(
    () =>
      [
        category && {
          label: category,
          clear: () => setFilter("category", undefined),
        },
        metal && { label: metal, clear: () => setFilter("metal", undefined) },
        gemstone && {
          label: gemstone,
          clear: () => setFilter("gemstone", undefined),
        },
        occasion && {
          label: occasion,
          clear: () => setFilter("occasion", undefined),
        },
        priceKey &&
          priceRange && {
            label: priceRange.label,
            clear: () => setFilter("priceKey", undefined),
          },
        search && {
          label: `"${search}"`,
          clear: () => setFilter("search", undefined),
        },
      ].filter(Boolean) as { label: string; clear: () => void }[],
    [
      category,
      metal,
      gemstone,
      occasion,
      priceKey,
      priceRange,
      search,
      setFilter,
    ],
  );

  const clearAllFilters = useCallback(() => {
    navigate({
      search: () => ({
        category: "",
        metal: "",
        gemstone: "",
        occasion: "",
        priceKey: "",
        sort: sort,
        search: "",
      }),
      replace: true,
    });
  }, [navigate, sort]);

  return (
    <Layout>
      {/* ── Hero Header ── */}
      <section className="relative py-16 md:py-20 bg-card border-b border-border/10 overflow-hidden">
        {/* Animated gold border bottom */}
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
          style={{ transformOrigin: "center" }}
        />
        {/* Background diamond motif */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, oklch(var(--primary)) 0%, transparent 60%), radial-gradient(circle at 80% 50%, oklch(var(--accent)) 0%, transparent 60%)",
          }}
        />

        <div className="container max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <motion.nav
            className="flex items-center gap-2 mb-6"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-smooth"
            >
              Aetheria
            </Link>
            <ChevronRight className="w-3 h-3 text-muted-foreground/40" />
            <span className="text-[10px] font-body tracking-[0.2em] uppercase text-primary">
              The Collection
            </span>
          </motion.nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-body tracking-[0.25em] uppercase text-primary">
                  Maison Aetheria
                </span>
                <Sparkles className="w-3 h-3 text-primary/60" />
              </div>

              {/* Title */}
              <h1 className="font-display italic text-4xl md:text-5xl lg:text-6xl text-foreground leading-none">
                The Collection
              </h1>

              {/* Animated gold rule */}
              <motion.div
                className="h-px w-24 bg-gradient-to-r from-primary/80 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />

              <p className="text-sm md:text-base text-muted-foreground font-body font-light max-w-md leading-relaxed">
                Each piece a singular work of art. Discover handcrafted
                jewellery where timeless luxury meets celestial vision.
              </p>
            </motion.div>

            {/* Search input */}
            <motion.div
              className="relative w-full md:w-72 lg:w-80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="search"
                data-ocid="shop-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pieces, gems, metals…"
                className={cn(
                  "w-full pl-11 pr-10 py-3 rounded-full",
                  "glass border border-border/30 focus:border-primary/50",
                  "bg-transparent text-sm font-body text-foreground",
                  "placeholder:text-muted-foreground/50",
                  "outline-none focus:ring-1 focus:ring-primary/30",
                  "transition-smooth",
                )}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="py-10 bg-background min-h-[60vh]">
        <div className="container max-w-7xl mx-auto px-6">
          {/* ── Top bar: mobile filter + sort + count ── */}
          <div className="flex items-center justify-between gap-4 mb-6">
            {/* Mobile filter trigger */}
            <button
              type="button"
              data-ocid="filter-toggle-mobile"
              onClick={() => setMobileFiltersOpen(true)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-full border transition-smooth md:hidden",
                "text-xs font-body tracking-wide",
                activeFilters.length > 0
                  ? "border-primary/50 text-primary bg-primary/10"
                  : "border-border/40 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
            </button>

            {/* Count */}
            <p
              className="text-xs font-body text-muted-foreground flex-1 md:flex-none"
              data-ocid="product-count"
            >
              {isLoading ? (
                <span className="shimmer inline-block w-28 h-3 rounded" />
              ) : (
                <>
                  <span className="text-foreground font-medium">
                    {sorted.length}
                  </span>
                  {" of "}
                  <span className="text-foreground font-medium">
                    {totalCount}
                  </span>
                  {" pieces"}
                </>
              )}
            </p>

            {/* Sort Dropdown */}
            <div className="relative" ref={sortRef}>
              <button
                type="button"
                data-ocid="sort-select"
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border/40 text-xs font-body text-muted-foreground hover:border-primary/40 hover:text-foreground transition-smooth whitespace-nowrap"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                {SORT_OPTIONS.find((s) => s.value === sort)?.label}
                <ChevronDown
                  className={cn(
                    "w-3 h-3 transition-transform duration-200",
                    sortOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 glass-dark rounded-xl border border-border/20 py-1.5 z-20 shadow-xl"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => {
                          setSort(opt.value);
                          setSortOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2.5 text-xs font-body transition-smooth",
                          sort === opt.value
                            ? "text-primary bg-primary/5"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Active Filter Badges ── */}
          <AnimatePresence>
            {activeFilters.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-6"
              >
                <div className="flex flex-wrap items-center gap-2 py-1">
                  <span className="text-[10px] font-body tracking-[0.15em] uppercase text-muted-foreground mr-1">
                    Active:
                  </span>
                  <AnimatePresence mode="popLayout">
                    {activeFilters.map((f) => (
                      <ActiveBadge
                        key={f.label}
                        label={f.label}
                        onRemove={f.clear}
                      />
                    ))}
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    data-ocid="clear-all-filters"
                    className="ml-1 text-[10px] font-body tracking-widest uppercase text-muted-foreground/60 hover:text-primary transition-smooth underline-offset-2 hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Two-column layout: sidebar + grid ── */}
          <div className="flex gap-8 lg:gap-10 items-start">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-52 lg:w-60 flex-shrink-0 sticky top-24 glass rounded-2xl p-5 border border-border/20">
              <SidebarContent
                category={category}
                metal={metal}
                gemstone={gemstone}
                occasion={occasion}
                priceKey={priceKey}
                setCategory={setCategory}
                setMetal={setMetal}
                setGemstone={setGemstone}
                setOccasion={setOccasion}
                setPriceKey={setPriceKey}
              />
            </aside>

            {/* Product Grid */}
            <div className="flex-1 min-w-0">
              {isLoading ? (
                <LoadingSkeleton variant="product-grid" count={6} />
              ) : sorted.length === 0 ? (
                <EmptyState onClear={clearAllFilters} />
              ) : (
                <motion.div
                  key={`${category}-${metal}-${gemstone}-${occasion}-${priceKey}-${sort}-${search}`}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.07 },
                    },
                  }}
                >
                  {sorted.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        category={category}
        metal={metal}
        gemstone={gemstone}
        occasion={occasion}
        priceKey={priceKey}
        setCategory={setCategory}
        setMetal={setMetal}
        setGemstone={setGemstone}
        setOccasion={setOccasion}
        setPriceKey={setPriceKey}
      />
    </Layout>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <motion.div
      data-ocid="shop-empty"
      className="flex flex-col items-center justify-center py-24 px-6 text-center space-y-5"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-16 h-16 rounded-full glass-dark flex items-center justify-center border border-border/20 mb-2">
        <Gem className="w-7 h-7 text-primary/60" />
      </div>
      <p className="font-display italic text-2xl md:text-3xl text-foreground">
        No pieces found
      </p>
      <p className="text-sm text-muted-foreground font-body max-w-xs leading-relaxed">
        Your refined filters returned no results. Try broadening your search to
        explore the full collection.
      </p>
      <button
        type="button"
        onClick={onClear}
        data-ocid="empty-clear-filters"
        className="mt-2 px-8 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
      >
        Clear All Filters
      </button>
    </motion.div>
  );
}
