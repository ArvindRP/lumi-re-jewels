import { GoldDivider } from "@/components/ui/GoldDivider";
import { Link } from "@tanstack/react-router";
import { SiFacebook, SiInstagram, SiPinterest } from "react-icons/si";

const footerLinks = {
  Collections: [
    { label: "High Jewellery", to: "/shop?collection=Celestial" },
    { label: "Celestial Collection", to: "/shop?collection=Celestial" },
    { label: "Aurora Collection", to: "/shop?collection=Aurora" },
    { label: "Maison Exclusif", to: "/shop?collection=Maison+Exclusif" },
    { label: "New Arrivals", to: "/shop" },
  ],
  "Customer Care": [
    { label: "My Account", to: "/account" },
    { label: "Order Status", to: "/account" },
    { label: "Care & Repair", to: "/about" },
    { label: "Contact Us", to: "/about" },
  ],
  "The Maison": [
    { label: "Our Story", to: "/about" },
    { label: "Craftsmanship", to: "/about" },
    { label: "Sustainability", to: "/about" },
    { label: "Press", to: "/about" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "aetheria",
  );

  return (
    <footer className="bg-card border-t border-border/20 pt-16 pb-8">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Brand + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground/40 font-body text-xs tracking-widest">
                [
              </span>
              <span className="font-display italic text-2xl text-foreground tracking-wide">
                AETHERIA
              </span>
              <span className="text-muted-foreground/40 font-body text-xs tracking-widest">
                ]
              </span>
            </div>
            <GoldDivider variant="left" className="my-2" />
            <p className="text-sm text-muted-foreground font-body font-light leading-relaxed max-w-sm">
              Architects of timeless luminescence. Each piece crafted by master
              artisans, guided by centuries of tradition and a vision of
              celestial beauty.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://pinterest.com"
                aria-label="Pinterest"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth"
              >
                <SiPinterest className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <p className="text-xs font-body font-medium tracking-[0.2em] uppercase text-primary">
              The Inner Circle
            </p>
            <h3 className="font-display italic text-xl text-foreground">
              Receive exclusive access
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Be the first to discover new collections and private events.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email for newsletter"
                className="flex-1 min-w-0 bg-background border border-border/40 rounded-full px-4 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 transition-smooth"
              />
              <button
                type="submit"
                data-ocid="newsletter-submit"
                className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-body tracking-widest uppercase hover:bg-primary/90 transition-smooth shadow-glow-subtle whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12 pb-12 border-b border-border/10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <p className="text-[10px] font-body font-medium tracking-[0.2em] uppercase text-muted-foreground">
                {category}
              </p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to as "/"}
                      className="text-sm text-muted-foreground/70 font-body hover:text-primary transition-smooth"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body text-muted-foreground/50">
          <p>© {year} AETHERIA. Luxury Redefined.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4">
            <a
              href="/privacy"
              className="hover:text-foreground transition-smooth"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-foreground transition-smooth"
            >
              Terms
            </a>
            <a
              href="/legal"
              className="hover:text-foreground transition-smooth"
            >
              Legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
