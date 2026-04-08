import { cn } from "@/lib/utils";

interface GoldDividerProps {
  className?: string;
  variant?: "full" | "center" | "left";
}

export function GoldDivider({
  className,
  variant = "center",
}: GoldDividerProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 my-6",
        variant === "center" && "justify-center",
        variant === "left" && "justify-start",
        className,
      )}
    >
      {variant === "center" && (
        <div className="flex-1 max-w-20 h-px bg-gradient-to-r from-transparent to-primary/60" />
      )}
      <div className="flex items-center gap-1.5">
        <div className="w-1 h-1 rounded-full bg-primary animate-glow-pulse" />
        <div className="w-8 h-px bg-primary/80" />
        <div
          className="w-1.5 h-1.5 rounded-full bg-primary animate-glow-pulse"
          style={{ animationDelay: "0.3s" }}
        />
        <div className="w-8 h-px bg-primary/80" />
        <div
          className="w-1 h-1 rounded-full bg-primary animate-glow-pulse"
          style={{ animationDelay: "0.6s" }}
        />
      </div>
      {variant === "center" && (
        <div className="flex-1 max-w-20 h-px bg-gradient-to-l from-transparent to-primary/60" />
      )}
    </div>
  );
}
