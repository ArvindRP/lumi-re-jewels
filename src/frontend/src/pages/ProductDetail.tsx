import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  useAddReview,
  useProduct,
  useProductReviews,
  useProducts,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import type { Review } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  RotateCcw,
  Share2,
  ShoppingBag,
  Star,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ─── Static seed reviews (shown until backend reviews load) ───────────────────
const SEED_REVIEWS: Review[] = [
  {
    id: "rev-001",
    productId: "",
    userId: "u1",
    userName: "Marguerite L.",
    rating: 5,
    comment:
      "Absolutely breathtaking. The sapphire catches the light in the most extraordinary way. I receive compliments every time I wear it. Worth every penny.",
    createdAt: "2025-11-14",
  },
  {
    id: "rev-002",
    productId: "",
    userId: "u2",
    userName: "Theodora W.",
    rating: 5,
    comment:
      "Arrived in the most beautiful presentation box. The craftsmanship is flawless — exactly as described. AETHERIA has set a new standard for me.",
    createdAt: "2025-10-28",
  },
  {
    id: "rev-003",
    productId: "",
    userId: "u3",
    userName: "Isabelle M.",
    rating: 4,
    comment:
      "Exquisite design and quality materials. The rose gold has a wonderful warmth in person. I took off a star only because sizing ran slightly large.",
    createdAt: "2025-09-03",
  },
  {
    id: "rev-004",
    productId: "",
    userId: "u4",
    userName: "Celeste V.",
    rating: 5,
    comment:
      "A gift for my wife's anniversary — she wept when she opened the box. The piece looks even more magnificent in person than online.",
    createdAt: "2025-08-17",
  },
];

const EU_RING_SIZES = [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60];

// ─── Star renderer ────────────────────────────────────────────────────────────
function StarRow({
  rating,
  interactive = false,
  onSet,
}: {
  rating: number;
  interactive?: boolean;
  onSet?: (r: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          aria-label={`${s} star${s > 1 ? "s" : ""}`}
          onClick={() => interactive && onSet?.(s)}
          onMouseEnter={() => interactive && setHovered(s)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={cn(
            "transition-colors duration-150",
            !interactive && "pointer-events-none",
          )}
        >
          <Star
            className={cn(
              "w-4 h-4",
              s <= (hovered || rating)
                ? "fill-primary text-primary"
                : "text-muted-foreground/40",
            )}
          />
        </button>
      ))}
    </div>
  );
}

// ─── Review card ──────────────────────────────────────────────────────────────
function ReviewCard({ review }: { review: Review }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 space-y-3 border border-border/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-body font-medium text-foreground text-sm">
            {review.userName}
          </p>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {review.createdAt}
          </p>
        </div>
        <StarRow rating={review.rating} />
      </div>
      <p className="text-sm font-body text-muted-foreground leading-relaxed">
        {review.comment}
      </p>
    </motion.div>
  );
}

