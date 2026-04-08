import { c as createLucideIcon, u as useNavigate, d as useSearch, r as reactExports, j as jsxRuntimeExports, L as Layout, m as motion, a as Link, S as Search, e as cn, X, A as AnimatePresence, b as LoadingSkeleton } from "./index-BREPpyIS.js";
import { b as useProducts, P as ProductCard } from "./use-backend-CfQO_Cs8.js";
import { C as ChevronRight } from "./chevron-right-CtuhgSao.js";
import { S as Sparkles } from "./sparkles-mP1LgxUw.js";
import { C as ChevronDown } from "./chevron-down-DnymxuBa.js";
import { G as Gem } from "./gem-D_KL9pnO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const CATEGORIES = [
  "Ring",
  "Necklace",
  "Earrings",
  "Bracelet",
  "Pendant",
  "Brooch"
];
const METALS = [
  "Yellow Gold",
  "White Gold",
  "Rose Gold",
  "Platinum",
  "Silver"
];
const GEMSTONES = [
  "Diamond",
  "Sapphire",
  "Emerald",
  "Ruby",
  "Pearl",
  "Amethyst"
];
const OCCASIONS = [
  "Everyday",
  "Wedding",
  "Engagement",
  "Anniversary",
  "Gift",
  "Statement"
];
const PRICE_RANGES = [
  { label: "Under $10k", min: 0, max: 1e4, key: "u10" },
  { label: "$10k – $20k", min: 1e4, max: 2e4, key: "10-20" },
  { label: "$20k – $40k", min: 2e4, max: 4e4, key: "20-40" },
  { label: "$40k+", min: 4e4, max: Number.POSITIVE_INFINITY, key: "o40" }
];
const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "New Arrivals", value: "new" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" }
];
function FilterSection({
  title,
  children,
  defaultOpen = true
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/20 pb-4 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen(!open),
        className: "w-full flex items-center justify-between py-3 text-xs font-body font-medium tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-smooth",
        children: [
          title,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronDown,
            {
              className: cn(
                "w-3.5 h-3.5 transition-transform duration-300",
                open && "rotate-180"
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.25, ease: "easeInOut" },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 pt-1 pb-2", children })
      }
    ) })
  ] });
}
function FilterChip({ label, active, onClick, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": rest["data-ocid"],
      className: cn(
        "px-3 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth whitespace-nowrap",
        active ? "border-primary bg-primary/15 text-primary shadow-[0_0_10px_oklch(var(--primary)/0.2)]" : "border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground"
      ),
      children: label
    }
  );
}
function ActiveBadge({ label, onRemove }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      onClick: onRemove,
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.8, opacity: 0 },
      transition: { duration: 0.18 },
      className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-xs font-body text-primary hover:bg-primary/20 transition-smooth",
      "data-ocid": `active-filter-${label.toLowerCase().replace(/\s/g, "-")}`,
      children: [
        label,
        /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
      ]
    }
  );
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
  onClose
}) {
  const hasFilters = !!(category || metal || gemstone || occasion || priceKey);
  function clearAll() {
    setCategory(void 0);
    setMetal(void 0);
    setGemstone(void 0);
    setOccasion(void 0);
    setPriceKey(void 0);
    onClose == null ? void 0 : onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pb-4 border-b border-border/20 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-medium tracking-[0.2em] uppercase text-foreground", children: "Refine" })
      ] }),
      hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: clearAll,
          className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth",
          children: "Clear all"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSection, { title: "Category", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterChip,
      {
        label: c,
        active: category === c,
        onClick: () => setCategory(category === c ? void 0 : c),
        "data-ocid": `filter-category-${c.toLowerCase()}`
      },
      c
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSection, { title: "Metal", children: METALS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterChip,
      {
        label: m,
        active: metal === m,
        onClick: () => setMetal(metal === m ? void 0 : m),
        "data-ocid": `filter-metal-${m.toLowerCase().replace(/\s/g, "-")}`
      },
      m
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSection, { title: "Gemstone", children: GEMSTONES.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterChip,
      {
        label: g,
        active: gemstone === g,
        onClick: () => setGemstone(gemstone === g ? void 0 : g),
        "data-ocid": `filter-gemstone-${g.toLowerCase()}`
      },
      g
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSection, { title: "Occasion", children: OCCASIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterChip,
      {
        label: o,
        active: occasion === o,
        onClick: () => setOccasion(occasion === o ? void 0 : o),
        "data-ocid": `filter-occasion-${o.toLowerCase()}`
      },
      o
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSection, { title: "Price Range", defaultOpen: false, children: PRICE_RANGES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterChip,
      {
        label: r.label,
        active: priceKey === r.key,
        onClick: () => setPriceKey(priceKey === r.key ? void 0 : r.key),
        "data-ocid": `filter-price-${r.key}`
      },
      r.key
    )) })
  ] });
}
function MobileFilterDrawer({
  isOpen,
  onClose,
  ...props
}) {
  reactExports.useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: onClose,
        className: "fixed inset-0 bg-background/60 backdrop-blur-sm z-40 md:hidden"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { y: "100%" },
        animate: { y: 0 },
        exit: { y: "100%" },
        transition: { type: "spring", damping: 30, stiffness: 300 },
        className: "fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border/20 rounded-t-3xl max-h-[85vh] overflow-y-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-border/40" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pb-8 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, { ...props, onClose }) })
        ]
      }
    )
  ] }) });
}
function ShopPage() {
  var _a;
  const navigate = useNavigate({ from: "/shop" });
  const searchParams = useSearch({ from: "/shop" });
  const category = searchParams.category || void 0;
  const metal = searchParams.metal || void 0;
  const gemstone = searchParams.gemstone || void 0;
  const occasion = searchParams.occasion || void 0;
  const priceKey = searchParams.priceKey || void 0;
  const sort = searchParams.sort || "featured";
  const search = searchParams.search || "";
  const setFilter = reactExports.useCallback(
    (key, value) => {
      navigate({
        search: (prev) => ({ ...prev, [key]: value ?? "" }),
        replace: true
      });
    },
    [navigate]
  );
  const setCategory = reactExports.useCallback(
    (v) => setFilter("category", v),
    [setFilter]
  );
  const setMetal = reactExports.useCallback(
    (v) => setFilter("metal", v),
    [setFilter]
  );
  const setGemstone = reactExports.useCallback(
    (v) => setFilter("gemstone", v),
    [setFilter]
  );
  const setOccasion = reactExports.useCallback(
    (v) => setFilter("occasion", v),
    [setFilter]
  );
  const setPriceKey = reactExports.useCallback(
    (v) => setFilter("priceKey", v),
    [setFilter]
  );
  const setSort = reactExports.useCallback((v) => setFilter("sort", v), [setFilter]);
  const setSearch = reactExports.useCallback(
    (v) => setFilter("search", v || void 0),
    [setFilter]
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = reactExports.useState(false);
  const [sortOpen, setSortOpen] = reactExports.useState(false);
  const sortRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    function handle(e) {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);
  const priceRange = reactExports.useMemo(
    () => PRICE_RANGES.find((r) => r.key === priceKey),
    [priceKey]
  );
  const { data: rawProducts, isLoading } = useProducts({
    category,
    metal,
    gemstone,
    occasion,
    minPrice: priceRange == null ? void 0 : priceRange.min,
    maxPrice: priceRange == null ? void 0 : priceRange.max,
    search: search || void 0
  });
  const totalCount = (rawProducts == null ? void 0 : rawProducts.length) ?? 0;
  const sorted = reactExports.useMemo(() => {
    if (!rawProducts) return [];
    const list = [...rawProducts];
    if (sort === "new")
      return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "price_asc") return list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") return list.sort((a, b) => b.price - a.price);
    if (sort === "rating") return list.sort((a, b) => b.rating - a.rating);
    return list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }, [rawProducts, sort]);
  const activeFilters = reactExports.useMemo(
    () => [
      category && {
        label: category,
        clear: () => setFilter("category", void 0)
      },
      metal && { label: metal, clear: () => setFilter("metal", void 0) },
      gemstone && {
        label: gemstone,
        clear: () => setFilter("gemstone", void 0)
      },
      occasion && {
        label: occasion,
        clear: () => setFilter("occasion", void 0)
      },
      priceKey && priceRange && {
        label: priceRange.label,
        clear: () => setFilter("priceKey", void 0)
      },
      search && {
        label: `"${search}"`,
        clear: () => setFilter("search", void 0)
      }
    ].filter(Boolean),
    [
      category,
      metal,
      gemstone,
      occasion,
      priceKey,
      priceRange,
      search,
      setFilter
    ]
  );
  const clearAllFilters = reactExports.useCallback(() => {
    navigate({
      search: () => ({
        category: "",
        metal: "",
        gemstone: "",
        occasion: "",
        priceKey: "",
        sort,
        search: ""
      }),
      replace: true
    });
  }, [navigate, sort]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-16 md:py-20 bg-card border-b border-border/10 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent",
          initial: { scaleX: 0, opacity: 0 },
          animate: { scaleX: 1, opacity: 1 },
          transition: { duration: 1.4, ease: "easeOut", delay: 0.3 },
          style: { transformOrigin: "center" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-[0.03] pointer-events-none",
          style: {
            backgroundImage: "radial-gradient(circle at 20% 50%, oklch(var(--primary)) 0%, transparent 60%), radial-gradient(circle at 80% 50%, oklch(var(--accent)) 0%, transparent 60%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.nav,
          {
            className: "flex items-center gap-2 mb-6",
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/",
                  className: "text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-smooth",
                  children: "Aetheria"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-muted-foreground/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-[0.2em] uppercase text-primary", children: "The Collection" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end md:justify-between gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "space-y-3",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, delay: 0.1 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-[0.25em] uppercase text-primary", children: "Maison Aetheria" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3 text-primary/60" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-4xl md:text-5xl lg:text-6xl text-foreground leading-none", children: "The Collection" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "h-px w-24 bg-gradient-to-r from-primary/80 to-transparent",
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1 },
                    transition: { duration: 0.8, delay: 0.5, ease: "easeOut" },
                    style: { transformOrigin: "left" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground font-body font-light max-w-md leading-relaxed", children: "Each piece a singular work of art. Discover handcrafted jewellery where timeless luxury meets celestial vision." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative w-full md:w-72 lg:w-80",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, delay: 0.25 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "search",
                    "data-ocid": "shop-search",
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    placeholder: "Search pieces, gems, metals…",
                    className: cn(
                      "w-full pl-11 pr-10 py-3 rounded-full",
                      "glass border border-border/30 focus:border-primary/50",
                      "bg-transparent text-sm font-body text-foreground",
                      "placeholder:text-muted-foreground/50",
                      "outline-none focus:ring-1 focus:ring-primary/30",
                      "transition-smooth"
                    )
                  }
                ),
                search && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSearch(""),
                    "aria-label": "Clear search",
                    className: "absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-background min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "filter-toggle-mobile",
            onClick: () => setMobileFiltersOpen(true),
            className: cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full border transition-smooth md:hidden",
              "text-xs font-body tracking-wide",
              activeFilters.length > 0 ? "border-primary/50 text-primary bg-primary/10" : "border-border/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-3.5 h-3.5" }),
              "Filters ",
              activeFilters.length > 0 && `(${activeFilters.length})`
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs font-body text-muted-foreground flex-1 md:flex-none",
            "data-ocid": "product-count",
            children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shimmer inline-block w-28 h-3 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: sorted.length }),
              " of ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: totalCount }),
              " pieces"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: sortRef, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "sort-select",
              onClick: () => setSortOpen(!sortOpen),
              className: "flex items-center gap-2 px-4 py-2.5 rounded-full border border-border/40 text-xs font-body text-muted-foreground hover:border-primary/40 hover:text-foreground transition-smooth whitespace-nowrap",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-3.5 h-3.5" }),
                (_a = SORT_OPTIONS.find((s) => s.value === sort)) == null ? void 0 : _a.label,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronDown,
                  {
                    className: cn(
                      "w-3 h-3 transition-transform duration-200",
                      sortOpen && "rotate-180"
                    )
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: sortOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: -6, scale: 0.97 },
              animate: { opacity: 1, y: 0, scale: 1 },
              exit: { opacity: 0, y: -6, scale: 0.97 },
              transition: { duration: 0.15 },
              className: "absolute right-0 top-full mt-2 w-48 glass-dark rounded-xl border border-border/20 py-1.5 z-20 shadow-xl",
              children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setSort(opt.value);
                    setSortOpen(false);
                  },
                  className: cn(
                    "w-full text-left px-4 py-2.5 text-xs font-body transition-smooth",
                    sort === opt.value ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  ),
                  children: opt.label
                },
                opt.value
              ))
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, height: 0 },
          animate: { opacity: 1, height: "auto" },
          exit: { opacity: 0, height: 0 },
          className: "overflow-hidden mb-6",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-[0.15em] uppercase text-muted-foreground mr-1", children: "Active:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: activeFilters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ActiveBadge,
              {
                label: f.label,
                onRemove: f.clear
              },
              f.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: clearAllFilters,
                "data-ocid": "clear-all-filters",
                className: "ml-1 text-[10px] font-body tracking-widest uppercase text-muted-foreground/60 hover:text-primary transition-smooth underline-offset-2 hover:underline",
                children: "Clear all"
              }
            )
          ] })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8 lg:gap-10 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden md:block w-52 lg:w-60 flex-shrink-0 sticky top-24 glass rounded-2xl p-5 border border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SidebarContent,
          {
            category,
            metal,
            gemstone,
            occasion,
            priceKey,
            setCategory,
            setMetal,
            setGemstone,
            setOccasion,
            setPriceKey
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "product-grid", count: 6 }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onClear: clearAllFilters }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6",
            initial: "hidden",
            animate: "visible",
            variants: {
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.07 }
              }
            },
            children: sorted.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                variants: {
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0 }
                },
                transition: {
                  duration: 0.45,
                  ease: [0.25, 0.1, 0.25, 1]
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
              },
              product.id
            ))
          },
          `${category}-${metal}-${gemstone}-${occasion}-${priceKey}-${sort}-${search}`
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      MobileFilterDrawer,
      {
        isOpen: mobileFiltersOpen,
        onClose: () => setMobileFiltersOpen(false),
        category,
        metal,
        gemstone,
        occasion,
        priceKey,
        setCategory,
        setMetal,
        setGemstone,
        setOccasion,
        setPriceKey
      }
    )
  ] });
}
function EmptyState({ onClear }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": "shop-empty",
      className: "flex flex-col items-center justify-center py-24 px-6 text-center space-y-5",
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full glass-dark flex items-center justify-center border border-border/20 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gem, { className: "w-7 h-7 text-primary/60" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-2xl md:text-3xl text-foreground", children: "No pieces found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body max-w-xs leading-relaxed", children: "Your refined filters returned no results. Try broadening your search to explore the full collection." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClear,
            "data-ocid": "empty-clear-filters",
            className: "mt-2 px-8 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
            children: "Clear All Filters"
          }
        )
      ]
    }
  );
}
export {
  ShopPage
};
