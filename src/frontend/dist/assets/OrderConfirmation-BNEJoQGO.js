import { c as createLucideIcon, d as useSearch, g as useCartStore, r as reactExports, j as jsxRuntimeExports, L as Layout, m as motion, G as GoldDivider, a as Link } from "./index-BREPpyIS.js";
import { S as Sparkles } from "./sparkles-mP1LgxUw.js";
import { P as Package } from "./package-BwIgWKcH.js";
import { M as MapPin } from "./map-pin-7lBWqiAl.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
const formatPrice = (p) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0
}).format(p);
function AnimatedCheckmark() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-28 h-28 mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { scale: 0.5, opacity: 0 },
        animate: { scale: 1.2, opacity: 0 },
        transition: {
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut"
        },
        className: "absolute inset-0 rounded-full bg-primary/20"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { scale: 0.5, opacity: 0 },
        animate: { scale: 1.1, opacity: 0 },
        transition: {
          duration: 1.5,
          delay: 0.3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut"
        },
        className: "absolute inset-0 rounded-full bg-primary/30"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { scale: 0 },
        animate: { scale: 1 },
        transition: { type: "spring", stiffness: 200, damping: 15, delay: 0.2 },
        className: "absolute inset-0 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { scale: 0, rotate: -30 },
            animate: { scale: 1, rotate: 0 },
            transition: {
              type: "spring",
              stiffness: 250,
              damping: 12,
              delay: 0.5
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-14 h-14 text-primary" })
          }
        )
      }
    )
  ] });
}
function OrderConfirmationPage() {
  const search = useSearch({
    from: "/order-confirmation"
  });
  const orderNumber = search.orderNumber ?? `AE-${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = search.estimatedDelivery ?? "7-10 business days";
  const { items } = useCartStore();
  const [snapshotItems] = reactExports.useState(items);
  const snapshotTotal = snapshotItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const hasConfettiRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (hasConfettiRef.current) return;
    hasConfettiRef.current = true;
  }, []);
  const steps = [
    {
      icon: CircleCheck,
      label: "Order Confirmed",
      description: "Your order has been received",
      delay: 0.6
    },
    {
      icon: Package,
      label: "Being Prepared",
      description: "Our artisans are handcrafting your piece",
      delay: 0.8
    },
    {
      icon: Mail,
      label: "Confirmation Sent",
      description: "Check your email for details",
      delay: 1
    },
    {
      icon: MapPin,
      label: "Estimated Delivery",
      description: estimatedDelivery,
      delay: 1.2
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "text-center space-y-8 mb-16",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCheckmark, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.4 },
              className: "space-y-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-primary tracking-widest uppercase", children: "Order Confirmed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-4xl md:text-5xl text-foreground", children: "Thank You" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base max-w-md mx-auto leading-relaxed", children: "Your AETHERIA piece will be prepared with the utmost care and devotion, then delivered in our signature presentation." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.5 },
              "data-ocid": "order-number-display",
              className: "inline-flex items-center gap-3 px-6 py-3 glass rounded-full border border-border/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-muted-foreground tracking-widest uppercase", children: "Order Reference" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-primary font-semibold tracking-wider", children: orderNumber })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.55 },
        className: "glass rounded-2xl p-6 md:p-8 border border-border/20 mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-xl text-foreground mb-6", children: "Your Order Journey" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: steps.map((step) => {
            const Icon = step.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: step.delay },
                className: "flex items-start gap-4 p-4 rounded-xl bg-muted/10 border border-border/10",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-medium text-foreground", children: step.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: step.description })
                  ] })
                ]
              },
              step.label
            );
          }) })
        ]
      }
    ),
    snapshotItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.7 },
        className: "glass rounded-2xl p-6 md:p-8 border border-border/20 mb-8",
        "data-ocid": "confirmation-items-list",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-xl text-foreground mb-6", children: "Items in Your Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: snapshotItems.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -10 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: 0.75 + index * 0.1 },
              className: "flex items-center gap-4 py-4 border-b border-border/10 last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.product.images[0],
                    alt: item.product.name,
                    className: "w-16 h-16 object-cover rounded-xl flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-base text-foreground truncate", children: item.product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: [
                    item.product.metal,
                    " · ",
                    item.product.gemstone
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60 font-body", children: [
                    "Qty: ",
                    item.quantity
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-foreground flex-shrink-0", children: formatPrice(item.product.price * item.quantity) })
              ]
            },
            item.product.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Order Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-lg", children: formatPrice(snapshotTotal) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.9 },
        className: "flex flex-col sm:flex-row gap-4 justify-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "confirmation-shop-cta",
              className: "flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm",
              children: [
                "Continue Shopping",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              "data-ocid": "confirmation-home-cta",
              className: "flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-border/40 text-muted-foreground font-body text-xs tracking-widest uppercase hover:border-primary/40 hover:text-foreground transition-smooth",
              children: "Return Home"
            }
          )
        ]
      }
    )
  ] }) }) });
}
export {
  OrderConfirmationPage
};
