import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ProductCard } from "@/components/ui/ProductCard";
import { useProducts } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import type { GemstoneType, MetalType, Order } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Heart,
  Package,
  Save,
  ShoppingBag,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ── Mock data ──────────────────────────────────────────────────────────────────
const MOCK_PROFILE = {
  name: "Alexandra Voss",
  email: "alexandra.voss@email.com",
  preferredMetals: ["Yellow Gold", "Rose Gold"] as MetalType[],
  preferredGems: ["Diamond", "Sapphire"] as GemstoneType[],
};

const METAL_OPTIONS: MetalType[] = [
  "Yellow Gold",
  "White Gold",
  "Rose Gold",
  "Platinum",
  "Silver",
];
const GEM_OPTIONS: GemstoneType[] = [
  "Diamond",
  "Sapphire",
  "Emerald",
  "Ruby",
  "Pearl",
  "Amethyst",
];

const MOCK_ORDERS: Order[] = [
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
      country: "France",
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
          tags: [],
        },
        quantity: 1,
      },
    ],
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
      country: "France",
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
            "/assets/generated/product-earrings-eternal.dim_800x800.jpg",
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
          tags: [],
        },
        quantity: 1,
      },
    ],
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
      country: "France",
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
          tags: [],
        },
        quantity: 1,
      },
    ],
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    classes: "status-pending border",
  },
  processing: {
    label: "Processing",
    classes: "status-processing border",
  },
  shipped: {
    label: "Shipped",
    classes: "status-shipped border",
  },
  delivered: {
    label: "Delivered",
    classes: "status-delivered border",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-destructive/15 text-destructive border-destructive/30",
  },
};

function StatusBadge({ status }: { status: Order["status"] }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-body tracking-widest uppercase border",
        cfg.classes,
      )}
    >
      {cfg.label}
    </span>
  );
}

