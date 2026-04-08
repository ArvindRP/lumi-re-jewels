import { useCallback, useEffect, useState } from "react";

export function useScroll(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setScrollDirection(currentY > scrollY ? "down" : "up");
    setScrollY(currentY);
    setScrolled(currentY > threshold);
  }, [scrollY, threshold]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { scrolled, scrollY, scrollDirection };
}
