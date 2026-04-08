import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import type { ShippingAddress } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  Package,
  Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Step = "shipping" | "payment";

interface FormErrors {
  [key: string]: string;
}

const STEP_CONFIG: { id: Step; label: string; icon: typeof Truck }[] = [
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard },
];

const FREE_SHIPPING_THRESHOLD = 500;

const formatPrice = (p: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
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
  "United Arab Emirates",
];

function StepIndicator({
  currentStep,
}: {
  currentStep: Step;
}) {
  const currentIndex = STEP_CONFIG.findIndex((s) => s.id === currentStep);

  return (
    <div className="flex items-center gap-2 mb-12">
      {/* Breadcrumb text */}
      <nav className="flex items-center gap-2 text-xs font-body tracking-widest uppercase">
        <Link
          to="/cart"
          className="text-muted-foreground hover:text-foreground transition-smooth"
        >
          Cart
        </Link>
        <ArrowRight className="w-3 h-3 text-muted-foreground/40" />
        <span
          className={
            currentStep === "shipping"
              ? "text-foreground"
              : "text-muted-foreground"
          }
        >
          Shipping
        </span>
        <ArrowRight className="w-3 h-3 text-muted-foreground/40" />
        <span
          className={
            currentStep === "payment"
              ? "text-foreground"
              : "text-muted-foreground"
          }
        >
          Payment
        </span>
      </nav>

      <div className="ml-auto flex items-center gap-3">
        {STEP_CONFIG.map((s, i) => {
          const isComplete = i < currentIndex;
          const isActive = s.id === currentStep;
          return (
            <div key={s.id} className="flex items-center gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-body font-semibold transition-smooth border",
                  isComplete
                    ? "bg-primary border-primary text-primary-foreground"
                    : isActive
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-muted/30 border-border/20 text-muted-foreground",
                )}
              >
                {isComplete ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              <span
                className={cn(
                  "text-xs font-body tracking-widest uppercase hidden sm:block transition-smooth",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {s.label}
              </span>
              {i < STEP_CONFIG.length - 1 && (
                <div className="w-6 h-px bg-border/40 mx-1" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InputField({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
  className,
}: {
  name: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={name}
        className="block text-xs font-body text-muted-foreground tracking-wider uppercase"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={label}
        aria-invalid={!!error}
        data-ocid={`input-${name}`}
        className={cn(
          "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
          "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
          error
            ? "border-destructive/60 focus:ring-destructive/30"
            : "border-border/30",
        )}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs font-body text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("shipping");
  const [isPlacing, setIsPlacing] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [shipping, setShipping] = useState<ShippingAddress>({
    name: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
  });

  const [email, setEmail] = useState("");

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: "",
  });

  const shippingCost = total >= FREE_SHIPPING_THRESHOLD ? 0 : 95;
  const estimatedTotal = total + shippingCost;

  const handleShippingChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setShipping((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPayment((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateShipping = (): boolean => {
    const newErrors: FormErrors = {};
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

  const validatePayment = (): boolean => {
    const newErrors: FormErrors = {};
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
    // Simulate order placement
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const orderNumber = `AE-${Date.now().toString().slice(-8).toUpperCase()}`;
    clearCart();
    navigate({
      to: "/order-confirmation",
      search: {
        orderNumber,
        estimatedDelivery: "7-10 business days",
      },
    });
  };

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    return digits;
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container max-w-xl mx-auto px-6 py-32 text-center space-y-6">
          <Package className="w-12 h-12 text-muted-foreground mx-auto" />
          <p className="font-display italic text-2xl text-foreground">
            Your bag is empty
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
          >
            Explore Collections
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12">
        <div className="container max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-8">
            <button
              type="button"
              onClick={() =>
                step === "shipping"
                  ? window.history.back()
                  : setStep("shipping")
              }
              className="text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display italic text-3xl md:text-4xl text-foreground">
              Checkout
            </h1>
          </div>

          <StepIndicator currentStep={step} />

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form Area */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === "shipping" && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="space-y-6"
                  >
                    <div className="glass rounded-2xl p-6 md:p-8 border border-border/20 space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                          <Truck className="w-4 h-4 text-primary" />
                        </div>
                        <h2 className="font-display italic text-xl text-foreground">
                          Shipping Information
                        </h2>
                      </div>

                      <GoldDivider variant="left" />

                      <div className="grid sm:grid-cols-2 gap-5">
                        <InputField
                          name="name"
                          label="Full Name"
                          placeholder="Alexandra Winters"
                          value={shipping.name}
                          onChange={handleShippingChange}
                          error={errors.name}
                          className="sm:col-span-2"
                        />
                        <InputField
                          name="email"
                          label="Email Address"
                          placeholder="alexandra@example.com"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email)
                              setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          error={errors.email}
                          className="sm:col-span-2"
                        />
                        <InputField
                          name="line1"
                          label="Street Address"
                          placeholder="123 Maison Boulevard"
                          value={shipping.line1}
                          onChange={handleShippingChange}
                          error={errors.line1}
                          className="sm:col-span-2"
                        />
                        <InputField
                          name="line2"
                          label="Apt / Suite (Optional)"
                          placeholder="Suite 400"
                          value={shipping.line2 ?? ""}
                          onChange={handleShippingChange}
                          className="sm:col-span-2"
                        />
                        <InputField
                          name="city"
                          label="City"
                          placeholder="New York"
                          value={shipping.city}
                          onChange={handleShippingChange}
                          error={errors.city}
                        />
                        <InputField
                          name="state"
                          label="State / Province"
                          placeholder="New York"
                          value={shipping.state}
                          onChange={handleShippingChange}
                          error={errors.state}
                        />
                        <InputField
                          name="postalCode"
                          label="Postal Code"
                          placeholder="10001"
                          value={shipping.postalCode}
                          onChange={handleShippingChange}
                          error={errors.postalCode}
                        />
                        <div className="space-y-1.5">
                          <label
                            htmlFor="country"
                            className="block text-xs font-body text-muted-foreground tracking-wider uppercase"
                          >
                            Country
                          </label>
                          <select
                            id="country"
                            name="country"
                            value={shipping.country}
                            onChange={handleShippingChange}
                            data-ocid="input-country"
                            className="w-full bg-card/60 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth"
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      data-ocid="continue-to-payment"
                      onClick={handleContinueToPayment}
                      className="w-full py-4 rounded-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm flex items-center justify-center gap-2"
                    >
                      Continue to Payment
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="space-y-6"
                  >
                    {/* Shipping recap */}
                    <div className="glass rounded-2xl p-5 border border-border/20 flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-body text-muted-foreground tracking-widest uppercase mb-1">
                          Shipping to
                        </p>
                        <p className="text-sm font-body text-foreground">
                          {shipping.name}
                        </p>
                        <p className="text-xs text-muted-foreground font-body truncate">
                          {shipping.line1}, {shipping.city}, {shipping.state}{" "}
                          {shipping.postalCode}, {shipping.country}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep("shipping")}
                        className="text-xs font-body text-primary hover:text-primary/80 transition-smooth tracking-widest uppercase flex-shrink-0"
                        data-ocid="edit-shipping"
                      >
                        Edit
                      </button>
                    </div>

                    {/* Payment form */}
                    <div className="glass rounded-2xl p-6 md:p-8 border border-border/20 space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-primary" />
                        </div>
                        <h2 className="font-display italic text-xl text-foreground">
                          Payment Details
                        </h2>
                      </div>

                      <GoldDivider variant="left" />

                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/20 border border-border/10">
                        <Lock className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        <p className="text-xs font-body text-muted-foreground">
                          Your payment information is encrypted and secure
                        </p>
                      </div>

                      <div className="space-y-5">
                        <InputField
                          name="nameOnCard"
                          label="Name on Card"
                          placeholder="ALEXANDRA WINTERS"
                          value={payment.nameOnCard}
                          onChange={handlePaymentChange}
                          error={errors.nameOnCard}
                        />

                        <div className="space-y-1.5">
                          <label
                            htmlFor="cardNumber"
                            className="block text-xs font-body text-muted-foreground tracking-wider uppercase"
                          >
                            Card Number
                          </label>
                          <div className="relative">
                            <input
                              id="cardNumber"
                              name="cardNumber"
                              value={payment.cardNumber}
                              onChange={(e) => {
                                const formatted = formatCardNumber(
                                  e.target.value,
                                );
                                setPayment((prev) => ({
                                  ...prev,
                                  cardNumber: formatted,
                                }));
                                if (errors.cardNumber)
                                  setErrors((prev) => ({
                                    ...prev,
                                    cardNumber: "",
                                  }));
                              }}
                              placeholder="1234 5678 9012 3456"
                              aria-label="Card number"
                              aria-invalid={!!errors.cardNumber}
                              data-ocid="input-card-number"
                              maxLength={19}
                              className={cn(
                                "w-full bg-card/60 border rounded-xl px-4 py-3 pr-12 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                                "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                                errors.cardNumber
                                  ? "border-destructive/60"
                                  : "border-border/30",
                              )}
                            />
                            <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60 pointer-events-none" />
                          </div>
                          <AnimatePresence>
                            {errors.cardNumber && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="text-xs font-body text-destructive"
                              >
                                {errors.cardNumber}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="expiry"
                              className="block text-xs font-body text-muted-foreground tracking-wider uppercase"
                            >
                              Expiry Date
                            </label>
                            <input
                              id="expiry"
                              name="expiry"
                              value={payment.expiry}
                              onChange={(e) => {
                                const formatted = formatExpiry(e.target.value);
                                setPayment((prev) => ({
                                  ...prev,
                                  expiry: formatted,
                                }));
                                if (errors.expiry)
                                  setErrors((prev) => ({
                                    ...prev,
                                    expiry: "",
                                  }));
                              }}
                              placeholder="MM / YY"
                              aria-label="Expiry date"
                              aria-invalid={!!errors.expiry}
                              data-ocid="input-expiry"
                              maxLength={7}
                              className={cn(
                                "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                                "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                                errors.expiry
                                  ? "border-destructive/60"
                                  : "border-border/30",
                              )}
                            />
                            {errors.expiry && (
                              <p className="text-xs font-body text-destructive">
                                {errors.expiry}
                              </p>
                            )}
                          </div>
                          <div className="space-y-1.5">
                            <label
                              htmlFor="cvv"
                              className="block text-xs font-body text-muted-foreground tracking-wider uppercase"
                            >
                              CVV
                            </label>
                            <input
                              id="cvv"
                              name="cvv"
                              value={payment.cvv}
                              onChange={(e) => {
                                const val = e.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 4);
                                setPayment((prev) => ({ ...prev, cvv: val }));
                                if (errors.cvv)
                                  setErrors((prev) => ({ ...prev, cvv: "" }));
                              }}
                              placeholder="•••"
                              aria-label="CVV"
                              aria-invalid={!!errors.cvv}
                              data-ocid="input-cvv"
                              maxLength={4}
                              className={cn(
                                "w-full bg-card/60 border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/40",
                                "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-smooth",
                                errors.cvv
                                  ? "border-destructive/60"
                                  : "border-border/30",
                              )}
                            />
                            {errors.cvv && (
                              <p className="text-xs font-body text-destructive">
                                {errors.cvv}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Items recap */}
                      <div className="space-y-3 pt-2">
                        <p className="text-xs font-body text-muted-foreground tracking-widest uppercase">
                          Items in your order
                        </p>
                        {items.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-center gap-3 py-2 border-b border-border/10 last:border-0"
                          >
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-display italic text-sm text-foreground truncate">
                                {item.product.name}
                              </p>
                              <p className="text-xs text-muted-foreground font-body">
                                Qty: {item.quantity} · {item.product.metal}
                              </p>
                            </div>
                            <p className="font-body text-sm font-medium text-foreground flex-shrink-0">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Place Order */}
                    <button
                      type="button"
                      data-ocid="place-order-btn"
                      onClick={handlePlaceOrder}
                      disabled={isPlacing}
                      className={cn(
                        "w-full py-5 rounded-full font-body text-sm tracking-widest uppercase transition-smooth flex items-center justify-center gap-3 relative overflow-hidden",
                        isPlacing
                          ? "bg-primary/70 text-primary-foreground cursor-wait"
                          : "bg-primary text-primary-foreground hover:bg-primary/90 glow-accent",
                      )}
                    >
                      {isPlacing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }}
                            className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                          />
                          <span>Placing Your Order…</span>
                          {/* Gold pulse ring */}
                          <motion.div
                            className="absolute inset-0 rounded-full border border-primary/60"
                            animate={{
                              scale: [1, 1.05, 1],
                              opacity: [0.6, 0, 0.6],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Number.POSITIVE_INFINITY,
                            }}
                          />
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>
                            Place Order · {formatPrice(estimatedTotal)}
                          </span>
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs font-body text-muted-foreground">
                      By placing your order, you agree to our{" "}
                      <a
                        href="/terms"
                        className="text-primary underline underline-offset-2 hover:text-primary/80 transition-smooth"
                      >
                        Terms &amp; Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="/privacy"
                        className="text-primary underline underline-offset-2 hover:text-primary/80 transition-smooth"
                      >
                        Privacy Policy
                      </a>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary Sidebar */}
            <div
              className="glass rounded-2xl p-6 border border-border/20 h-fit sticky top-28 space-y-5"
              data-ocid="checkout-order-summary"
            >
              <h3 className="font-display italic text-lg text-foreground">
                Order Summary
              </h3>
              <GoldDivider variant="left" />

              <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center gap-3"
                  >
                    <div className="relative flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      {item.quantity > 1 && (
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-body font-semibold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display italic text-xs text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-body">
                        {item.product.metal}
                      </p>
                    </div>
                    <p className="font-body text-xs font-medium text-foreground flex-shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <GoldDivider variant="left" />

              <div className="space-y-2 text-sm font-body">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-primary">
                    {shippingCost === 0
                      ? "Complimentary"
                      : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span>Calculated next</span>
                </div>
              </div>

              <GoldDivider variant="left" />

              <div className="flex justify-between font-body font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-primary text-lg">
                  {formatPrice(estimatedTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
