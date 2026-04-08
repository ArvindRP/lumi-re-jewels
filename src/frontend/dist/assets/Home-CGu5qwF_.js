import { c as createLucideIcon, j as jsxRuntimeExports, L as Layout, r as reactExports, m as motion, a as Link, G as GoldDivider, b as LoadingSkeleton } from "./index-BREPpyIS.js";
import { m as mockProducts, u as useNewArrivals, P as ProductCard, a as useFeaturedProducts } from "./use-backend-CfQO_Cs8.js";
import { u as useScroll, a as useTransform, S as SectionTitle } from "./SectionTitle-BMgfs37X.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
import { S as Star } from "./star-Cv8l575j.js";
import { G as Gem } from "./gem-D_KL9pnO.js";
import { S as Sparkles } from "./sparkles-mP1LgxUw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
function StarfieldCanvas() {
  const canvasRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const PARTICLE_COUNT = 110;
    const particles = Array.from(
      { length: PARTICLE_COUNT },
      () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 1 : -1
      })
    );
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir * 4e-3;
        if (p.alpha > 1 || p.alpha < 0) p.alphaDir *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.78 0.14 58 / ${p.alpha * 0.7})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "canvas",
    {
      ref: canvasRef,
      className: "absolute inset-0 w-full h-full pointer-events-none"
    }
  );
}
function HeroSection() {
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      ref,
      className: "relative min-h-screen flex items-center justify-center overflow-hidden",
      style: { marginTop: "-5rem" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { className: "absolute inset-0", style: { y: bgY }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-jewellery.dim_1600x900.jpg",
              alt: "",
              "aria-hidden": "true",
              className: "w-full h-[115%] object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/50 via-background/10 to-background" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,oklch(0.78_0.14_58/0.10)_0%,transparent_70%)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StarfieldCanvas, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent hidden lg:block" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent hidden lg:block" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            style: { opacity },
            className: "relative z-10 text-center px-6 max-w-4xl mx-auto pt-28",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, letterSpacing: "0.6em" },
                  animate: { opacity: 1, letterSpacing: "0.4em" },
                  transition: { duration: 1.2, delay: 0.3 },
                  className: "text-[10px] md:text-xs font-body tracking-[0.4em] uppercase text-primary mb-8",
                  children: "High Jewellery Collection 2026"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.h1,
                {
                  initial: { opacity: 0, y: 50, scale: 0.95 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  transition: { duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] },
                  className: "font-display italic text-[clamp(3.5rem,12vw,9rem)] text-foreground leading-none mb-2 tracking-tight",
                  children: "LUMIÈRE"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scaleX: 0, opacity: 0 },
                  animate: { scaleX: 1, opacity: 1 },
                  transition: { duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] },
                  className: "w-48 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-primary to-transparent"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, y: 15 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.9, delay: 0.9 },
                  className: "text-[10px] md:text-xs font-body tracking-[0.35em] uppercase text-muted-foreground mb-12",
                  children: "Architects of Timeless Luminescence"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 1.1 },
                  className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to: "/shop",
                        "data-ocid": "hero-cta-primary",
                        className: "group relative px-10 py-4 rounded-full overflow-hidden text-xs font-body tracking-[0.25em] uppercase transition-smooth",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80 group-hover:opacity-90 transition-smooth" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,oklch(0.78_0.14_58/0.4),transparent)]" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative text-primary-foreground", children: "Explore Collection" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/about",
                        "data-ocid": "hero-cta-story",
                        className: "px-10 py-4 rounded-full glass border border-primary/30 text-foreground/80 text-xs font-body tracking-[0.25em] uppercase hover:text-primary hover:border-primary/60 transition-smooth",
                        children: "Our Story"
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 1.8 },
            className: "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-body tracking-[0.3em] uppercase text-muted-foreground/50", children: "Scroll" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { y: [0, 8, 0] },
                  transition: {
                    duration: 1.8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  className: "w-px h-10 bg-gradient-to-b from-primary/50 to-transparent"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const collections = [
  {
    id: "celestial",
    name: "Celestial",
    tagline: "Sapphire & Diamond",
    description: "Stones that hold the universe within them — sapphires of celestial blue set in rose gold constellations.",
    image: "/assets/generated/product-ring-celestial.dim_800x800.jpg"
  },
  {
    id: "aurora",
    name: "Aurora",
    tagline: "Pearl & Diamond",
    description: "The bioluminescent beauty of deep oceans, translated into luminous pearl and diamond compositions.",
    image: "/assets/generated/product-necklace-aurora.dim_800x800.jpg"
  },
  {
    id: "eternal",
    name: "Eternal",
    tagline: "Diamond Classics",
    description: "Diamonds of exceptional fire, set in timeless silhouettes that speak across decades.",
    image: "/assets/generated/product-earrings-eternal.dim_800x800.jpg"
  },
  {
    id: "maison",
    name: "Maison Exclusif",
    tagline: "High Jewellery",
    description: "One-of-a-kind masterworks for those who understand that true luxury lies in the unrepeatable.",
    image: "/assets/generated/product-bracelet-celestine.dim_800x800.jpg"
  }
];
function CollectionsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Curated Collections",
            title: "Discover Your Story",
            subtitle: "Each collection is a narrative written in precious metals and gemstones, drawn from the wonders of the cosmos."
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16", children: collections.map((col, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7, delay: i * 0.12 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/shop",
            "data-ocid": `collection-card-${col.id}`,
            className: "group block relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: col.image,
                  alt: col.name,
                  loading: "lazy",
                  className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-107"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,oklch(0.78_0.14_58/0.18),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-[0.25em] uppercase text-primary mb-1", children: col.tagline }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-xl text-foreground leading-tight mb-1", children: col.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-body text-muted-foreground line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-smooth max-h-0 group-hover:max-h-20 overflow-hidden", children: col.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-smooth translate-y-2 group-hover:translate-y-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-widest uppercase text-primary", children: "Discover" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-primary" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 w-5 h-5 border-t border-r border-primary/40 opacity-0 group-hover:opacity-100 transition-smooth" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 w-5 h-5 border-b border-l border-primary/40 opacity-0 group-hover:opacity-100 transition-smooth" })
            ]
          }
        )
      },
      col.id
    )) })
  ] }) });
}
const bestsellerItems = [
  mockProducts[0],
  // Celestial Ring
  mockProducts[1],
  // Aurora Necklace
  mockProducts[4]
  // Rouge Pendant
];
function BestsellersSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        className: "mb-20",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Bestsellers",
            title: "Icons of Luminescence",
            subtitle: "Our most beloved creations — pieces that have found their keepers across the world."
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-24", children: bestsellerItems.map((product, i) => {
      const isEven = i % 2 === 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.9, delay: 0.1 },
          className: `grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:[direction:ltr]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/shop/$productId",
                params: { productId: product.id },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative overflow-hidden rounded-3xl aspect-square max-w-md mx-auto lg:max-w-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.images[0],
                      alt: product.name,
                      loading: "lazy",
                      className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-transparent to-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 border border-primary/0 group-hover:border-primary/20 rounded-3xl transition-smooth" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary/60" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary/60" })
                ] })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:[direction:ltr] space-y-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-body tracking-[0.35em] uppercase text-primary mb-2", children: [
                  product.collection,
                  " Collection"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-4xl md:text-5xl text-foreground leading-tight mb-1", children: product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground tracking-wide", children: product.subtitle })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base font-body text-muted-foreground leading-relaxed font-light max-w-md", children: product.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-3.5 h-3.5 fill-primary text-primary"
                  },
                  s
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
                  product.rating,
                  " · ",
                  product.reviewCount,
                  " Reviews"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-2xl text-foreground", children: new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 0
                }).format(product.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/shop/$productId",
                    params: { productId: product.id },
                    "data-ocid": `bestseller-cta-${product.id}`,
                    className: "group inline-flex items-center gap-2 px-7 py-3 rounded-full border border-primary/50 text-xs font-body tracking-[0.2em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
                    children: [
                      "View Piece",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 transition-transform group-hover:translate-x-1" })
                    ]
                  }
                )
              ] })
            ] })
          ]
        },
        product.id
      );
    }) })
  ] }) });
}
function NewArrivalsSection() {
  const { data: newArrivals, isLoading } = useNewArrivals();
  const trackRef = reactExports.useRef(null);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const dragStartX = reactExports.useRef(0);
  const dragScrollLeft = reactExports.useRef(0);
  const onMouseDown = (e) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - trackRef.current.offsetLeft;
    dragScrollLeft.current = trackRef.current.scrollLeft;
  };
  const onMouseMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    trackRef.current.scrollLeft = dragScrollLeft.current - (x - dragStartX.current) * 1.5;
  };
  const onMouseUp = () => setIsDragging(false);
  const items = (newArrivals ?? []).slice(0, 6);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "Just Arrived",
              title: "New Luminescence",
              align: "left",
              divider: true
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7, delay: 0.2 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "new-arrivals-view-all",
              className: "hidden md:flex items-center gap-2 text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth",
              children: [
                "All New Arrivals ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "product-grid", count: 4 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: trackRef,
        "data-ocid": "new-arrivals-carousel",
        onMouseDown,
        onMouseMove,
        onMouseUp,
        onMouseLeave: onMouseUp,
        className: `flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`,
        style: { scrollbarWidth: "none", msOverflowStyle: "none" },
        children: items.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 40 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6, delay: i * 0.08 },
            className: "snap-start flex-shrink-0 w-[260px] sm:w-[300px]",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, variant: "featured" })
          },
          product.id
        ))
      }
    )
  ] }) });
}
const promises = [
  {
    id: "craftsmanship",
    Icon: Gem,
    label: "Master Craftsmanship",
    desc: "Every piece is handcrafted by artisans trained in centuries-old techniques, spending hundreds of hours on a single creation."
  },
  {
    id: "ethical",
    Icon: Shield,
    label: "Ethical Sourcing",
    desc: "All gemstones are fully certified conflict-free. We partner only with mines that meet the highest ethical and environmental standards."
  },
  {
    id: "heritage",
    Icon: Sparkles,
    label: "A Century of Heritage",
    desc: "Founded in 1923 and refined across generations, our Maison carries a legacy of excellence worn by royalty and collectors worldwide."
  }
];
function BrandPromiseSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 md:py-32 relative overflow-hidden bg-muted/10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_40%_at_50%_50%,oklch(0.78_0.14_58/0.05),transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "Our Promise",
              title: "The Maison Standard",
              subtitle: "Three pillars upon which every LUMIÈRE creation stands — a commitment that never wavers."
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-8 mt-16", children: promises.map(({ id, Icon, label, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.7, delay: i * 0.15 },
          className: "group glass rounded-3xl p-8 border border-border/20 hover:border-primary/30 transition-smooth hover:glow-accent-sm text-center",
          "data-ocid": `promise-${id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6 group-hover:bg-primary/20 transition-smooth mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { className: "my-4 justify-center" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-xl text-foreground mb-3", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground leading-relaxed font-light", children: desc })
          ]
        },
        id
      )) })
    ] })
  ] });
}
function AtelierSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -50 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
        className: "space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "The Maison",
              title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                "Where Ancient Craft",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                "Meets Celestial Vision"
              ] }),
              align: "left",
              subtitle: "Founded by master artisans with a singular vision: to create jewellery that transcends time. Every piece begins as a sketch inspired by the cosmos and ends as a wearable universe."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-8 pt-2", children: [
            ["50+", "Master Artisans"],
            ["1923", "Founded"],
            ["140+", "Countries"],
            ["∞", "Stories Told"]
          ].map(([num, lbl]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-3xl text-primary", children: num }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground mt-0.5", children: lbl })
          ] }, lbl)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/about",
              "data-ocid": "story-cta",
              className: "inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border hover:border-primary text-sm font-body text-foreground hover:text-primary transition-smooth",
              children: [
                "Discover Our Story ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 50 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true },
        transition: { duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
        className: "relative",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[4/5] rounded-3xl overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/generated/about-atelier.dim_1200x800.jpg",
                alt: "LUMIÈRE atelier master craftsmanship",
                loading: "lazy",
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9, y: 20 },
              whileInView: { opacity: 1, scale: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6, delay: 0.6 },
              className: "absolute -bottom-6 -left-6 glass rounded-2xl p-5 border border-primary/25 glow-accent-sm",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gem, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-primary", children: "Certified" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-sm text-foreground", children: "Conflict-Free Gems" })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 -right-3 w-24 h-24 border border-primary/20 rounded-full pointer-events-none" })
        ]
      }
    )
  ] }) }) });
}
const testimonials = [
  {
    id: "t1",
    quote: "The Aurora Necklace was the centrepiece of my wedding. Every guest was transfixed — it felt like wearing starlight.",
    name: "Sophia Marchetti",
    location: "Milan"
  },
  {
    id: "t2",
    quote: "LUMIÈRE's craftsmanship is in a category of its own. The Celestial Ring is beyond anything I have encountered in thirty years of collecting.",
    name: "James Ashford",
    location: "London"
  },
  {
    id: "t3",
    quote: "They created a bespoke piece that captured our love story perfectly. The attention to detail and artistry is extraordinary.",
    name: "Chloé Beaumont",
    location: "Paris"
  }
];
function TestimonialsSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto px-6 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.7 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Client Stories",
            title: "Written in Light",
            subtitle: "Those who wear LUMIÈRE carry a piece of artistry close to their heart."
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6 mt-16", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, delay: i * 0.15 },
        className: "glass rounded-2xl p-7 border border-border/20 text-left space-y-4 hover:border-primary/25 transition-smooth",
        "data-ocid": `testimonial-${t.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: "w-3.5 h-3.5 fill-primary text-primary"
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body font-light leading-relaxed italic", children: [
            '"',
            t.quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-sm text-foreground", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: t.location })
          ] })
        ]
      },
      t.id
    )) })
  ] }) });
}
function FeaturedSection() {
  const { data: featured, isLoading } = useFeaturedProducts();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionTitle,
            {
              eyebrow: "Featured Pieces",
              title: "Exceptional Selections",
              align: "left",
              divider: true
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7, delay: 0.2 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "featured-view-all",
              className: "hidden md:flex items-center gap-2 text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth",
              children: [
                "View All ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "product-grid", count: 4 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: (featured ?? []).slice(0, 4).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, delay: i * 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product })
      },
      product.id
    )) })
  ] }) });
}
function CtaBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 md:py-32 relative overflow-hidden bg-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,oklch(0.78_0.14_58/0.08),transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-3xl mx-auto px-6 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 },
        className: "space-y-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-[0.4em] uppercase text-primary", children: "Bespoke Service" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display italic text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight", children: [
            "A Piece Created",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "for You Alone"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground font-body font-light leading-relaxed max-w-xl mx-auto", children: "Commission a bespoke jewel that tells your unique story. Our master artisans will guide you through every stage, from design sketch to final creation." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/about",
                "data-ocid": "bespoke-cta",
                className: "group relative px-10 py-4 rounded-full overflow-hidden text-xs font-body tracking-[0.25em] uppercase transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80 group-hover:opacity-90 transition-smooth" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative text-primary-foreground", children: "Begin Your Journey" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/shop",
                "data-ocid": "browse-cta",
                className: "px-10 py-4 rounded-full glass border border-border hover:border-primary/50 text-foreground/80 text-xs font-body tracking-[0.25em] uppercase hover:text-primary transition-smooth",
                children: "Browse Collections"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CollectionsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BestsellersSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewArrivalsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BrandPromiseSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AtelierSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CtaBanner, {})
  ] });
}
export {
  HomePage
};
