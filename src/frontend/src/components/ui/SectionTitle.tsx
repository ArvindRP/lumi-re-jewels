import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { GoldDivider } from "./GoldDivider";

interface SectionTitleProps {
  eyebrow?: string;
  title: string | ReactNode;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  divider?: boolean;
  titleClassName?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  divider = true,
  titleClassName,
}: SectionTitleProps) {
  const alignClass = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }[align];

  return (
    <div className={cn("flex flex-col gap-3", alignClass, className)}>
      {eyebrow && (
        <p className="text-xs font-body font-medium tracking-[0.25em] uppercase text-primary">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display italic text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {divider && (
        <GoldDivider variant={align === "center" ? "center" : "left"} />
      )}
      {subtitle && (
        <p className="max-w-xl text-sm md:text-base text-muted-foreground font-body font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
