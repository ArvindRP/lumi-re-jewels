import { g as useCartStore, j as jsxRuntimeExports, L as Layout, a as Link, m as motion, i as ShoppingBag, G as GoldDivider, A as AnimatePresence, T as Trash2, M as Minus, P as Plus } from "./index-BREPpyIS.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
import { A as ArrowLeft } from "./arrow-left-DSK9XLWq.js";
import { S as Sparkles } from "./sparkles-mP1LgxUw.js";
const FREE_SHIPPING_THRESHOLD = 500;
const formatPrice = (p) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0
}).format(p);
function ShippingProgress({ total }) {
  if (total >= FREE_SHIPPING_THRESHOLD) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        className: "flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 px-4 py-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-primary tracking-wide", children: "You qualify for complimentary shipping" })
        ]
      }
    );
  }
  const remaining = FREE_SHIPPING_THRESHOLD - total;
  const progress = total / FREE_SHIPPING_THRESHOLD * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
      "Add",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium", children: formatPrice(remaining) }),
      " ",
      "more for complimentary shipping"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { width: 0 },
        animate: { width: `${progress}%` },
        transition: { duration: 0.6, ease: "easeOut" },
        className: "h-full rounded-full bg-primary"
      }
    ) })
  ] });
}
function CartPage() {
  const { items, removeItem, updateQuantity, total, itemCount } = useCartStore();
  const subtotal = total;
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : 95;
  const estimatedTotal = subtotal + shipping;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 mb-8 text-xs font-body tracking-widest uppercase text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          className: "hover:text-foreground transition-smooth",
          children: "Shop"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Shopping Bag" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          className: "text-muted-foreground hover:text-foreground transition-smooth",
          "aria-label": "Back to shop",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-3xl md:text-4xl text-foreground", children: "Your Bag" }),
      itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-body text-muted-foreground", children: [
        "(",
        itemCount,
        " ",
        itemCount === 1 ? "piece" : "pieces",
        ")"
      ] })
    ] }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        "data-ocid": "cart-page-empty",
        className: "text-center py-28 space-y-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-24 h-24 rounded-full mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-primary/10 animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-primary/60" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-3xl text-foreground", children: "Your bag is empty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-2 max-w-xs mx-auto", children: "Discover our curated collections of exceptional jewellery, each piece a work of art." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/shop",
              "data-ocid": "empty-cart-cta",
              className: "inline-block px-10 py-4 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth glow-accent-sm",
              children: "Explore Collections"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          layout: true,
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, x: -20, height: 0 },
          transition: { duration: 0.3 },
          "data-ocid": `cart-item-${item.product.id}`,
          className: "flex gap-5 glass rounded-2xl p-4 border border-border/20 hover:border-border/40 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/shop/$productId",
                params: { productId: item.product.id },
                className: "flex-shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.product.images[0],
                    alt: item.product.name,
                    className: "w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl hover:opacity-80 transition-smooth"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/shop/$productId",
                      params: { productId: item.product.id },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-base md:text-lg text-foreground hover:text-primary transition-smooth truncate", children: item.product.name })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: [
                    item.product.metal,
                    " · ",
                    item.product.gemstone
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60 font-body", children: [
                    item.product.collection,
                    " Collection"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeItem(item.product.id),
                    "aria-label": `Remove ${item.product.name}`,
                    "data-ocid": `remove-item-${item.product.id}`,
                    className: "text-muted-foreground hover:text-destructive transition-smooth flex-shrink-0 p-1 rounded-lg hover:bg-destructive/10",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 glass-dark rounded-full px-3 py-1.5 border border-border/10",
                    "data-ocid": `qty-control-${item.product.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          ),
                          "aria-label": "Decrease quantity",
                          className: "hover:text-primary transition-smooth w-5 h-5 flex items-center justify-center",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body w-4 text-center font-medium", children: item.quantity }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.product.id,
                            item.quantity + 1
                          ),
                          "aria-label": "Increase quantity",
                          className: "hover:text-primary transition-smooth w-5 h-5 flex items-center justify-center",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-foreground", children: formatPrice(item.product.price * item.quantity) }),
                  item.quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                    formatPrice(item.product.price),
                    " each"
                  ] })
                ] })
              ] })
            ] })
          ]
        },
        item.product.id
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass rounded-2xl p-6 border border-border/20 sticky top-28 space-y-5",
          "data-ocid": "cart-order-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-xl text-foreground", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShippingProgress, { total: subtotal }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-body text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Subtotal (",
                  itemCount,
                  " ",
                  itemCount === 1 ? "piece" : "pieces",
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatPrice(subtotal) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-body text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: shipping === 0 ? "Complimentary" : formatPrice(shipping) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-body text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Taxes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Calculated at checkout" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-body font-semibold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Estimated Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-lg", children: formatPrice(estimatedTotal) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/checkout",
                "data-ocid": "cart-checkout-cta",
                className: "flex items-center justify-center gap-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm mt-2",
                children: [
                  "Proceed to Checkout",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/shop",
                className: "block w-full text-center py-2 text-xs font-body text-muted-foreground hover:text-foreground tracking-widest uppercase transition-smooth",
                children: "Continue Shopping"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-2 pt-2 border-t border-border/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: ["visa", "mc", "amex", "paypal"].map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-8 h-5 rounded bg-muted/40 border border-border/20"
              },
              card
            )) }) })
          ]
        }
      ) })
    ] })
  ] }) }) });
}
export {
  CartPage
};
