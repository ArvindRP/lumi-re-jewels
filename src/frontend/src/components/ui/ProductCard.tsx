import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Eye, Heart } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  className?: string;
  variant?: "default" | "featured" | "compact";
}

export function ProductCard({
  product,
  className,
  variant = "default",
}: ProductCardProps) {
  const { addItem } = useCartStore();
  const { isInWishlist, addToWishlist, removeFromWishlist } =
    useWishlistStore();
  const wishlisted = isInWishlist(product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(p);

  return (
    <Link to="/shop/$productId" params={{ productId: product.id }}>
      <motion.article
        data-ocid="product-card"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "group relative glass rounded-2xl overflow-hidden cursor-pointer",
          "border border-border/30 hover:border-primary/40",
          "transition-smooth hover:shadow-glow-subtle",
          variant === "featured" && "rounded-3xl",
          className,
        )}
      >
        {/* Image */}
        <div
          className={cn(
            "relative overflow-hidden bg-muted/20",
            variant === "compact" ? "aspect-[4/3]" : "aspect-square",
          )}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Tags */}
          <div className="absolute top-3 left-3 flex gap-1.5">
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

          {/* Wishlist */}
          <button
            data-ocid="wishlist-toggle"
            onClick={toggleWishlist}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            type="button"
            className={cn(
              "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center",
              "glass transition-smooth",
              wishlisted
                ? "text-primary"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            <Heart className={cn("w-4 h-4", wishlisted && "fill-current")} />
          </button>

          {/* Quick view on hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <button
              type="button"
              data-ocid="quick-view-btn"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-primary text-primary-foreground text-xs font-body font-medium tracking-widest uppercase hover:bg-primary/90 transition-smooth"
            >
              <Eye className="w-3.5 h-3.5" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] tracking-widest uppercase font-body text-primary/80">
              {product.metal}
            </span>
            {product.gemstone !== "None" && (
              <>
                <span className="text-muted-foreground/40">·</span>
                <span className="text-[10px] tracking-widest uppercase font-body text-muted-foreground">
                  {product.gemstone}
                </span>
              </>
            )}
          </div>

          <h3 className="font-display italic text-base md:text-lg text-foreground leading-tight truncate">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground font-body line-clamp-1">
            {product.subtitle}
          </p>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-1.5">
              <span className="font-body font-medium text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>
            {/* Stars */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-1">
                <span className="text-primary text-xs">★</span>
                <span className="text-xs text-muted-foreground font-body">
                  {product.rating}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
