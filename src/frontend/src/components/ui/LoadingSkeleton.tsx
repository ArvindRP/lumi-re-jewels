import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  variant?: "card" | "text" | "circle" | "hero" | "product-grid";
  count?: number;
  className?: string;
}

function SkeletonBox({ className }: { className?: string }) {
  return <div className={cn("shimmer rounded-md", className)} />;
}

// Stable IDs so we never use array index as key
const GRID_IDS = ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"];
const CIRCLE_IDS = ["c1", "c2", "c3", "c4", "c5", "c6"];
const TEXT_IDS = ["t1", "t2", "t3", "t4", "t5", "t6"];
const CARD_IDS = ["k1", "k2", "k3", "k4", "k5", "k6"];

function ProductCardSkeleton({ id }: { id: string }) {
  return (
    <div key={id} className="glass rounded-2xl overflow-hidden">
      <SkeletonBox className="aspect-square w-full" />
      <div className="p-4 space-y-2">
        <SkeletonBox className="h-3 w-1/3" />
        <SkeletonBox className="h-5 w-2/3" />
        <SkeletonBox className="h-4 w-1/2" />
        <div className="flex justify-between pt-2">
          <SkeletonBox className="h-6 w-24" />
          <SkeletonBox className="h-8 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function LoadingSkeleton({
  variant = "card",
  count = 1,
  className,
}: LoadingSkeletonProps) {
  const safeCount = Math.min(count, 8);

  if (variant === "product-grid") {
    return (
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
          className,
        )}
      >
        {GRID_IDS.slice(0, safeCount).map((id) => (
          <ProductCardSkeleton key={id} id={id} />
        ))}
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div
        className={cn(
          "w-full h-screen flex flex-col items-center justify-center gap-6",
          className,
        )}
      >
        <SkeletonBox className="w-16 h-16 rounded-full" />
        <SkeletonBox className="h-16 w-80" />
        <SkeletonBox className="h-8 w-60" />
        <SkeletonBox className="h-12 w-40 rounded-full mt-4" />
      </div>
    );
  }

  if (variant === "circle") {
    return (
      <div className={cn("flex gap-3", className)}>
        {CIRCLE_IDS.slice(0, safeCount).map((id) => (
          <SkeletonBox key={id} className="w-10 h-10 rounded-full" />
        ))}
      </div>
    );
  }

  if (variant === "text") {
    const textSlice = TEXT_IDS.slice(0, safeCount);
    return (
      <div className={cn("space-y-2", className)}>
        {textSlice.map((id, pos) => (
          <SkeletonBox
            key={id}
            className={cn(
              "h-4",
              pos === textSlice.length - 1 ? "w-2/3" : "w-full",
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {CARD_IDS.slice(0, safeCount).map((id) => (
        <ProductCardSkeleton key={id} id={id} />
      ))}
    </div>
  );
}
