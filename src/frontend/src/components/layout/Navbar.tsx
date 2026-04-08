import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useState } from "react";

const navLinks = [
  { label: "Collections", to: "/shop" },
  { label: "High Jewellery", to: "/shop" },
  { label: "Bridal", to: "/shop" },
  { label: "The Maison", to: "/about" },
];

export function Navbar() {
  const { scrolled } = useScroll(60);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { itemCount, toggleCart } = useCartStore();
  const { productIds } = useWishlistStore();
  const navigate = useNavigate();

  const closeMenu = () => setMobileOpen(false);

  const handleSearch = () => {
    const query = window.prompt("Search for a piece, gemstone, or metal:");
    if (query?.trim()) {
      navigate({ to: "/shop", search: { search: query.trim() } });
    }
  };

  return (
    <>
      <header
        data-ocid="navbar"
        className={cn(
          "fixed top-0 left-0 right-0 z-30 transition-all duration-500",
          scrolled
            ? "glass-dark border-b border-border/20 shadow-elevation-sm"
            : "bg-transparent",
        )}
      >
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-1.5 group"
              aria-label="AETHERIA home"
            >
              <span className="text-muted-foreground/40 font-body text-xs">
                [
              </span>
              <span className="font-display italic text-xl md:text-2xl text-foreground group-hover:text-primary transition-smooth tracking-wider">
                AETHERIA
              </span>
              <span className="text-muted-foreground/40 font-body text-xs">
                ]
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to as "/"}
                  data-ocid={`nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-xs font-body font-medium tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-smooth relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                type="button"
                data-ocid="nav-search"
                aria-label="Search"
                onClick={handleSearch}
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Wishlist */}
              <Link
                to="/account"
                data-ocid="nav-wishlist"
                aria-label={`Wishlist (${productIds.length} items)`}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <Heart className="w-4 h-4" />
                {productIds.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] flex items-center justify-center font-body font-medium">
                    {productIds.length > 9 ? "9+" : productIds.length}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link
                to="/account"
                data-ocid="nav-account"
                aria-label="Account"
                className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <User className="w-4 h-4" />
              </Link>

              {/* Theme toggle */}
              <button
                type="button"
                data-ocid="theme-toggle"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <AnimatePresence mode="wait">
                  {theme === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Cart */}
              <button
                type="button"
                data-ocid="nav-cart"
                onClick={toggleCart}
                aria-label={`Shopping bag (${itemCount} items)`}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <ShoppingBag className="w-4 h-4" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] flex items-center justify-center font-body font-medium animate-glow-pulse">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                type="button"
                data-ocid="mobile-menu-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            data-ocid="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-20 flex flex-col glass-dark md:hidden"
            style={{ paddingTop: "4rem" }}
          >
            <nav
              className="flex flex-col items-center justify-center flex-1 gap-8 px-6"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={link.to as "/"}
                    onClick={closeMenu}
                    className="font-display italic text-3xl text-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <div className="flex items-center gap-4 mt-8">
                <Link
                  to="/account"
                  className="text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-foreground transition-smooth"
                >
                  Account
                </Link>
                <span className="text-border">·</span>
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
