import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function CartDrawer() {
  const {
    items,
    isOpen,
    toggleCart,
    removeItem,
    updateQuantity,
    total,
    itemCount,
  } = useCartStore();

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(p);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
            onClick={toggleCart}
          />

          {/* Drawer */}
          <motion.aside
            data-ocid="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 flex flex-col glass-dark border-l border-border/30"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/20">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary" />
                <h2 className="font-display italic text-lg text-foreground">
                  Shopping Bag
                </h2>
                {itemCount > 0 && (
                  <span className="text-xs font-body text-muted-foreground">
                    ({itemCount})
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={toggleCart}
                aria-label="Close cart"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted/40 transition-smooth text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div
                  data-ocid="cart-empty"
                  className="flex flex-col items-center justify-center h-full gap-4 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-display italic text-lg text-foreground">
                      Your bag is empty
                    </p>
                    <p className="text-sm text-muted-foreground font-body mt-1">
                      Discover our collections
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={toggleCart}
                    className="mt-2 px-6 py-2.5 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    Explore Shop
                  </Link>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className="flex gap-4 glass rounded-xl p-3"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display italic text-sm text-foreground truncate">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground font-body">
                          {item.product.metal}
                        </p>
                        <p className="text-sm font-body font-medium text-foreground mt-1">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1 glass rounded-full px-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-6 h-6 flex items-center justify-center hover:text-primary transition-smooth"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-body w-4 text-center">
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
                              className="w-6 h-6 flex items-center justify-center hover:text-primary transition-smooth"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id)}
                            aria-label="Remove item"
                            className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth ml-auto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-border/20 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-body text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-body font-medium text-foreground">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Taxes and shipping calculated at checkout
                </p>
                <Link
                  to="/checkout"
                  onClick={toggleCart}
                  data-ocid="checkout-cta"
                  className={cn(
                    "block w-full text-center py-3.5 rounded-full",
                    "bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase",
                    "hover:bg-primary/90 transition-smooth shadow-glow-subtle hover:shadow-glow-md",
                  )}
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  onClick={toggleCart}
                  className="block w-full text-center py-2 text-xs font-body text-muted-foreground hover:text-foreground tracking-widest uppercase transition-smooth"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
