import { c as createLucideIcon, f as useParams, g as useCartStore, h as useWishlistStore, r as reactExports, j as jsxRuntimeExports, L as Layout, b as LoadingSkeleton, a as Link, m as motion, A as AnimatePresence, e as cn, G as GoldDivider, i as ShoppingBag, H as Heart, k as ue } from "./index-BREPpyIS.js";
import { c as useProduct, d as useProductReviews, b as useProducts, P as ProductCard, e as useAddReview } from "./use-backend-CfQO_Cs8.js";
import { A as ArrowLeft } from "./arrow-left-DSK9XLWq.js";
import { C as ChevronRight } from "./chevron-right-CtuhgSao.js";
import { S as Star } from "./star-Cv8l575j.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomOut = createLucideIcon("zoom-out", __iconNode);
const SEED_REVIEWS = [
  {
    id: "rev-001",
    productId: "",
    userId: "u1",
    userName: "Marguerite L.",
    rating: 5,
    comment: "Absolutely breathtaking. The sapphire catches the light in the most extraordinary way. I receive compliments every time I wear it. Worth every penny.",
    createdAt: "2025-11-14"
  },
  {
    id: "rev-002",
    productId: "",
    userId: "u2",
    userName: "Theodora W.",
    rating: 5,
    comment: "Arrived in the most beautiful presentation box. The craftsmanship is flawless — exactly as described. AETHERIA has set a new standard for me.",
    createdAt: "2025-10-28"
  },
  {
    id: "rev-003",
    productId: "",
    userId: "u3",
    userName: "Isabelle M.",
    rating: 4,
    comment: "Exquisite design and quality materials. The rose gold has a wonderful warmth in person. I took off a star only because sizing ran slightly large.",
    createdAt: "2025-09-03"
  },
  {
    id: "rev-004",
    productId: "",
    userId: "u4",
    userName: "Celeste V.",
    rating: 5,
    comment: "A gift for my wife's anniversary — she wept when she opened the box. The piece looks even more magnificent in person than online.",
    createdAt: "2025-08-17"
  }
];
const EU_RING_SIZES = [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60];
function StarRow({
  rating,
  interactive = false,
  onSet
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "aria-label": `${s} star${s > 1 ? "s" : ""}`,
      onClick: () => interactive && (onSet == null ? void 0 : onSet(s)),
      onMouseEnter: () => interactive && setHovered(s),
      onMouseLeave: () => interactive && setHovered(0),
      className: cn(
        "transition-colors duration-150",
        !interactive && "pointer-events-none"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: cn(
            "w-4 h-4",
            s <= (hovered || rating) ? "fill-primary text-primary" : "text-muted-foreground/40"
          )
        }
      )
    },
    s
  )) });
}
function ReviewCard({ review }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5 },
      className: "glass rounded-2xl p-6 space-y-3 border border-border/20",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-medium text-foreground text-sm", children: review.userName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: review.createdAt })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: review.rating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground leading-relaxed", children: review.comment })
      ]
    }
  );
}
function RatingBars({ reviews }) {
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length
  }));
  const max = Math.max(...counts.map((c) => c.count), 1);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: counts.map(({ star, count }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground w-3 text-right", children: star }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-primary text-primary flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-border/30 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { width: 0 },
        whileInView: { width: `${count / max * 100}%` },
        viewport: { once: true },
        transition: { duration: 0.8, delay: (5 - star) * 0.1 },
        className: "h-full bg-primary rounded-full"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground w-4", children: count })
  ] }, star)) });
}
function AddReviewForm({
  productId,
  onAdded
}) {
  const [rating, setRating] = reactExports.useState(0);
  const [name, setName] = reactExports.useState("");
  const [comment, setComment] = reactExports.useState("");
  const { mutateAsync, isPending } = useAddReview();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating || !name.trim() || !comment.trim()) {
      ue.error("Please complete all fields and select a rating.");
      return;
    }
    await mutateAsync({ productId, rating, comment });
    onAdded({
      id: `rev-${Date.now()}`,
      productId,
      userId: "local",
      userName: name.trim(),
      rating,
      comment: comment.trim(),
      createdAt: (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA")
    });
    setRating(0);
    setName("");
    setComment("");
    ue.success("Thank you for your review.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "glass rounded-2xl p-6 space-y-4 border border-primary/15",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display italic text-lg text-foreground", children: "Share Your Experience" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: "Your Rating" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating, interactive: true, onSet: setRating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "review-name",
              className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground",
              children: "Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "review-name",
              type: "text",
              value: name,
              onChange: (e) => setName(e.target.value),
              placeholder: "Your name",
              className: "w-full bg-background/60 border border-border/30 rounded-xl px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "review-comment",
              className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground",
              children: "Review"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "review-comment",
              rows: 3,
              value: comment,
              onChange: (e) => setComment(e.target.value),
              placeholder: "Describe your experience with this piece…",
              className: "w-full bg-background/60 border border-border/30 rounded-xl px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth resize-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            "data-ocid": "submit-review",
            disabled: isPending,
            className: "w-full py-3 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth disabled:opacity-50",
            children: isPending ? "Submitting…" : "Submit Review"
          }
        )
      ]
    }
  );
}
function ProductDetailPage() {
  const { productId } = useParams({ from: "/shop/$productId" });
  const { data: product, isLoading } = useProduct(productId);
  const { data: backendReviews } = useProductReviews(productId);
  const { data: allProducts } = useProducts();
  const { addItem } = useCartStore();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const [activeImage, setActiveImage] = reactExports.useState(0);
  const [zoomed, setZoomed] = reactExports.useState(false);
  const [is360, setIs360] = reactExports.useState(false);
  const [frame360, setFrame360] = reactExports.useState(0);
  const [selectedSize, setSelectedSize] = reactExports.useState(null);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [activeTab, setActiveTab] = reactExports.useState("details");
  const [localReviews, setLocalReviews] = reactExports.useState([]);
  const carouselRef = reactExports.useRef(null);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-6 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", count: 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "text", count: 8 })
    ] }) }) });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6 py-32 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-4xl text-foreground mb-4", children: "Piece Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-8", children: "This piece may no longer be available." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          className: "px-8 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
          children: "Return to Shop"
        }
      )
    ] }) });
  }
  const wishlisted = isInWishlist(product.id);
  const related = (allProducts ?? []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const allReviews = [
    ...backendReviews ?? [],
    ...localReviews,
    ...SEED_REVIEWS.map((r) => ({ ...r, productId: product.id }))
  ];
  const galleryImages = product.images.length >= 2 ? product.images : Array.from(
    { length: Math.min(4, product.images.length + 3) },
    (_, i) => product.images[i % product.images.length]
  );
  const images360 = Array.from(
    { length: 8 },
    (_, i) => galleryImages[i % galleryImages.length]
  );
  const displayImages = is360 ? images360 : galleryImages;
  const currentImg = is360 ? images360[frame360] : displayImages[activeImage];
  const totalRating = allReviews.length > 0 ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length : product.rating;
  const formatPrice = (p) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0
  }).format(p);
  const handleAddToCart = () => {
    if (product.category === "Ring" && !selectedSize) {
      ue.error("Please select a ring size before adding to bag.");
      return;
    }
    addItem(product, quantity);
    ue.success(`${product.name} added to your bag`, {
      description: `Qty: ${quantity}`
    });
  };
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      ue.success("Link copied to clipboard");
    } catch {
      ue.error("Could not copy link");
    }
  };
  const handle360Prev = () => setFrame360((f) => (f - 1 + 8) % 8);
  const handle360Next = () => setFrame360((f) => (f + 1) % 8);
  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth"
    });
  };
  const materialDetails = [
    ["Metal", product.metal],
    ["Gemstone", product.gemstone !== "None" ? product.gemstone : "—"],
    ["Collection", product.collection],
    ...product.weight ? [["Weight", product.weight]] : [],
    ...product.dimensions ? [["Dimensions", product.dimensions]] : [],
    ["Category", product.category]
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "container max-w-7xl mx-auto px-6 pt-8 pb-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "nav",
            {
              "aria-label": "Breadcrumb",
              className: "flex items-center gap-2 text-xs font-body text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-primary transition-smooth", children: "Home" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", className: "hover:text-primary transition-smooth", children: "Shop" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/70 truncate max-w-[180px]", children: product.name })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "back-to-shop",
              className: "inline-flex items-center gap-1.5 mt-3 text-xs font-body text-muted-foreground hover:text-primary transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5" }),
                "Back to Collections"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 xl:gap-20 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.7 },
          className: "lg:sticky lg:top-24 space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "aria-label": zoomed ? "Zoom out" : "Zoom in — product image",
                className: cn(
                  "relative overflow-hidden rounded-3xl aspect-square bg-muted/10 border border-border/20 group w-full text-left",
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                ),
                onClick: () => !is360 && setZoomed((z) => !z),
                onKeyDown: (e) => e.key === "Enter" && !is360 && setZoomed((z) => !z),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.img,
                    {
                      src: currentImg,
                      alt: `${product.name} ${is360 ? `360° frame ${frame360 + 1}` : `view ${activeImage + 1}`}`,
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      exit: { opacity: 0 },
                      transition: { duration: 0.25 },
                      className: cn(
                        "w-full h-full object-cover transition-transform duration-700",
                        zoomed && !is360 ? "scale-150" : "scale-100 group-hover:scale-105"
                      )
                    },
                    `${is360 ? "360" : "gallery"}-${is360 ? frame360 : activeImage}`
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 right-4 flex flex-col gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "zoom-btn",
                        onClick: (e) => {
                          e.stopPropagation();
                          setZoomed((z) => !z);
                          setIs360(false);
                        },
                        "aria-label": zoomed ? "Zoom out" : "Zoom in",
                        className: "w-9 h-9 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth",
                        children: zoomed ? /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomOut, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-4 h-4" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "view-360-btn",
                        onClick: (e) => {
                          e.stopPropagation();
                          setIs360((v) => !v);
                          setZoomed(false);
                          setFrame360(0);
                        },
                        "aria-label": "Toggle 360° view",
                        className: cn(
                          "w-9 h-9 glass rounded-full flex items-center justify-center transition-smooth",
                          is360 ? "text-primary border border-primary/40" : "text-muted-foreground hover:text-foreground"
                        ),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4" })
                      }
                    )
                  ] }),
                  is360 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          handle360Prev();
                        },
                        "aria-label": "Previous 360 frame",
                        className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-foreground hover:text-primary transition-smooth",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          handle360Next();
                        },
                        "aria-label": "Next 360 frame",
                        className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-foreground hover:text-primary transition-smooth",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5", children: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": `Frame ${i + 1}`,
                        onClick: (e) => {
                          e.stopPropagation();
                          setFrame360(i);
                        },
                        className: cn(
                          "rounded-full transition-smooth",
                          i === frame360 ? "w-4 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-foreground/30 hover:bg-primary/60"
                        )
                      },
                      `frame360-dot-${i}`
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4 glass px-3 py-1 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-widest uppercase text-primary", children: "360° View" }) })
                  ] }),
                  !is360 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-widest uppercase glass px-3 py-1 rounded-full text-primary border border-primary/20", children: product.collection }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 flex gap-1.5", children: [
                    product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body font-medium tracking-widest uppercase bg-primary text-primary-foreground px-2 py-0.5 rounded-full", children: "New" }),
                    product.comparePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body font-medium tracking-widest uppercase bg-destructive/90 text-destructive-foreground px-2 py-0.5 rounded-full", children: "Sale" })
                  ] })
                ]
              }
            ),
            !is360 && galleryImages.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto pb-1 scrollbar-none", children: galleryImages.map((img, idx) => {
              const thumbKey = `thumb-${img.split("/").pop() ?? img}-${idx}`.replaceAll(
                /\W/g,
                "-"
              );
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": `View angle ${idx + 1}`,
                  "data-ocid": `thumb-view-${idx}`,
                  onClick: () => setActiveImage(idx),
                  className: cn(
                    "flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-smooth",
                    idx === activeImage ? "border-primary shadow-[0_0_12px_oklch(var(--primary)/0.4)]" : "border-border/20 opacity-60 hover:opacity-100 hover:border-primary/40"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: img,
                      alt: "",
                      className: "w-full h-full object-cover"
                    }
                  )
                },
                thumbKey
              );
            }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.7, delay: 0.1 },
          className: "space-y-7",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-body tracking-[0.3em] uppercase text-primary mb-2", children: [
                product.collection,
                " Collection"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-4xl md:text-5xl xl:text-6xl text-foreground leading-tight", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mt-2 text-base", children: product.subtitle })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: Math.round(totalRating) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-body text-muted-foreground", children: [
                totalRating.toFixed(1),
                " · ",
                allReviews.length,
                " reviews"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-4xl text-foreground", children: formatPrice(product.price) }),
              product.comparePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl text-muted-foreground line-through font-body", children: formatPrice(product.comparePrice) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [
              product.metal,
              product.gemstone !== "None" ? product.gemstone : null,
              ...product.occasion
            ].filter(Boolean).map((badge) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[10px] font-body tracking-widest uppercase px-3 py-1.5 rounded-full border border-primary/25 text-primary/80 glass",
                children: badge
              },
              badge
            )) }),
            product.category === "Ring" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: "Ring Size (EU)" }),
                selectedSize && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-primary", children: [
                  "Selected: ",
                  selectedSize
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: EU_RING_SIZES.map((sz) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `size-${sz}`,
                  onClick: () => setSelectedSize(sz),
                  "aria-pressed": selectedSize === sz,
                  className: cn(
                    "w-11 h-11 rounded-full text-xs font-body border transition-smooth",
                    selectedSize === sz ? "bg-primary text-primary-foreground border-primary shadow-[0_0_16px_oklch(var(--primary)/0.4)]" : "border-border/30 text-muted-foreground hover:border-primary/50 hover:text-foreground glass"
                  ),
                  children: sz
                },
                `size-${sz}`
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: "Quantity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 glass rounded-full px-5 py-2.5 border border-border/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuantity(Math.max(1, quantity - 1)),
                    "aria-label": "Decrease quantity",
                    className: "w-5 h-5 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth text-lg leading-none",
                    children: "−"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 text-center font-body font-medium text-sm", children: quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQuantity(quantity + 1),
                    "aria-label": "Increase quantity",
                    className: "w-5 h-5 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth text-lg leading-none",
                    children: "+"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "add-to-cart",
                  onClick: handleAddToCart,
                  disabled: !product.inStock,
                  className: "flex-1 flex items-center justify-center gap-2.5 py-4 rounded-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase hover:opacity-90 shadow-[0_0_24px_oklch(var(--primary)/0.35)] transition-smooth disabled:opacity-50 disabled:cursor-not-allowed",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                    product.inStock ? "Add to Bag" : "Out of Stock"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "wishlist-btn",
                  onClick: () => wishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id),
                  "aria-label": wishlisted ? "Remove from wishlist" : "Add to wishlist",
                  className: cn(
                    "w-14 h-14 rounded-full flex items-center justify-center border transition-smooth",
                    wishlisted ? "border-primary bg-primary/10 text-primary shadow-[0_0_12px_oklch(var(--primary)/0.3)]" : "border-border/30 text-muted-foreground hover:border-primary hover:text-primary glass"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Heart,
                    {
                      className: cn("w-5 h-5", wishlisted && "fill-current")
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "share-btn",
                  onClick: handleShare,
                  "aria-label": "Share product",
                  className: "w-14 h-14 rounded-full flex items-center justify-center border border-border/30 text-muted-foreground hover:border-primary/50 hover:text-primary glass transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-5 h-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "copy-link-btn",
                onClick: handleShare,
                className: "inline-flex items-center gap-2 text-xs font-body text-muted-foreground hover:text-primary transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                  "Copy link to this piece"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6 border-b border-border/20", children: ["details", "materials", "care", "delivery"].map(
                (tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `tab-${tab}`,
                    onClick: () => setActiveTab(tab),
                    className: cn(
                      "pb-3 text-[11px] font-body tracking-widest uppercase transition-smooth border-b-2 -mb-px whitespace-nowrap",
                      activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    ),
                    children: tab.charAt(0).toUpperCase() + tab.slice(1)
                  },
                  tab
                )
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -8 },
                  transition: { duration: 0.25 },
                  children: [
                    activeTab === "details" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-light text-muted-foreground leading-relaxed", children: product.description }),
                    activeTab === "materials" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-5 border border-border/20 space-y-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: materialDetails.map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: k }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground font-medium", children: v })
                      ] }, k)) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-3 border-t border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground leading-relaxed", children: [
                        "Each piece in the ",
                        product.collection,
                        " collection is crafted using only ethically sourced materials, certified by the Responsible Jewellery Council. Our gemstones are hand-selected by master gemmologists for exceptional quality and provenance."
                      ] }) })
                    ] }),
                    activeTab === "care" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-5 border border-border/20 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: [
                      "Store in the provided AETHERIA pouch or box when not worn.",
                      "Clean gently with a soft lint-free cloth after each wear.",
                      "Avoid contact with perfume, cosmetics, hairspray, and chlorine.",
                      "Remove before swimming, bathing, or vigorous physical activity.",
                      "Professional ultrasonic cleaning and polishing recommended annually.",
                      "For gemstone pieces, protect from prolonged direct sunlight."
                    ].map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex gap-2.5 text-sm font-body text-muted-foreground",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5 flex-shrink-0", children: "·" }),
                          tip
                        ]
                      },
                      tip
                    )) }) }),
                    activeTab === "delivery" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-5 border border-border/20 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: [
                      "Complimentary signature-required delivery on all orders.",
                      "Delivered in AETHERIA's signature lacquered presentation box.",
                      "White glove delivery available in New York, London, Paris, Dubai.",
                      "Complimentary gift wrapping and hand-written message card.",
                      "International delivery to 50+ countries via insured courier.",
                      "30-day returns on unworn pieces in original condition."
                    ].map((note) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex gap-2.5 text-sm font-body text-muted-foreground",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5 flex-shrink-0", children: "·" }),
                          note
                        ]
                      },
                      note
                    )) }) })
                  ]
                },
                activeTab
              ) })
            ] })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/10 border-t border-border/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-3xl md:text-4xl text-foreground text-center mb-2", children: "Client Testimonials" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground font-body text-sm mb-12", children: "Experiences shared by our discerning clientele" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "space-y-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6 border border-primary/15 text-center space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-6xl text-foreground", children: totalRating.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: Math.round(totalRating) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground tracking-widest uppercase", children: [
                  "Based on ",
                  allReviews.length,
                  " reviews"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-6 border border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RatingBars, { reviews: allReviews }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AddReviewForm,
                {
                  productId: product.id,
                  onAdded: (r) => setLocalReviews((prev) => [r, ...prev])
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", "data-ocid": "reviews-list", children: allReviews.map((review) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review }, review.id)) })
      ] })
    ] }) }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          className: "flex items-center justify-between mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-[0.3em] uppercase text-primary mb-1", children: "You May Also Covet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-3xl text-foreground", children: "From the Same Collection" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Scroll related products left",
                  onClick: () => scrollCarousel("left"),
                  className: "w-10 h-10 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground border border-border/20 transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Scroll related products right",
                  onClick: () => scrollCarousel("right"),
                  className: "w-10 h-10 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground border border-border/20 transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          ref: carouselRef,
          className: "flex md:grid md:grid-cols-4 gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory",
          children: related.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.1 },
              className: "flex-shrink-0 w-[260px] md:w-auto snap-start",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p, variant: "compact" })
            },
            p.id
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          "data-ocid": "view-all-link",
          className: "inline-flex items-center gap-2 px-8 py-3 rounded-full border border-primary/40 text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
          children: "View Full Collection"
        }
      ) })
    ] }) })
  ] });
}
export {
  ProductDetailPage
};
