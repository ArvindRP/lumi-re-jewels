import { c as createLucideIcon, j as jsxRuntimeExports, L as Layout, m as motion, a as Link, G as GoldDivider, e as cn, r as reactExports } from "./index-BREPpyIS.js";
import { S as SectionTitle, u as useScroll, a as useTransform } from "./SectionTitle-BMgfs37X.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
import { G as Gem } from "./gem-D_KL9pnO.js";
import { M as MapPin } from "./map-pin-7lBWqiAl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
      key: "nnexq3"
    }
  ],
  ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
];
const Leaf = createLucideIcon("leaf", __iconNode$1);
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
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode);
const VALUES = [
  {
    icon: Gem,
    title: "Master Craftsmanship",
    description: "Every AETHERIA piece is handcrafted by master artisans with generations of expertise, using only the finest precious metals and ethically sourced gemstones."
  },
  {
    icon: Award,
    title: "Exceptional Quality",
    description: "We hold every piece to the most exacting standards. Each gemstone is hand-selected for exceptional colour, clarity, and brilliance before it earns a place in our collection."
  },
  {
    icon: Globe,
    title: "Global Heritage",
    description: "Our artisans draw from traditions spanning Paris, Milan, and the ateliers of Asia, weaving a global tapestry of jewellery-making excellence."
  },
  {
    icon: Leaf,
    title: "Ethical Responsibility",
    description: "AETHERIA is committed to responsible sourcing. All gemstones are certified conflict-free, and our metals are responsibly mined and traceable."
  }
];
const MILESTONES = [
  {
    year: "1923",
    title: "Founded in Paris",
    description: "AETHERIA opens its first atelier on the Rue de la Paix, establishing a legacy of uncompromising quality."
  },
  {
    year: "1958",
    title: "Royal Appointment",
    description: "Appointed as preferred jeweller to three European royal families, cementing our reputation for exceptional craftsmanship."
  },
  {
    year: "1989",
    title: "Global Expansion",
    description: "AETHERIA opens boutiques in London, New York, Tokyo, and Dubai, bringing our vision to discerning clients worldwide."
  },
  {
    year: "2005",
    title: "The Celestial Collection",
    description: "Our landmark collection inspired by the cosmos becomes the defining expression of our aesthetic philosophy."
  },
  {
    year: "2026",
    title: "A New Chapter",
    description: "AETHERIA enters the digital realm, bringing the boutique experience to collectors everywhere without compromise."
  }
];
const ATELIERS = [
  { city: "Paris", role: "Maison Principale", since: "Est. 1923" },
  { city: "Milan", role: "Gemstone Atelier", since: "Est. 1989" },
  { city: "Tokyo", role: "Asian Collections", since: "Est. 1994" },
  { city: "New York", role: "Americas Boutique", since: "Est. 1989" }
];
const STATS = [
  { value: "100+", label: "Years of Heritage" },
  { value: "50+", label: "Master Artisans" },
  { value: "12K+", label: "Pieces Created" },
  { value: "4", label: "Global Ateliers" }
];
function AboutHero() {
  const ref = reactExports.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      ref,
      className: "relative py-36 md:py-52 overflow-hidden bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            style: { y },
            className: "absolute inset-0 pointer-events-none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/about-atelier.dim_1200x800.jpg",
                  alt: "AETHERIA atelier — jewellers at work",
                  className: "w-full h-full object-cover opacity-25"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-card/50 via-card/30 to-card" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-10 left-1/3 w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-10 right-1/4 w-60 h-60 rounded-full bg-accent/6 blur-3xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            style: { opacity },
            className: "relative z-10 container max-w-4xl mx-auto px-6 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  className: "text-[10px] font-body tracking-[0.45em] uppercase text-primary mb-4",
                  children: "Since 1923"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.h1,
                {
                  initial: { opacity: 0, y: 36 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.15, duration: 0.7 },
                  className: "font-display italic text-5xl md:text-7xl lg:text-8xl text-foreground leading-tight mb-6",
                  children: [
                    "The House of",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-transparent bg-clip-text",
                        style: {
                          backgroundImage: "linear-gradient(90deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))"
                        },
                        children: "Timeless Light"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.4 },
                  className: "text-base text-muted-foreground font-body font-light leading-relaxed max-w-2xl mx-auto mt-4",
                  children: "For over a century, AETHERIA has been crafting jewellery that transcends time. We believe that each piece should tell a story — of the universe, of the human spirit, of a love that endures."
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.55 },
                  className: "mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20 rounded-2xl overflow-hidden glass border border-border/20",
                  children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-1 bg-background/30", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-2xl md:text-3xl text-primary", children: s.value }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: s.label })
                  ] }, s.label))
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutHero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          className: "relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[4/5] rounded-3xl overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/about-atelier.dim_1200x800.jpg",
                  alt: "AETHERIA master craftsmanship",
                  className: "w-full h-full object-cover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-6 -right-4 md:right-auto md:-left-6 max-w-xs glass rounded-2xl border border-border/20 p-5 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "w-5 h-5 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body font-light italic leading-relaxed", children: "Every stone has a story, and the jeweller's art is to let that story be told." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-widest uppercase text-primary", children: "— Elise Vauban, Founder" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7, delay: 0.1 },
          className: "space-y-6 pt-8 lg:pt-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionTitle,
              {
                eyebrow: "Our Foundation",
                title: "Born of a Celestial Vision",
                align: "left",
                subtitle: "AETHERIA was founded on a singular belief: that jewellery is not merely adornment — it is the tangible expression of the invisible. Of love, of aspiration, of the stars that guided us long before we could name them."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body font-light leading-relaxed", children: "Our founder, Elise Vauban, apprenticed under the finest goldsmiths of Paris before establishing AETHERIA in 1923. Her guiding philosophy was simple but profound: every stone has a story, and the jeweller's art is to let that story be told." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body font-light leading-relaxed", children: "Today, five generations later, we remain faithful to that vision. Our atelier in Paris employs over fifty master craftspeople, each devoted to their singular discipline — stone setting, engraving, metalwork, or enamel." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop",
                "data-ocid": "about-shop-cta",
                className: "inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-sm font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
                children: [
                  "Explore Our Pieces ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "Our Principles",
          title: "What We Stand For",
          subtitle: "AETHERIA is guided by four uncompromising principles that have shaped every piece we have ever made."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14", children: VALUES.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          className: "glass rounded-2xl p-6 border border-border/20 space-y-4 hover:border-primary/30 hover:shadow-glow-subtle transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-lg text-foreground", children: v.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body font-light leading-relaxed", children: v.description })
          ]
        },
        v.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 md:py-32 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "Our History", title: "A Century of Excellence" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-14 space-y-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-[4.5rem] md:left-[5.5rem] top-3 bottom-3 w-px bg-gradient-to-b from-primary/70 via-primary/30 to-transparent" }),
        MILESTONES.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.5, delay: i * 0.1 },
            className: "flex gap-6 md:gap-10 pb-10 last:pb-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-[4.5rem] md:w-[5.5rem] text-right pt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-sm text-primary", children: m.year }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex-shrink-0 mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3 h-3 rounded-full bg-primary shadow-glow-subtle ring-2 ring-primary/20" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-body font-medium text-foreground text-sm mb-1.5", children: m.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body font-light leading-relaxed", children: m.description })
              ] })
            ]
          },
          m.year
        ))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-card border-y border-border/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionTitle,
        {
          eyebrow: "Our Presence",
          title: "Ateliers Around the World",
          subtitle: "Each location carries the same commitment to excellence, adapted to the traditions and tastes of its region."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12", children: ATELIERS.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.45, delay: i * 0.08 },
          className: cn(
            "glass rounded-2xl p-6 border border-border/20 space-y-3 group",
            "hover:border-primary/30 transition-smooth"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-primary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body tracking-widest uppercase text-muted-foreground", children: a.since })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-2xl text-foreground group-hover:text-primary transition-smooth", children: a.city }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: a.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-0 pt-2" })
          ]
        },
        a.city
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 bg-background relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container max-w-3xl mx-auto px-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionTitle,
          {
            eyebrow: "Begin Your Story",
            title: "Every Piece Has Your Name",
            subtitle: "Discover the collection that speaks to you, or speak to our consultants about a bespoke commission."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center mt-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/shop",
              "data-ocid": "about-explore-cta",
              className: "px-8 py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth shadow-glow-subtle hover:shadow-glow-md inline-block",
              children: "Explore Collections"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/account",
              "data-ocid": "about-account-cta",
              className: "px-8 py-4 rounded-full border border-border/40 text-muted-foreground font-body text-xs tracking-widest uppercase hover:border-primary/60 hover:text-foreground transition-smooth inline-block",
              children: "My Account"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  AboutPage
};
