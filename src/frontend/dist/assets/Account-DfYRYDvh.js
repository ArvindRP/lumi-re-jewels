import { c as createLucideIcon, r as reactExports, h as useWishlistStore, j as jsxRuntimeExports, L as Layout, U as User, H as Heart, m as motion, e as cn, A as AnimatePresence, G as GoldDivider, a as Link, g as useCartStore, i as ShoppingBag } from "./index-BREPpyIS.js";
import { b as useProducts, P as ProductCard } from "./use-backend-CfQO_Cs8.js";
import { P as Package } from "./package-BwIgWKcH.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
import { C as ChevronDown } from "./chevron-down-DnymxuBa.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$1);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const MOCK_PROFILE = {
  name: "Alexandra Voss",
  email: "alexandra.voss@email.com",
  preferredMetals: ["Yellow Gold", "Rose Gold"],
  preferredGems: ["Diamond", "Sapphire"]
};
const METAL_OPTIONS = [
  "Yellow Gold",
  "White Gold",
  "Rose Gold",
  "Platinum",
  "Silver"
];
const GEM_OPTIONS = [
  "Diamond",
  "Sapphire",
  "Emerald",
  "Ruby",
  "Pearl",
  "Amethyst"
];
const MOCK_ORDERS = [
  {
    id: "AE-2024-00473",
    createdAt: "2024-11-14T10:22:00Z",
    status: "delivered",
    total: 18500,
    shippingAddress: {
      name: "Alexandra Voss",
      line1: "12 Rue de la Paix",
      city: "Paris",
      state: "Île-de-France",
      postalCode: "75001",
      country: "France"
    },
    items: [
      {
        product: {
          id: "ring-celestial-001",
          name: "The Celestial Ring",
          subtitle: "Sapphire & Diamond Pavé",
          description: "",
          price: 18500,
          images: ["/assets/generated/product-ring-celestial.dim_800x800.jpg"],
          category: "Ring",
          metal: "Rose Gold",
          gemstone: "Sapphire",
          occasion: ["Engagement"],
          collection: "Celestial",
          isFeatured: true,
          isNew: false,
          inStock: true,
          rating: 4.9,
          reviewCount: 47,
          tags: []
        },
        quantity: 1
      }
    ]
  },
  {
    id: "AE-2025-00129",
    createdAt: "2025-02-03T15:10:00Z",
    status: "shipped",
    total: 7200,
    shippingAddress: {
      name: "Alexandra Voss",
      line1: "12 Rue de la Paix",
      city: "Paris",
      state: "Île-de-France",
      postalCode: "75001",
      country: "France"
    },
    items: [
      {
        product: {
          id: "earrings-hoop-012",
          name: "Orbit Hoops",
          subtitle: "Diamond-Paved Gold Hoops",
          description: "",
          price: 7200,
          images: [
            "/assets/generated/product-earrings-eternal.dim_800x800.jpg"
          ],
          category: "Earrings",
          metal: "Yellow Gold",
          gemstone: "Diamond",
          occasion: ["Everyday"],
          collection: "Cosmos",
          isFeatured: false,
          isNew: false,
          inStock: true,
          rating: 4.8,
          reviewCount: 43,
          tags: []
        },
        quantity: 1
      }
    ]
  },
  {
    id: "AE-2025-00388",
    createdAt: "2025-04-01T09:45:00Z",
    status: "processing",
    total: 24800,
    shippingAddress: {
      name: "Alexandra Voss",
      line1: "12 Rue de la Paix",
      city: "Paris",
      state: "Île-de-France",
      postalCode: "75001",
      country: "France"
    },
    items: [
      {
        product: {
          id: "necklace-aurora-002",
          name: "Aurora Necklace",
          subtitle: "Diamond & Pearl Strand",
          description: "",
          price: 24800,
          images: ["/assets/generated/product-necklace-aurora.dim_800x800.jpg"],
          category: "Necklace",
          metal: "White Gold",
          gemstone: "Pearl",
          occasion: ["Wedding"],
          collection: "Aurora",
          isFeatured: true,
          isNew: false,
          inStock: true,
          rating: 4.8,
          reviewCount: 32,
          tags: []
        },
        quantity: 1
      }
    ]
  }
];
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    classes: "status-pending border"
  },
  processing: {
    label: "Processing",
    classes: "status-processing border"
  },
  shipped: {
    label: "Shipped",
    classes: "status-shipped border"
  },
  delivered: {
    label: "Delivered",
    classes: "status-delivered border"
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-destructive/15 text-destructive border-destructive/30"
  }
};
function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-body tracking-widest uppercase border",
        cfg.classes
      ),
      children: cfg.label
    }
  );
}
function formatPrice(p) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0
  }).format(p);
}
function formatDate(iso) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(iso));
}
function OrderRow({ order }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      className: "glass rounded-2xl border border-border/20 overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `order-row-${order.id}`,
            onClick: () => setExpanded((v) => !v),
            className: "w-full flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 text-left hover:bg-muted/10 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-body text-sm text-foreground font-medium tracking-wide", children: order.id }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block text-xs text-muted-foreground font-body", children: [
                  formatDate(order.createdAt),
                  " · ",
                  itemCount,
                  " piece",
                  itemCount !== 1 ? "s" : ""
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.status }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium text-foreground text-sm min-w-[4.5rem] text-right", children: formatPrice(order.total) }),
              expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/20 px-5 py-4 space-y-4", children: [
              order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.product.images[0],
                    alt: item.product.name,
                    className: "w-14 h-14 object-cover rounded-xl flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-sm text-foreground truncate", children: item.product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: [
                    item.product.metal,
                    " · ",
                    item.product.gemstone
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground flex-shrink-0", children: [
                  "× ",
                  item.quantity
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground font-medium flex-shrink-0", children: formatPrice(item.product.price * item.quantity) })
              ] }, item.product.id)),
              /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-body text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Ships to: ",
                  order.shippingAddress.city,
                  ",",
                  " ",
                  order.shippingAddress.country
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Complimentary Shipping" })
              ] })
            ] })
          },
          "details"
        ) })
      ]
    }
  );
}
function ProfileTab() {
  const [name, setName] = reactExports.useState(MOCK_PROFILE.name);
  const [email, setEmail] = reactExports.useState(MOCK_PROFILE.email);
  const [metals, setMetals] = reactExports.useState(
    MOCK_PROFILE.preferredMetals
  );
  const [gems, setGems] = reactExports.useState(MOCK_PROFILE.preferredGems);
  const [saving, setSaving] = reactExports.useState(false);
  const [saved, setSaved] = reactExports.useState(false);
  const toggleMetal = (m) => setMetals(
    (prev) => prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
  );
  const toggleGem = (g) => setGems(
    (prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
  );
  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }, 1200);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.35 },
      className: "space-y-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-20 h-20 rounded-full flex items-center justify-center",
                style: {
                  background: "conic-gradient(from 0deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))",
                  padding: "2px"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full rounded-full bg-card flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-2xl text-primary select-none", children: name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) }) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary-foreground" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-xl text-foreground", children: name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: "AETHERIA Member" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl border border-border/20 p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-body text-sm font-medium text-foreground tracking-wide", children: "Personal Information" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "profile-name",
                  className: "text-xs font-body tracking-widest uppercase text-muted-foreground",
                  children: "Full Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "profile-name",
                  "data-ocid": "profile-name-input",
                  type: "text",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  className: "w-full bg-muted/20 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "profile-email",
                  className: "text-xs font-body tracking-widest uppercase text-muted-foreground",
                  children: "Email"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "profile-email",
                  "data-ocid": "profile-email-input",
                  type: "email",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  className: "w-full bg-muted/20 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl border border-border/20 p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-body text-sm font-medium text-foreground tracking-wide", children: "Jewellery Preferences" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left", className: "my-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body tracking-widest uppercase text-muted-foreground", children: "Preferred Metals" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: METAL_OPTIONS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `pref-metal-${m.replace(" ", "-").toLowerCase()}`,
                onClick: () => toggleMetal(m),
                className: cn(
                  "px-4 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth",
                  metals.includes(m) ? "bg-primary/20 border-primary/60 text-primary" : "bg-muted/10 border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                ),
                children: m
              },
              m
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body tracking-widest uppercase text-muted-foreground", children: "Preferred Gemstones" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: GEM_OPTIONS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `pref-gem-${g.toLowerCase()}`,
                onClick: () => toggleGem(g),
                className: cn(
                  "px-4 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth",
                  gems.includes(g) ? "bg-primary/20 border-primary/60 text-primary" : "bg-muted/10 border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                ),
                children: g
              },
              g
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "profile-save-btn",
              onClick: handleSave,
              disabled: saving,
              className: cn(
                "flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-body tracking-widest uppercase transition-smooth",
                saving || saved ? "bg-primary/60 text-primary-foreground cursor-default" : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-subtle"
              ),
              children: saving ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }),
                "Saving…"
              ] }) : saved ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                "Saved"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                "Save Changes"
              ] })
            }
          ),
          saved && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, x: -8 },
              animate: { opacity: 1, x: 0 },
              exit: { opacity: 0 },
              className: "text-xs text-success font-body",
              children: "Profile updated successfully"
            }
          )
        ] })
      ]
    },
    "profile"
  );
}
function OrdersTab() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.35 },
      className: "space-y-4",
      children: MOCK_ORDERS.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          "data-ocid": "orders-empty",
          className: "glass rounded-2xl border border-border/20 p-14 text-center space-y-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-xl text-foreground", children: "No orders yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-2", children: "Your AETHERIA orders will appear here once placed." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop",
                className: "inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
                children: [
                  "Discover Pieces ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground tracking-wide", children: [
          MOCK_ORDERS.length,
          " orders in your history"
        ] }),
        MOCK_ORDERS.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrderRow, { order })
          },
          order.id
        ))
      ] })
    },
    "orders"
  );
}
function WishlistTab() {
  const { productIds, removeFromWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const { data: allProducts } = useProducts();
  const wishlistProducts = (allProducts ?? []).filter(
    (p) => productIds.includes(p.id)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.35 },
      children: wishlistProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          "data-ocid": "wishlist-empty",
          className: "glass rounded-2xl border border-border/20 p-14 text-center space-y-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-7 h-7 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-xl text-foreground", children: "Your wishlist awaits" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-2", children: "Save pieces that move you — they will be waiting here." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop",
                "data-ocid": "wishlist-empty-cta",
                className: "inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
                children: [
                  "Explore Collections ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground tracking-wide", children: [
          wishlistProducts.length,
          " saved piece",
          wishlistProducts.length !== 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-3 gap-4", children: wishlistProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95 },
            transition: { delay: i * 0.07 },
            className: "relative group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, variant: "compact" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `wishlist-move-to-cart-${product.id}`,
                    onClick: () => {
                      addItem(product);
                      removeFromWishlist(product.id);
                    },
                    className: "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-primary text-primary-foreground text-[10px] font-body tracking-widest uppercase transition-smooth hover:bg-primary/90",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3 h-3" }),
                      "Move to Bag"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `wishlist-remove-${product.id}`,
                    onClick: () => removeFromWishlist(product.id),
                    "aria-label": "Remove from wishlist",
                    className: "w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5 fill-current" })
                  }
                )
              ] })
            ]
          },
          product.id
        )) })
      ] })
    },
    "wishlist"
  );
}
const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart }
];
function AccountPage() {
  const [activeTab, setActiveTab] = reactExports.useState("profile");
  const { productIds } = useWishlistStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-14 bg-card border-b border-border/10 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-6 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0",
            style: {
              background: "conic-gradient(from 0deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))",
              padding: "2px"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full rounded-full bg-card flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-xl text-primary select-none", children: "AV" }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-body tracking-[0.35em] uppercase text-primary", children: "Welcome Back" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-3xl md:text-4xl text-foreground leading-tight", children: MOCK_PROFILE.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
            "AETHERIA Member · ",
            MOCK_ORDERS.length,
            " orders placed"
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "account-tabs",
          className: "flex gap-1 p-1 glass rounded-2xl border border-border/20 w-fit mb-10",
          role: "tablist",
          children: TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": isActive,
                "data-ocid": `account-tab-${tab.id}`,
                onClick: () => setActiveTab(tab.id),
                className: cn(
                  "relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-body tracking-widest uppercase transition-smooth",
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                ),
                children: [
                  isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      layoutId: "active-tab-bg",
                      className: "absolute inset-0 rounded-xl bg-primary",
                      transition: {
                        duration: 0.25,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative z-10 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
                    tab.label,
                    tab.id === "wishlist" && productIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-medium",
                          isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/20 text-primary"
                        ),
                        children: productIds.length
                      }
                    )
                  ] })
                ]
              },
              tab.id
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        activeTab === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileTab, {}),
        activeTab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersTab, {}),
        activeTab === "wishlist" && /* @__PURE__ */ jsxRuntimeExports.jsx(WishlistTab, {})
      ] })
    ] }) })
  ] });
}
export {
  AccountPage
};
