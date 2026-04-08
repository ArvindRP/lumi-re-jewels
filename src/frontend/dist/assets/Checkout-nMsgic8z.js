import { c as createLucideIcon, g as useCartStore, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Layout, a as Link, A as AnimatePresence, m as motion, G as GoldDivider, e as cn } from "./index-BREPpyIS.js";
import { P as Package } from "./package-BwIgWKcH.js";
import { A as ArrowLeft } from "./arrow-left-DSK9XLWq.js";
import { A as ArrowRight } from "./arrow-right-jjJWuqo7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
const STEP_CONFIG = [
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard }
];
const FREE_SHIPPING_THRESHOLD = 500;
const formatPrice = (p) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0
}).format(p);
const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "France",
  "Germany",
  "Italy",
  "Japan",
  "Singapore",
  "United Arab Emirates"
];
function StepIndicator({
  currentStep
}) {
  const currentIndex = STEP_CONFIG.findIndex((s) => s.id === currentStep);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs font-body tracking-widest uppercase", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/cart",
          className: "text-muted-foreground hover:text-foreground transition-smooth",
          children: "Cart"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-muted-foreground/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: currentStep === "shipping" ? "text-foreground" : "text-muted-foreground",
          children: "Shipping"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 text-muted-foreground/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: currentStep === "payment" ? "text-foreground" : "text-muted-foreground",
          children: "Payment"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto flex items-center gap-3", children: STEP_CONFIG.map((s, i) => {
      const isComplete = i < currentIndex;
      const isActive = s.id === currentStep;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-body font-semibold transition-smooth border",
              isComplete ? "bg-primary border-primary text-primary-foreground" : isActive ? "bg-primary/10 border-primary text-primary" : "bg-muted/30 border-border/20 text-muted-foreground"
            ),
            children: isComplete ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: i + 1 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "text-xs font-body tracking-widest uppercase hidden sm:block transition-smooth",
              isActive ? "text-foreground" : "text-muted-foreground"
            ),
            children: s.label
          }
        ),
        i < STEP_CONFIG.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-px bg-border/40 mx-1" })
      ] }, s.id);
    }) })
  ] });
}
function InputField({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("space-y-1.5", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: name,
        className: "block text-xs font-body text-muted-foreground tracking-wider uppercase",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: name,
        name,
        type,
        value,
        onChange,
        placeholder,
        "aria-label": label,
        "aria-invalid": !!error,
        "data-ocid": `input-${name}`,
        className: cn(
          "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
          "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
          error ? "border-destructive/60 focus:ring-destructive/30" : "border-border/30"
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: error && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        initial: { opacity: 0, y: -4 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0 },
        className: "text-xs font-body text-destructive",
        children: error
      }
    ) })
  ] });
}
function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState("shipping");
  const [isPlacing, setIsPlacing] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const [shipping, setShipping] = reactExports.useState({
    name: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States"
  });
  const [email, setEmail] = reactExports.useState("");
  const [payment, setPayment] = reactExports.useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: ""
  });
  const shippingCost = total >= FREE_SHIPPING_THRESHOLD ? 0 : 95;
  const estimatedTotal = total + shippingCost;
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShipping((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };
  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPayment((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };
  const validateShipping = () => {
    const newErrors = {};
    if (!shipping.name.trim()) newErrors.name = "Full name is required";
    if (!email.trim()) newErrors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Please enter a valid email address";
    if (!shipping.line1.trim()) newErrors.line1 = "Street address is required";
    if (!shipping.city.trim()) newErrors.city = "City is required";
    if (!shipping.state.trim())
      newErrors.state = "State / Province is required";
    if (!shipping.postalCode.trim())
      newErrors.postalCode = "Postal code is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validatePayment = () => {
    const newErrors = {};
    const cardDigits = payment.cardNumber.replace(/\s/g, "");
    if (!payment.nameOnCard.trim())
      newErrors.nameOnCard = "Name on card is required";
    if (!cardDigits || cardDigits.length < 13)
      newErrors.cardNumber = "Please enter a valid card number";
    if (!payment.expiry.trim() || !/^\d{2}\s*\/\s*\d{2}$/.test(payment.expiry))
      newErrors.expiry = "Format: MM / YY";
    if (!payment.cvv.trim() || payment.cvv.length < 3)
      newErrors.cvv = "Invalid CVV";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleContinueToPayment = () => {
    if (validateShipping()) {
      setStep("payment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const handlePlaceOrder = async () => {
    if (!validatePayment()) return;
    setIsPlacing(true);
    await new Promise((resolve) => setTimeout(resolve, 2e3));
    const orderNumber = `AE-${Date.now().toString().slice(-8).toUpperCase()}`;
    clearCart();
    navigate({
      to: "/order-confirmation",
      search: {
        orderNumber,
        estimatedDelivery: "7-10 business days"
      }
    });
  };
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };
  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    return digits;
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-xl mx-auto px-6 py-32 text-center space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 text-muted-foreground mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-2xl text-foreground", children: "Your bag is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/shop",
          className: "inline-block px-8 py-3.5 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth",
          children: "Explore Collections"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-6xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => step === "shipping" ? window.history.back() : setStep("shipping"),
          className: "text-muted-foreground hover:text-foreground transition-smooth",
          "aria-label": "Go back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-5 h-5" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-3xl md:text-4xl text-foreground", children: "Checkout" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { currentStep: step }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        step === "shipping" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20 },
            transition: { duration: 0.3, ease: "easeInOut" },
            className: "space-y-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6 md:p-8 border border-border/20 space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-xl text-foreground", children: "Shipping Information" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "name",
                      label: "Full Name",
                      placeholder: "Alexandra Winters",
                      value: shipping.name,
                      onChange: handleShippingChange,
                      error: errors.name,
                      className: "sm:col-span-2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "email",
                      label: "Email Address",
                      placeholder: "alexandra@example.com",
                      type: "email",
                      value: email,
                      onChange: (e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: "" }));
                      },
                      error: errors.email,
                      className: "sm:col-span-2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "line1",
                      label: "Street Address",
                      placeholder: "123 Maison Boulevard",
                      value: shipping.line1,
                      onChange: handleShippingChange,
                      error: errors.line1,
                      className: "sm:col-span-2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "line2",
                      label: "Apt / Suite (Optional)",
                      placeholder: "Suite 400",
                      value: shipping.line2 ?? "",
                      onChange: handleShippingChange,
                      className: "sm:col-span-2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "city",
                      label: "City",
                      placeholder: "New York",
                      value: shipping.city,
                      onChange: handleShippingChange,
                      error: errors.city
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "state",
                      label: "State / Province",
                      placeholder: "New York",
                      value: shipping.state,
                      onChange: handleShippingChange,
                      error: errors.state
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "postalCode",
                      label: "Postal Code",
                      placeholder: "10001",
                      value: shipping.postalCode,
                      onChange: handleShippingChange,
                      error: errors.postalCode
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "country",
                        className: "block text-xs font-body text-muted-foreground tracking-wider uppercase",
                        children: "Country"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "select",
                      {
                        id: "country",
                        name: "country",
                        value: shipping.country,
                        onChange: handleShippingChange,
                        "data-ocid": "input-country",
                        className: "w-full bg-card/60 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                        children: COUNTRIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c, children: c }, c))
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "continue-to-payment",
                  onClick: handleContinueToPayment,
                  className: "w-full py-4 rounded-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm flex items-center justify-center gap-2",
                  children: [
                    "Continue to Payment",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              )
            ]
          },
          "shipping"
        ),
        step === "payment" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20 },
            transition: { duration: 0.3, ease: "easeInOut" },
            className: "space-y-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-5 border border-border/20 flex items-start gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground tracking-widest uppercase mb-1", children: "Shipping to" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground", children: shipping.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body truncate", children: [
                    shipping.line1,
                    ", ",
                    shipping.city,
                    ", ",
                    shipping.state,
                    " ",
                    shipping.postalCode,
                    ", ",
                    shipping.country
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setStep("shipping"),
                    className: "text-xs font-body text-primary hover:text-primary/80 transition-smooth tracking-widest uppercase flex-shrink-0",
                    "data-ocid": "edit-shipping",
                    children: "Edit"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6 md:p-8 border border-border/20 space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-xl text-foreground", children: "Payment Details" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/20 border border-border/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Your payment information is encrypted and secure" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InputField,
                    {
                      name: "nameOnCard",
                      label: "Name on Card",
                      placeholder: "ALEXANDRA WINTERS",
                      value: payment.nameOnCard,
                      onChange: handlePaymentChange,
                      error: errors.nameOnCard
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "cardNumber",
                        className: "block text-xs font-body text-muted-foreground tracking-wider uppercase",
                        children: "Card Number"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "cardNumber",
                          name: "cardNumber",
                          value: payment.cardNumber,
                          onChange: (e) => {
                            const formatted = formatCardNumber(
                              e.target.value
                            );
                            setPayment((prev) => ({
                              ...prev,
                              cardNumber: formatted
                            }));
                            if (errors.cardNumber)
                              setErrors((prev) => ({
                                ...prev,
                                cardNumber: ""
                              }));
                          },
                          placeholder: "1234 5678 9012 3456",
                          "aria-label": "Card number",
                          "aria-invalid": !!errors.cardNumber,
                          "data-ocid": "input-card-number",
                          maxLength: 19,
                          className: cn(
                            "w-full bg-card/60 border rounded-xl px-4 py-3 pr-12 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                            "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                            errors.cardNumber ? "border-destructive/60" : "border-border/30"
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60 pointer-events-none" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: errors.cardNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.p,
                      {
                        initial: { opacity: 0, y: -4 },
                        animate: { opacity: 1, y: 0 },
                        exit: { opacity: 0 },
                        className: "text-xs font-body text-destructive",
                        children: errors.cardNumber
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "expiry",
                          className: "block text-xs font-body text-muted-foreground tracking-wider uppercase",
                          children: "Expiry Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "expiry",
                          name: "expiry",
                          value: payment.expiry,
                          onChange: (e) => {
                            const formatted = formatExpiry(e.target.value);
                            setPayment((prev) => ({
                              ...prev,
                              expiry: formatted
                            }));
                            if (errors.expiry)
                              setErrors((prev) => ({
                                ...prev,
                                expiry: ""
                              }));
                          },
                          placeholder: "MM / YY",
                          "aria-label": "Expiry date",
                          "aria-invalid": !!errors.expiry,
                          "data-ocid": "input-expiry",
                          maxLength: 7,
                          className: cn(
                            "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                            "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                            errors.expiry ? "border-destructive/60" : "border-border/30"
                          )
                        }
                      ),
                      errors.expiry && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-destructive", children: errors.expiry })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "cvv",
                          className: "block text-xs font-body text-muted-foreground tracking-wider uppercase",
                          children: "CVV"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "cvv",
                          name: "cvv",
                          value: payment.cvv,
                          onChange: (e) => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 4);
                            setPayment((prev) => ({ ...prev, cvv: val }));
                            if (errors.cvv)
                              setErrors((prev) => ({ ...prev, cvv: "" }));
                          },
                          placeholder: "•••",
                          "aria-label": "CVV",
                          "aria-invalid": !!errors.cvv,
                          "data-ocid": "input-cvv",
                          maxLength: 4,
                          className: cn(
                            "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                            "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                            errors.cvv ? "border-destructive/60" : "border-border/30"
                          )
                        }
                      ),
                      errors.cvv && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-destructive", children: errors.cvv })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground tracking-widest uppercase", children: "Items in your order" }),
                  items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-3 py-2 border-b border-border/10 last:border-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: item.product.images[0],
                            alt: item.product.name,
                            className: "w-12 h-12 object-cover rounded-lg flex-shrink-0"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-sm text-foreground truncate", children: item.product.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                            "Qty: ",
                            item.quantity,
                            " · ",
                            item.product.metal
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm font-medium text-foreground flex-shrink-0", children: formatPrice(item.product.price * item.quantity) })
                      ]
                    },
                    item.product.id
                  ))
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "place-order-btn",
                  onClick: handlePlaceOrder,
                  disabled: isPlacing,
                  className: cn(
                    "w-full py-5 rounded-full font-body text-sm tracking-widest uppercase transition-smooth flex items-center justify-center gap-3 relative overflow-hidden",
                    isPlacing ? "bg-primary/70 text-primary-foreground cursor-wait" : "bg-primary text-primary-foreground hover:bg-primary/90 glow-accent"
                  ),
                  children: isPlacing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        animate: { rotate: 360 },
                        transition: {
                          duration: 1,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "linear"
                        },
                        className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Placing Your Order…" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "absolute inset-0 rounded-full border border-primary/60",
                        animate: {
                          scale: [1, 1.05, 1],
                          opacity: [0.6, 0, 0.6]
                        },
                        transition: {
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY
                        }
                      }
                    )
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      "Place Order · ",
                      formatPrice(estimatedTotal)
                    ] })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs font-body text-muted-foreground", children: [
                "By placing your order, you agree to our",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/terms",
                    className: "text-primary underline underline-offset-2 hover:text-primary/80 transition-smooth",
                    children: "Terms & Conditions"
                  }
                ),
                " ",
                "and",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/privacy",
                    className: "text-primary underline underline-offset-2 hover:text-primary/80 transition-smooth",
                    children: "Privacy Policy"
                  }
                )
              ] })
            ]
          },
          "payment"
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass rounded-2xl p-6 border border-border/20 h-fit sticky top-28 space-y-5",
          "data-ocid": "checkout-order-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-lg text-foreground", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 max-h-52 overflow-y-auto pr-1", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.product.images[0],
                        alt: item.product.name,
                        className: "w-12 h-12 object-cover rounded-lg"
                      }
                    ),
                    item.quantity > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-body font-semibold flex items-center justify-center", children: item.quantity })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display italic text-xs text-foreground truncate", children: item.product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: item.product.metal })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs font-medium text-foreground flex-shrink-0", children: formatPrice(item.product.price * item.quantity) })
                ]
              },
              item.product.id
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm font-body", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(total) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Taxes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Calculated next" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, { variant: "left" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-body font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-lg", children: formatPrice(estimatedTotal) })
            ] })
          ]
        }
      )
    ] })
  ] }) }) });
}
export {
  CheckoutPage
};
