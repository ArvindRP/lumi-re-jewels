import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { useCartStore } from "@/store/cart";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const FREE_SHIPPING_THRESHOLD = 500;

const formatPrice = (p: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(p);

function ShippingProgress({ total }: { total: number }) {
  if (total >= FREE_SHIPPING_THRESHOLD) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 px-4 py-3"
      >
        <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
        <p className="text-xs font-body text-primary tracking-wide">
          You qualify for complimentary shipping
        </p>
      </motion.div>
    );
  }

  const remaining = FREE_SHIPPING_THRESHOLD - total;
  const progress = (total / FREE_SHIPPING_THRESHOLD) * 100;

  return (
    <div className="space-y-2">
      <p className="text-xs font-body text-muted-foreground">
        Add{" "}
        <span className="text-primary font-medium">
          {formatPrice(remaining)}
        </span>{" "}
        more for complimentary shipping
      </p>
      <div className="h-1 rounded-full bg-muted/40 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full rounded-full bg-primary"
        />
      </div>
    </div>
  );
}

export function CartPage() {
  const { items, removeItem, updateQuantity, total, itemCount } =
    useCartStore();

  const subtotal = total;
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : 95;
  const estimatedTotal = subtotal + shipping;

  return (
    <Layout>
      <section className="py-12">
        <div className="container max-w-5xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-8 text-xs font-body tracking-widest uppercase text-muted-foreground">
            <Link
              to="/shop"
              className="hover:text-foreground transition-smooth"
            >
              Shop
            </Link>
            <ArrowRight className="w-3 h-3" />
            <span className="text-foreground">Shopping Bag</span>
          </nav>

          <div className="flex items-center gap-4 mb-10">
            <Link
              to="/shop"
              className="text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Back to shop"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-display italic text-3xl md:text-4xl text-foreground">
              Your Bag
            </h1>
            {itemCount > 0 && (
              <span className="text-sm font-body text-muted-foreground">
                ({itemCount} {itemCount === 1 ? "piece" : "pieces"})
              </span>
            )}
          </div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="cart-page-empty"
              className="text-center py-28 space-y-8"
            >
              <div className="relative w-24 h-24 rounded-full mx-auto">
                <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10 text-primary/60" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-display italic text-3xl text-foreground">
                  Your bag is empty
                </p>
                <p className="text-sm text-muted-foreground font-body mt-2 max-w-xs mx-auto">
                  Discover our curated collections of exceptional jewellery,
                  each piece a work of art.
                </p>
              </div>
              <GoldDivider />
              <Link
                to="/shop"
                data-ocid="empty-cart-cta"
                className="inline-block px-10 py-4 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth glow-accent-sm"
              >
                Explore Collections
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Items List */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      transition={{ duration: 0.3 }}
                      data-ocid={`cart-item-${item.product.id}`}
                      className="flex gap-5 glass rounded-2xl p-4 border border-border/20 hover:border-border/40 transition-smooth"
                    >
                      <Link
                        to="/shop/$productId"
                        params={{ productId: item.product.id }}
                        className="flex-shrink-0"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl hover:opacity-80 transition-smooth"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to="/shop/$productId"
                              params={{ productId: item.product.id }}
                            >
                              <h3 className="font-display italic text-base md:text-lg text-foreground hover:text-primary transition-smooth truncate">
                                {item.product.name}
                              </h3>
                            </Link>
                            <p className="text-xs text-muted-foreground font-body mt-0.5">
                              {item.product.metal} · {item.product.gemstone}
                            </p>
                            <p className="text-xs text-muted-foreground/60 font-body">
                              {item.product.collection} Collection
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            data-ocid={`remove-item-${item.product.id}`}
                            className="text-muted-foreground hover:text-destructive transition-smooth flex-shrink-0 p-1 rounded-lg hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div
                            className="flex items-center gap-3 glass-dark rounded-full px-3 py-1.5 border border-border/10"
                            data-ocid={`qty-control-${item.product.id}`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                              }
                              aria-label="Decrease quantity"
                              className="hover:text-primary transition-smooth w-5 h-5 flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-body w-4 text-center font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                )
                              }
                              aria-label="Increase quantity"
                              className="hover:text-primary transition-smooth w-5 h-5 flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="font-body font-semibold text-foreground">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-muted-foreground font-body">
                                {formatPrice(item.product.price)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div
                  className="glass rounded-2xl p-6 border border-border/20 sticky top-28 space-y-5"
                  data-ocid="cart-order-summary"
                >
                  <h2 className="font-display italic text-xl text-foreground">
                    Order Summary
                  </h2>
                  <GoldDivider variant="left" />

                  <ShippingProgress total={subtotal} />

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-body text-muted-foreground">
                      <span>
                        Subtotal ({itemCount}{" "}
                        {itemCount === 1 ? "piece" : "pieces"})
                      </span>
                      <span className="text-foreground">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-body text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-primary">
                        {shipping === 0
                          ? "Complimentary"
                          : formatPrice(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-body text-muted-foreground">
                      <span>Taxes</span>
                      <span>Calculated at checkout</span>
                    </div>
                  </div>

                  <GoldDivider variant="left" />

                  <div className="flex justify-between font-body font-semibold text-foreground">
                    <span>Estimated Total</span>
                    <span className="text-primary text-lg">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>

                  <Link
                    to="/checkout"
                    data-ocid="cart-checkout-cta"
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth glow-accent-sm mt-2"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/shop"
                    className="block w-full text-center py-2 text-xs font-body text-muted-foreground hover:text-foreground tracking-widest uppercase transition-smooth"
                  >
                    Continue Shopping
                  </Link>

                  <div className="flex items-center justify-center gap-2 pt-2 border-t border-border/10">
                    <div className="flex gap-1.5">
                      {["visa", "mc", "amex", "paypal"].map((card) => (
                        <div
                          key={card}
                          className="w-8 h-5 rounded bg-muted/40 border border-border/20"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
