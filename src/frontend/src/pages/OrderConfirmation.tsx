import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { useCartStore } from "@/store/cart";
import { Link, useSearch } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Package,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface OrderConfirmationSearch {
  orderNumber?: string;
  estimatedDelivery?: string;
}

// Items are captured before cart is cleared — use a ref snapshot
const formatPrice = (p: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(p);

function AnimatedCheckmark() {
  return (
    <div className="relative w-28 h-28 mx-auto">
      {/* Outer glow ring */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.2, opacity: 0 }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut",
        }}
        className="absolute inset-0 rounded-full bg-primary/20"
      />
      {/* Mid ring */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.1, opacity: 0 }}
        transition={{
          duration: 1.5,
          delay: 0.3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeOut",
        }}
        className="absolute inset-0 rounded-full bg-primary/30"
      />
      {/* Core circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="absolute inset-0 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 12,
            delay: 0.5,
          }}
        >
          <CheckCircle2 className="w-14 h-14 text-primary" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export function OrderConfirmationPage() {
  const search = useSearch({
    from: "/order-confirmation",
  }) as OrderConfirmationSearch;
  const orderNumber =
    search.orderNumber ?? `AE-${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = search.estimatedDelivery ?? "7-10 business days";

  // Capture items snapshot before they're cleared
  const { items } = useCartStore();
  const [snapshotItems] = useState(items);
  const snapshotTotal = snapshotItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const hasConfettiRef = useRef(false);

  useEffect(() => {
    if (hasConfettiRef.current) return;
    hasConfettiRef.current = true;
  }, []);

  const steps = [
    {
      icon: CheckCircle2,
      label: "Order Confirmed",
      description: "Your order has been received",
      delay: 0.6,
    },
    {
      icon: Package,
      label: "Being Prepared",
      description: "Our artisans are handcrafting your piece",
      delay: 0.8,
    },
    {
      icon: Mail,
      label: "Confirmation Sent",
      description: "Check your email for details",
      delay: 1.0,
    },
    {
      icon: MapPin,
      label: "Estimated Delivery",
      description: estimatedDelivery,
      delay: 1.2,
    },
  ];

  return (
    <Layout>
      <section className="py-16">
        <div className="container max-w-3xl mx-auto px-6">
          {/* Hero confirmation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-8 mb-16"
          >
            <AnimatedCheckmark />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <p className="text-xs font-body text-primary tracking-widest uppercase">
                Order Confirmed
              </p>
              <h1 className="font-display italic text-4xl md:text-5xl text-foreground">
                Thank You
              </h1>
              <p className="text-muted-foreground font-body text-base max-w-md mx-auto leading-relaxed">
                Your AETHERIA piece will be prepared with the utmost care and
                devotion, then delivered in our signature presentation.
              </p>
            </motion.div>

            <GoldDivider />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              data-ocid="order-number-display"
              className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full border border-border/20"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-body text-muted-foreground tracking-widest uppercase">
                Order Reference
              </span>
              <span className="font-mono text-sm text-primary font-semibold tracking-wider">
                {orderNumber}
              </span>
            </motion.div>
          </motion.div>

          {/* Order journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="glass rounded-2xl p-6 md:p-8 border border-border/20 mb-8"
          >
            <h2 className="font-display italic text-xl text-foreground mb-6">
              Your Order Journey
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: step.delay }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/10 border border-border/10"
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-body font-medium text-foreground">
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Items in order */}
          {snapshotItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-6 md:p-8 border border-border/20 mb-8"
              data-ocid="confirmation-items-list"
            >
              <h2 className="font-display italic text-xl text-foreground mb-6">
                Items in Your Order
              </h2>
              <div className="space-y-4">
                {snapshotItems.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.75 + index * 0.1 }}
                    className="flex items-center gap-4 py-4 border-b border-border/10 last:border-0"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display italic text-base text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-0.5">
                        {item.product.metal} · {item.product.gemstone}
                      </p>
                      <p className="text-xs text-muted-foreground/60 font-body">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-body font-semibold text-foreground flex-shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </motion.div>
                ))}
              </div>

              <GoldDivider variant="left" />

              <div className="flex justify-between font-body">
                <span className="text-muted-foreground text-sm">
                  Order Total
                </span>
                <span className="text-primary font-semibold text-lg">
                  {formatPrice(snapshotTotal)}
                </span>
              </div>
            </motion.div>
          )}

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/shop"
              data-ocid="confirmation-shop-cta"
              className="flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/"
              data-ocid="confirmation-home-cta"
              className="flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-border/40 text-muted-foreground font-body text-xs tracking-widest uppercase hover:border-primary/40 hover:text-foreground transition-smooth"
            >
              Return Home
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