// ─── Rating bar chart ─────────────────────────────────────────────────────────
function RatingBars({ reviews }: { reviews: Review[] }) {
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));
  const max = Math.max(...counts.map((c) => c.count), 1);
  return (
    <div className="space-y-2">
      {counts.map(({ star, count }) => (
        <div key={star} className="flex items-center gap-3">
          <span className="text-xs font-body text-muted-foreground w-3 text-right">
            {star}
          </span>
          <Star className="w-3 h-3 fill-primary text-primary flex-shrink-0" />
          <div className="flex-1 h-1.5 bg-border/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(count / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (5 - star) * 0.1 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
          <span className="text-xs font-body text-muted-foreground w-4">
            {count}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Add review form ──────────────────────────────────────────────────────────
function AddReviewForm({
  productId,
  onAdded,
}: { productId: string; onAdded: (r: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const { mutateAsync, isPending } = useAddReview();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !name.trim() || !comment.trim()) {
      toast.error("Please complete all fields and select a rating.");
      return;
    }
    await mutateAsync({ productId, rating, comment });
    onAdded({
      id: `rev-${Date.now()}`,
      productId,
      userId: "local",
      userName: name.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toLocaleDateString("en-CA"),
    });
    setRating(0);
    setName("");
    setComment("");
    toast.success("Thank you for your review.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass rounded-2xl p-6 space-y-4 border border-primary/15"
    >
      <h4 className="font-display italic text-lg text-foreground">
        Share Your Experience
      </h4>
      <div className="space-y-1">
        <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
          Your Rating
        </p>
        <StarRow rating={rating} interactive onSet={setRating} />
      </div>
      <div className="space-y-1">
        <label
          htmlFor="review-name"
          className="text-[10px] font-body tracking-widest uppercase text-muted-foreground"
        >
          Name
        </label>
        <input
          id="review-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full bg-background/60 border border-border/30 rounded-xl px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth"
        />
      </div>
      <div className="space-y-1">
        <label
          htmlFor="review-comment"
          className="text-[10px] font-body tracking-widest uppercase text-muted-foreground"
        >
          Review
        </label>
        <textarea
          id="review-comment"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Describe your experience with this piece…"
          className="w-full bg-background/60 border border-border/30 rounded-xl px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-smooth resize-none"
        />
      </div>
      <button
        type="submit"
        data-ocid="submit-review"
        disabled={isPending}
        className="w-full py-3 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth disabled:opacity-50"
      >
        {isPending ? "Submitting…" : "Submit Review"}
      </button>
    </form>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function ProductDetailPage() {
  const { productId } = useParams({ from: "/shop/$productId" });
  const { data: product, isLoading } = useProduct(productId);
  const { data: backendReviews } = useProductReviews(productId);
  const { data: allProducts } = useProducts();
  const { addItem } = useCartStore();
  const { isInWishlist, addToWishlist, removeFromWishlist } =
    useWishlistStore();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [is360, setIs360] = useState(false);
  const [frame360, setFrame360] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "details" | "materials" | "care" | "delivery"
  >("details");
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const carouselRef = useRef<HTMLDivElement>(null);

  if (isLoading) {
    return (
      <Layout>
        <div className="container max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            <LoadingSkeleton variant="card" count={1} />
            <LoadingSkeleton variant="text" count={8} />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container max-w-7xl mx-auto px-6 py-32 text-center">
          <p className="font-display italic text-4xl text-foreground mb-4">
            Piece Not Found
          </p>
          <p className="text-muted-foreground font-body mb-8">
            This piece may no longer be available.
          </p>
          <Link
            to="/shop"
            className="px-8 py-3 rounded-full border border-primary text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
          >
            Return to Shop
          </Link>
        </div>
      </Layout>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = (allProducts ?? [])
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const allReviews = [
    ...(backendReviews ?? []),
    ...localReviews,
    ...SEED_REVIEWS.map((r) => ({ ...r, productId: product.id })),
  ];

  // Generate 8 virtual 360 "frames" from available images
  const galleryImages =
    product.images.length >= 2
      ? product.images
      : Array.from(
          { length: Math.min(4, product.images.length + 3) },
          (_, i) => product.images[i % product.images.length],
        );

  const images360 = Array.from(
    { length: 8 },
    (_, i) => galleryImages[i % galleryImages.length],
  );
  const displayImages = is360 ? images360 : galleryImages;
  const currentImg = is360 ? images360[frame360] : displayImages[activeImage];

  const totalRating =
    allReviews.length > 0
      ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length
      : product.rating;

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(p);

  const handleAddToCart = () => {
    if (product.category === "Ring" && !selectedSize) {
      toast.error("Please select a ring size before adding to bag.");
      return;
    }
    addItem(product, quantity);
    toast.success(`${product.name} added to your bag`, {
      description: `Qty: ${quantity}`,
    });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy link");
    }
  };

  const handle360Prev = () => setFrame360((f) => (f - 1 + 8) % 8);
  const handle360Next = () => setFrame360((f) => (f + 1) % 8);

  const scrollCarousel = (dir: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  const materialDetails: Array<[string, string]> = [
    ["Metal", product.metal],
    ["Gemstone", product.gemstone !== "None" ? product.gemstone : "—"],
    ["Collection", product.collection],
    ...(product.weight ? [["Weight", product.weight] as [string, string]] : []),
    ...(product.dimensions
      ? [["Dimensions", product.dimensions] as [string, string]]
      : []),
    ["Category", product.category],
  ];

  return (
    <Layout>
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="container max-w-7xl mx-auto px-6 pt-8 pb-0"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-body text-muted-foreground"
        >
          <Link to="/" className="hover:text-primary transition-smooth">
            Home
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <Link to="/shop" className="hover:text-primary transition-smooth">
            Shop
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="text-foreground/70 truncate max-w-[180px]">
            {product.name}
          </span>
        </nav>
        <Link
          to="/shop"
          data-ocid="back-to-shop"
          className="inline-flex items-center gap-1.5 mt-3 text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Collections
        </Link>
      </motion.div>

      {/* ── Product hero ── */}
      <section className="py-10 md:py-14">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">
            {/* ── LEFT: Image gallery ── */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:sticky lg:top-24 space-y-4"
            >
              {/* Main image */}
              <button
                type="button"
                aria-label={zoomed ? "Zoom out" : "Zoom in — product image"}
                className={cn(
                  "relative overflow-hidden rounded-3xl aspect-square bg-muted/10 border border-border/20 group w-full text-left",
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
                )}
                onClick={() => !is360 && setZoomed((z) => !z)}
                onKeyDown={(e) =>
                  e.key === "Enter" && !is360 && setZoomed((z) => !z)
                }
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${is360 ? "360" : "gallery"}-${is360 ? frame360 : activeImage}`}
                    src={currentImg}
                    alt={`${product.name} ${is360 ? `360° frame ${frame360 + 1}` : `view ${activeImage + 1}`}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-700",
                      zoomed && !is360
                        ? "scale-150"
                        : "scale-100 group-hover:scale-105",
                    )}
                  />
                </AnimatePresence>

                {/* Ambient gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent pointer-events-none" />

                {/* Top-right controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button
                    type="button"
                    data-ocid="zoom-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomed((z) => !z);
                      setIs360(false);
                    }}
                    aria-label={zoomed ? "Zoom out" : "Zoom in"}
                    className="w-9 h-9 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {zoomed ? (
                      <ZoomOut className="w-4 h-4" />
                    ) : (
                      <ZoomIn className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    data-ocid="view-360-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIs360((v) => !v);
                      setZoomed(false);
                      setFrame360(0);
                    }}
                    aria-label="Toggle 360° view"
                    className={cn(
                      "w-9 h-9 glass rounded-full flex items-center justify-center transition-smooth",
                      is360
                        ? "text-primary border border-primary/40"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* 360 nav arrows */}
                {is360 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handle360Prev();
                      }}
                      aria-label="Previous 360 frame"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-foreground hover:text-primary transition-smooth"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handle360Next();
                      }}
                      aria-label="Next 360 frame"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center text-foreground hover:text-primary transition-smooth"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                      {([0, 1, 2, 3, 4, 5, 6, 7] as const).map((i) => (
                        <button
                          key={`frame360-dot-${i}`}
                          type="button"
                          aria-label={`Frame ${i + 1}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setFrame360(i);
                          }}
                          className={cn(
                            "rounded-full transition-smooth",
                            i === frame360
                              ? "w-4 h-1.5 bg-primary"
                              : "w-1.5 h-1.5 bg-foreground/30 hover:bg-primary/60",
                          )}
                        />
                      ))}
                    </div>
                    <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full">
                      <span className="text-[10px] font-body tracking-widest uppercase text-primary">
                        360° View
                      </span>
                    </div>
                  </>
                )}

                {/* Collection badge */}
                {!is360 && (
                  <div className="absolute bottom-4 left-4">
                    <span className="text-[10px] font-body tracking-widest uppercase glass px-3 py-1 rounded-full text-primary border border-primary/20">
                      {product.collection}
                    </span>
                  </div>
                )}

                {/* New / Sale badges */}
                <div className="absolute top-4 left-4 flex gap-1.5">
                  {product.isNew && (
                    <span className="text-[10px] font-body font-medium tracking-widest uppercase bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      New
                    </span>
                  )}
                  {product.comparePrice && (
                    <span className="text-[10px] font-body font-medium tracking-widest uppercase bg-destructive/90 text-destructive-foreground px-2 py-0.5 rounded-full">
                      Sale
                    </span>
                  )}
                </div>
              </button>

              {/* Thumbnail strip */}
              {!is360 && galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
                  {galleryImages.map((img, idx) => {
                    const thumbKey =
                      `thumb-${img.split("/").pop() ?? img}-${idx}`.replaceAll(
                        /\W/g,
                        "-",
                      );
                    return (
                      <button
                        key={thumbKey}
                        type="button"
                        aria-label={`View angle ${idx + 1}`}
                        data-ocid={`thumb-view-${idx}`}
                        onClick={() => setActiveImage(idx)}
                        className={cn(
                          "flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-smooth",
                          idx === activeImage
                            ? "border-primary shadow-[0_0_12px_oklch(var(--primary)/0.4)]"
                            : "border-border/20 opacity-60 hover:opacity-100 hover:border-primary/40",
                        )}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>

            {/* ── RIGHT: Product info ── */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-7"
            >
              {/* Collection + Name */}
              <div>
                <p className="text-[10px] font-body tracking-[0.3em] uppercase text-primary mb-2">
                  {product.collection} Collection
                </p>
                <h1 className="font-display italic text-4xl md:text-5xl xl:text-6xl text-foreground leading-tight">
                  {product.name}
                </h1>
                <p className="text-muted-foreground font-body mt-2 text-base">
                  {product.subtitle}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <StarRow rating={Math.round(totalRating)} />
                <span className="text-sm font-body text-muted-foreground">
                  {totalRating.toFixed(1)} · {allReviews.length} reviews
                </span>
              </div>

              <GoldDivider variant="left" />

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="font-display italic text-4xl text-foreground">
                  {formatPrice(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="text-xl text-muted-foreground line-through font-body">
                    {formatPrice(product.comparePrice)}
                  </span>
                )}
              </div>

              {/* Attribute badges */}
              <div className="flex flex-wrap gap-2">
                {[
                  product.metal,
                  product.gemstone !== "None" ? product.gemstone : null,
                  ...product.occasion,
                ]
                  .filter(Boolean)
                  .map((badge) => (
                    <span
                      key={badge}
                      className="text-[10px] font-body tracking-widest uppercase px-3 py-1.5 rounded-full border border-primary/25 text-primary/80 glass"
                    >
                      {badge}
                    </span>
                  ))}
              </div>

              {/* EU Ring Size selector (rings only) */}
              {product.category === "Ring" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                      Ring Size (EU)
                    </p>
                    {selectedSize && (
                      <span className="text-xs font-body text-primary">
                        Selected: {selectedSize}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {EU_RING_SIZES.map((sz) => (
                      <button
                        key={`size-${sz}`}
                        type="button"
                        data-ocid={`size-${sz}`}
                        onClick={() => setSelectedSize(sz)}
                        aria-pressed={selectedSize === sz}
                        className={cn(
                          "w-11 h-11 rounded-full text-xs font-body border transition-smooth",
                          selectedSize === sz
                            ? "bg-primary text-primary-foreground border-primary shadow-[0_0_16px_oklch(var(--primary)/0.4)]"
                            : "border-border/30 text-muted-foreground hover:border-primary/50 hover:text-foreground glass",
                        )}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                  Quantity
                </p>
                <div className="flex items-center gap-3 glass rounded-full px-5 py-2.5 border border-border/20">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="w-5 h-5 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth text-lg leading-none"
                  >
                    −
                  </button>
                  <span className="w-7 text-center font-body font-medium text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-5 h-5 flex items-center justify-center text-foreground/70 hover:text-primary transition-smooth text-lg leading-none"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex gap-3">
                <button
                  type="button"
                  data-ocid="add-to-cart"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 flex items-center justify-center gap-2.5 py-4 rounded-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase hover:opacity-90 shadow-[0_0_24px_oklch(var(--primary)/0.35)] transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {product.inStock ? "Add to Bag" : "Out of Stock"}
                </button>
                <button
                  type="button"
                  data-ocid="wishlist-btn"
                  onClick={() =>
                    wishlisted
                      ? removeFromWishlist(product.id)
                      : addToWishlist(product.id)
                  }
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center border transition-smooth",
                    wishlisted
                      ? "border-primary bg-primary/10 text-primary shadow-[0_0_12px_oklch(var(--primary)/0.3)]"
                      : "border-border/30 text-muted-foreground hover:border-primary hover:text-primary glass",
                  )}
                >
                  <Heart
                    className={cn("w-5 h-5", wishlisted && "fill-current")}
                  />
                </button>
                <button
                  type="button"
                  data-ocid="share-btn"
                  onClick={handleShare}
                  aria-label="Share product"
                  className="w-14 h-14 rounded-full flex items-center justify-center border border-border/30 text-muted-foreground hover:border-primary/50 hover:text-primary glass transition-smooth"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Copy-link quick action */}
              <button
                type="button"
                data-ocid="copy-link-btn"
                onClick={handleShare}
                className="inline-flex items-center gap-2 text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy link to this piece
              </button>

              {/* ── Tabs ── */}
              <div className="space-y-5 pt-2">
                <div className="flex gap-6 border-b border-border/20">
                  {(["details", "materials", "care", "delivery"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        data-ocid={`tab-${tab}`}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "pb-3 text-[11px] font-body tracking-widest uppercase transition-smooth border-b-2 -mb-px whitespace-nowrap",
                          activeTab === tab
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ),
                  )}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {activeTab === "details" && (
                      <p className="text-sm font-body font-light text-muted-foreground leading-relaxed">
                        {product.description}
                      </p>
                    )}

                    {activeTab === "materials" && (
                      <div className="glass rounded-2xl p-5 border border-border/20 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          {materialDetails.map(([k, v]) => (
                            <div key={k} className="space-y-0.5">
                              <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                                {k}
                              </p>
                              <p className="text-sm font-body text-foreground font-medium">
                                {v}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="pt-3 border-t border-border/20">
                          <p className="text-xs font-body text-muted-foreground leading-relaxed">
                            Each piece in the {product.collection} collection is
                            crafted using only ethically sourced materials,
                            certified by the Responsible Jewellery Council. Our
                            gemstones are hand-selected by master gemmologists
                            for exceptional quality and provenance.
                          </p>
                        </div>
                      </div>
                    )}

                    {activeTab === "care" && (
                      <div className="glass rounded-2xl p-5 border border-border/20 space-y-3">
                        <ul className="space-y-2.5">
                          {[
                            "Store in the provided AETHERIA pouch or box when not worn.",
                            "Clean gently with a soft lint-free cloth after each wear.",
                            "Avoid contact with perfume, cosmetics, hairspray, and chlorine.",
                            "Remove before swimming, bathing, or vigorous physical activity.",
                            "Professional ultrasonic cleaning and polishing recommended annually.",
                            "For gemstone pieces, protect from prolonged direct sunlight.",
                          ].map((tip) => (
                            <li
                              key={tip}
                              className="flex gap-2.5 text-sm font-body text-muted-foreground"
                            >
                              <span className="text-primary mt-0.5 flex-shrink-0">
                                ·
                              </span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {activeTab === "delivery" && (
                      <div className="glass rounded-2xl p-5 border border-border/20 space-y-3">
                        <ul className="space-y-2.5">
                          {[
                            "Complimentary signature-required delivery on all orders.",
                            "Delivered in AETHERIA's signature lacquered presentation box.",
                            "White glove delivery available in New York, London, Paris, Dubai.",
                            "Complimentary gift wrapping and hand-written message card.",
                            "International delivery to 50+ countries via insured courier.",
                            "30-day returns on unworn pieces in original condition.",
                          ].map((note) => (
                            <li
                              key={note}
                              className="flex gap-2.5 text-sm font-body text-muted-foreground"
                            >
                              <span className="text-primary mt-0.5 flex-shrink-0">
                                ·
                              </span>
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Reviews section ── */}
      <section className="py-20 bg-muted/10 border-t border-border/10">
        <div className="container max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display italic text-3xl md:text-4xl text-foreground text-center mb-2">
              Client Testimonials
            </h2>
            <p className="text-center text-muted-foreground font-body text-sm mb-12">
              Experiences shared by our discerning clientele
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Summary card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="glass rounded-2xl p-6 border border-primary/15 text-center space-y-3">
                <p className="font-display italic text-6xl text-foreground">
                  {totalRating.toFixed(1)}
                </p>
                <StarRow rating={Math.round(totalRating)} />
                <p className="text-xs font-body text-muted-foreground tracking-widest uppercase">
                  Based on {allReviews.length} reviews
                </p>
              </div>
              <div className="glass rounded-2xl p-6 border border-border/20">
                <RatingBars reviews={allReviews} />
              </div>

              {/* Add review form */}
              <AddReviewForm
                productId={product.id}
                onAdded={(r) => setLocalReviews((prev) => [r, ...prev])}
              />
            </motion.div>

            {/* Review list */}
            <div className="lg:col-span-2 space-y-4" data-ocid="reviews-list">
              {allReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Related products ── */}
      {related.length > 0 && (
        <section className="py-20 bg-background">
          <div className="container max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <p className="text-[10px] font-body tracking-[0.3em] uppercase text-primary mb-1">
                  You May Also Covet
                </p>
                <h2 className="font-display italic text-3xl text-foreground">
                  From the Same Collection
                </h2>
              </div>
              <div className="hidden md:flex gap-2">
                <button
                  type="button"
                  aria-label="Scroll related products left"
                  onClick={() => scrollCarousel("left")}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground border border-border/20 transition-smooth"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll related products right"
                  onClick={() => scrollCarousel("right")}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground border border-border/20 transition-smooth"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Carousel — horizontal scroll on mobile, grid on desktop */}
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory"
            >
              {related.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex-shrink-0 w-[260px] md:w-auto snap-start"
                >
                  <ProductCard product={p} variant="compact" />
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/shop"
                data-ocid="view-all-link"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-primary/40 text-primary text-xs font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                View Full Collection
              </Link>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