function formatPrice(p: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(p);
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

function OrderRow({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const itemCount = order.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <motion.div
      layout
      className="glass rounded-2xl border border-border/20 overflow-hidden"
    >
      {/* Summary row */}
      <button
        type="button"
        data-ocid={`order-row-${order.id}`}
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 text-left hover:bg-muted/10 transition-smooth"
      >
        <div className="flex-1 min-w-0 space-y-0.5">
          <span className="block font-body text-sm text-foreground font-medium tracking-wide">
            {order.id}
          </span>
          <span className="block text-xs text-muted-foreground font-body">
            {formatDate(order.createdAt)} · {itemCount} piece
            {itemCount !== 1 ? "s" : ""}
          </span>
        </div>
        <StatusBadge status={order.status} />
        <span className="font-body font-medium text-foreground text-sm min-w-[4.5rem] text-right">
          {formatPrice(order.total)}
        </span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>

      {/* Expanded details */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/20 px-5 py-4 space-y-4">
              {order.items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-14 h-14 object-cover rounded-xl flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display italic text-sm text-foreground truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body mt-0.5">
                      {item.product.metal} · {item.product.gemstone}
                    </p>
                  </div>
                  <span className="text-xs font-body text-muted-foreground flex-shrink-0">
                    × {item.quantity}
                  </span>
                  <span className="font-body text-sm text-foreground font-medium flex-shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
              <GoldDivider variant="left" className="my-2" />
              <div className="flex justify-between text-xs font-body text-muted-foreground">
                <span>
                  Ships to: {order.shippingAddress.city},{" "}
                  {order.shippingAddress.country}
                </span>
                <span className="text-primary">Complimentary Shipping</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Tab Panels ──────────────────────────────────────────────────────────────────

function ProfileTab() {
  const [name, setName] = useState(MOCK_PROFILE.name);
  const [email, setEmail] = useState(MOCK_PROFILE.email);
  const [metals, setMetals] = useState<MetalType[]>(
    MOCK_PROFILE.preferredMetals,
  );
  const [gems, setGems] = useState<GemstoneType[]>(MOCK_PROFILE.preferredGems);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleMetal = (m: MetalType) =>
    setMetals((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m],
    );

  const toggleGem = (g: GemstoneType) =>
    setGems((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }, 1200);
  };

  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      {/* Avatar */}
      <div className="flex items-center gap-5">
        <div className="relative flex-shrink-0">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background:
                "conic-gradient(from 0deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))",
              padding: "2px",
            }}
          >
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
              <span className="font-display italic text-2xl text-primary select-none">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)}
              </span>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary-foreground" />
          </div>
        </div>
        <div>
          <p className="font-display italic text-xl text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            AETHERIA Member
          </p>
        </div>
      </div>

      {/* Edit form */}
      <div className="glass rounded-2xl border border-border/20 p-6 space-y-5">
        <h3 className="font-body text-sm font-medium text-foreground tracking-wide">
          Personal Information
        </h3>
        <GoldDivider variant="left" className="my-0" />
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="profile-name"
              className="text-xs font-body tracking-widest uppercase text-muted-foreground"
            >
              Full Name
            </label>
            <input
              id="profile-name"
              data-ocid="profile-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-muted/20 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="profile-email"
              className="text-xs font-body tracking-widest uppercase text-muted-foreground"
            >
              Email
            </label>
            <input
              id="profile-email"
              data-ocid="profile-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-muted/20 border border-border/30 rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
            />
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="glass rounded-2xl border border-border/20 p-6 space-y-5">
        <h3 className="font-body text-sm font-medium text-foreground tracking-wide">
          Jewellery Preferences
        </h3>
        <GoldDivider variant="left" className="my-0" />

        <div className="space-y-3">
          <p className="text-xs font-body tracking-widest uppercase text-muted-foreground">
            Preferred Metals
          </p>
          <div className="flex flex-wrap gap-2">
            {METAL_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                data-ocid={`pref-metal-${m.replace(" ", "-").toLowerCase()}`}
                onClick={() => toggleMetal(m)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth",
                  metals.includes(m)
                    ? "bg-primary/20 border-primary/60 text-primary"
                    : "bg-muted/10 border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-body tracking-widest uppercase text-muted-foreground">
            Preferred Gemstones
          </p>
          <div className="flex flex-wrap gap-2">
            {GEM_OPTIONS.map((g) => (
              <button
                key={g}
                type="button"
                data-ocid={`pref-gem-${g.toLowerCase()}`}
                onClick={() => toggleGem(g)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-body tracking-wide border transition-smooth",
                  gems.includes(g)
                    ? "bg-primary/20 border-primary/60 text-primary"
                    : "bg-muted/10 border-border/30 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          data-ocid="profile-save-btn"
          onClick={handleSave}
          disabled={saving}
          className={cn(
            "flex items-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-body tracking-widest uppercase transition-smooth",
            saving || saved
              ? "bg-primary/60 text-primary-foreground cursor-default"
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-subtle",
          )}
        >
          {saving ? (
            <>
              <span className="w-3.5 h-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
              Saving…
            </>
          ) : saved ? (
            <>
              <Save className="w-3.5 h-3.5" />
              Saved
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </>
          )}
        </button>
        {saved && (
          <motion.p
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-success font-body"
          >
            Profile updated successfully
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}

function OrdersTab() {
  return (
    <motion.div
      key="orders"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="space-y-4"
    >
      {MOCK_ORDERS.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          data-ocid="orders-empty"
          className="glass rounded-2xl border border-border/20 p-14 text-center space-y-5"
        >
          <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto">
            <Package className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display italic text-xl text-foreground">
              No orders yet
            </p>
            <p className="text-sm text-muted-foreground font-body mt-2">
              Your AETHERIA orders will appear here once placed.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
          >
            Discover Pieces <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      ) : (
        <>
          <p className="text-xs font-body text-muted-foreground tracking-wide">
            {MOCK_ORDERS.length} orders in your history
          </p>
          {MOCK_ORDERS.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <OrderRow order={order} />
            </motion.div>
          ))}
        </>
      )}
    </motion.div>
  );
}

function WishlistTab() {
  const { productIds, removeFromWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const { data: allProducts } = useProducts();
  const wishlistProducts = (allProducts ?? []).filter((p) =>
    productIds.includes(p.id),
  );

  return (
    <motion.div
      key="wishlist"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      {wishlistProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          data-ocid="wishlist-empty"
          className="glass rounded-2xl border border-border/20 p-14 text-center space-y-5"
        >
          <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display italic text-xl text-foreground">
              Your wishlist awaits
            </p>
            <p className="text-sm text-muted-foreground font-body mt-2">
              Save pieces that move you — they will be waiting here.
            </p>
          </div>
          <Link
            to="/shop"
            data-ocid="wishlist-empty-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
          >
            Explore Collections <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-body text-muted-foreground tracking-wide">
            {wishlistProducts.length} saved piece
            {wishlistProducts.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlistProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.07 }}
                className="relative group"
              >
                <ProductCard product={product} variant="compact" />
                {/* Action overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <button
                    type="button"
                    data-ocid={`wishlist-move-to-cart-${product.id}`}
                    onClick={() => {
                      addItem(product);
                      removeFromWishlist(product.id);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-primary text-primary-foreground text-[10px] font-body tracking-widest uppercase transition-smooth hover:bg-primary/90"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    data-ocid={`wishlist-remove-${product.id}`}
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth"
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

type TabId = "profile" | "orders" | "wishlist";

const TABS: { id: TabId; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
];

export function AccountPage() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const { productIds } = useWishlistStore();

  return (
    <Layout>
      {/* Account header */}
      <section className="py-14 bg-card border-b border-border/10 relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  "conic-gradient(from 0deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))",
                padding: "2px",
              }}
            >
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="font-display italic text-xl text-primary select-none">
                  AV
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-body tracking-[0.35em] uppercase text-primary">
                Welcome Back
              </p>
              <h1 className="font-display italic text-3xl md:text-4xl text-foreground leading-tight">
                {MOCK_PROFILE.name}
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                AETHERIA Member · {MOCK_ORDERS.length} orders placed
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-background">
        <div className="container max-w-7xl mx-auto px-6">
          {/* Tab Navigation */}
          <div
            data-ocid="account-tabs"
            className="flex gap-1 p-1 glass rounded-2xl border border-border/20 w-fit mb-10"
            role="tablist"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-ocid={`account-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-body tracking-widest uppercase transition-smooth",
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab-bg"
                      className="absolute inset-0 rounded-xl bg-primary"
                      transition={{
                        duration: 0.25,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                    {tab.id === "wishlist" && productIds.length > 0 && (
                      <span
                        className={cn(
                          "w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-medium",
                          isActive
                            ? "bg-primary-foreground/20 text-primary-foreground"
                            : "bg-primary/20 text-primary",
                        )}
                      >
                        {productIds.length}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            {activeTab === "profile" && <ProfileTab />}
            {activeTab === "orders" && <OrdersTab />}
            {activeTab === "wishlist" && <WishlistTab />}
          </AnimatePresence>
        </div>
      </section>
    </Layout>
  );
}
