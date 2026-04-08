import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { mockProducts } from "@/data/products";
import { useFeaturedProducts, useNewArrivals } from "@/hooks/use-backend";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Gem, Shield, Sparkles, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────── Particle Canvas ────────────────────────────── */
function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT = 110;
    type Particle = {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
      alphaDir: number;
    };
    const particles: Particle[] = Array.from(
      { length: PARTICLE_COUNT },
      () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 1 : -1,
      }),
    );

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir * 0.004;
        if (p.alpha > 1 || p.alpha < 0) p.alphaDir *= -1;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.78 0.14 58 / ${p.alpha * 0.7})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

/* ─────────────────────────── Hero Section ────────────────────────────────── */
function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ marginTop: "-5rem" }}
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="/assets/generated/hero-jewellery.dim_1600x900.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-[115%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/10 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/70" />
        {/* Gold vignette rays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,oklch(0.78_0.14_58/0.10)_0%,transparent_70%)]" />
      </motion.div>

      {/* Starfield particles */}
      <StarfieldCanvas />

      {/* Decorative horizontal lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
        <div className="absolute bottom-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent hidden lg:block" />
        <div className="absolute right-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent hidden lg:block" />
      </div>

      {/* Hero content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-28"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-[10px] md:text-xs font-body tracking-[0.4em] uppercase text-primary mb-8"
        >
          High Jewellery Collection 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic text-[clamp(3.5rem,12vw,9rem)] text-foreground leading-none mb-2 tracking-tight"
        >
          LUMIÈRE
        </motion.h1>

        {/* Animated gold underline */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-48 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="text-[10px] md:text-xs font-body tracking-[0.35em] uppercase text-muted-foreground mb-12"
        >
          Architects of Timeless Luminescence
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/shop"
            data-ocid="hero-cta-primary"
            className="group relative px-10 py-4 rounded-full overflow-hidden text-xs font-body tracking-[0.25em] uppercase transition-smooth"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80 group-hover:opacity-90 transition-smooth" />
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,oklch(0.78_0.14_58/0.4),transparent)]" />
            <span className="relative text-primary-foreground">
              Explore Collection
            </span>
          </Link>
          <Link
            to="/about"
            data-ocid="hero-cta-story"
            className="px-10 py-4 rounded-full glass border border-primary/30 text-foreground/80 text-xs font-body tracking-[0.25em] uppercase hover:text-primary hover:border-primary/60 transition-smooth"
          >
            Our Story
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-body tracking-[0.3em] uppercase text-muted-foreground/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}

/* ─────────────────────────── Collections ─────────────────────────────────── */
const collections = [
  {
    id: "celestial",
    name: "Celestial",
    tagline: "Sapphire & Diamond",
    description:
      "Stones that hold the universe within them — sapphires of celestial blue set in rose gold constellations.",
    image: "/assets/generated/product-ring-celestial.dim_800x800.jpg",
  },
  {
    id: "aurora",
    name: "Aurora",
    tagline: "Pearl & Diamond",
    description:
      "The bioluminescent beauty of deep oceans, translated into luminous pearl and diamond compositions.",
    image: "/assets/generated/product-necklace-aurora.dim_800x800.jpg",
  },
  {
    id: "eternal",
    name: "Eternal",
    tagline: "Diamond Classics",
    description:
      "Diamonds of exceptional fire, set in timeless silhouettes that speak across decades.",
    image: "/assets/generated/product-earrings-eternal.dim_800x800.jpg",
  },
  {
    id: "maison",
    name: "Maison Exclusif",
    tagline: "High Jewellery",
    description:
      "One-of-a-kind masterworks for those who understand that true luxury lies in the unrepeatable.",
    image: "/assets/generated/product-bracelet-celestine.dim_800x800.jpg",
  },
];

function CollectionsSection() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTitle
            eyebrow="Curated Collections"
            title="Discover Your Story"
            subtitle="Each collection is a narrative written in precious metals and gemstones, drawn from the wonders of the cosmos."
          />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {collections.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <Link
                to="/shop"
                data-ocid={`collection-card-${col.id}`}
                className="group block relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-107"
                />
                {/* Base gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                {/* Gold glow on hover */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,oklch(0.78_0.14_58/0.18),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[10px] font-body tracking-[0.25em] uppercase text-primary mb-1">
                    {col.tagline}
                  </p>
                  <h3 className="font-display italic text-xl text-foreground leading-tight mb-1">
                    {col.name}
                  </h3>
                  <p className="text-[11px] font-body text-muted-foreground line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-smooth max-h-0 group-hover:max-h-20 overflow-hidden">
                    {col.description}
                  </p>
                  <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-smooth translate-y-2 group-hover:translate-y-0">
                    <span className="text-[10px] font-body tracking-widest uppercase text-primary">
                      Discover
                    </span>
                    <ArrowRight className="w-3 h-3 text-primary" />
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-primary/40 opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-primary/40 opacity-0 group-hover:opacity-100 transition-smooth" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Featured / Bestsellers ──────────────────────── */
const bestsellerItems = [
  mockProducts[0], // Celestial Ring
  mockProducts[1], // Aurora Necklace
  mockProducts[4], // Rouge Pendant
];

function BestsellersSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/20">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <SectionTitle
            eyebrow="Bestsellers"
            title="Icons of Luminescence"
            subtitle="Our most beloved creations — pieces that have found their keepers across the world."
          />
        </motion.div>

        <div className="space-y-24">
          {bestsellerItems.map((product, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`}
              >
                {/* Image side */}
                <div className="lg:[direction:ltr]">
                  <Link
                    to="/shop/$productId"
                    params={{ productId: product.id }}
                  >
                    <div className="group relative overflow-hidden rounded-3xl aspect-square max-w-md mx-auto lg:max-w-none">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 rounded-3xl transition-smooth" />
                      {/* Gold corner marks */}
                      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-primary/60" />
                      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-primary/60" />
                    </div>
                  </Link>
                </div>

                {/* Copy side */}
                <div className="lg:[direction:ltr] space-y-6">
                  <div>
                    <p className="text-[10px] font-body tracking-[0.35em] uppercase text-primary mb-2">
                      {product.collection} Collection
                    </p>
                    <h3 className="font-display italic text-4xl md:text-5xl text-foreground leading-tight mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm font-body text-muted-foreground tracking-wide">
                      {product.subtitle}
                    </p>
                  </div>
                  <GoldDivider variant="left" />
                  <p className="text-sm md:text-base font-body text-muted-foreground leading-relaxed font-light max-w-md">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-body text-muted-foreground">
                      {product.rating} · {product.reviewCount} Reviews
                    </span>
                  </div>
                  <div className="flex items-center gap-6 pt-2">
                    <p className="font-display italic text-2xl text-foreground">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 0,
                      }).format(product.price)}
                    </p>
                    <Link
                      to="/shop/$productId"
                      params={{ productId: product.id }}
                      data-ocid={`bestseller-cta-${product.id}`}
                      className="group inline-flex items-center gap-2 px-7 py-3 rounded-full border border-primary/50 text-xs font-body tracking-[0.2em] uppercase text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                    >
                      View Piece
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── New Arrivals Carousel ──────────────────────── */
function NewArrivalsSection() {
  const { data: newArrivals, isLoading } = useNewArrivals();
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - trackRef.current.offsetLeft;
    dragScrollLeft.current = trackRef.current.scrollLeft;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    trackRef.current.scrollLeft =
      dragScrollLeft.current - (x - dragStartX.current) * 1.5;
  };
  const onMouseUp = () => setIsDragging(false);

  const items = (newArrivals ?? []).slice(0, 6);

  return (
    <section className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              eyebrow="Just Arrived"
              title="New Luminescence"
              align="left"
              divider
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link
              to="/shop"
              data-ocid="new-arrivals-view-all"
              className="hidden md:flex items-center gap-2 text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth"
            >
              All New Arrivals <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {isLoading ? (
          <LoadingSkeleton variant="product-grid" count={4} />
        ) : (
          <div
            ref={trackRef}
            data-ocid="new-arrivals-carousel"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            className={`flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {items.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="snap-start flex-shrink-0 w-[260px] sm:w-[300px]"
              >
                <ProductCard product={product} variant="featured" />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────── Brand Promise ──────────────────────────────── */
const promises = [
  {
    id: "craftsmanship",
    Icon: Gem,
    label: "Master Craftsmanship",
    desc: "Every piece is handcrafted by artisans trained in centuries-old techniques, spending hundreds of hours on a single creation.",
  },
  {
    id: "ethical",
    Icon: Shield,
    label: "Ethical Sourcing",
    desc: "All gemstones are fully certified conflict-free. We partner only with mines that meet the highest ethical and environmental standards.",
  },
  {
    id: "heritage",
    Icon: Sparkles,
    label: "A Century of Heritage",
    desc: "Founded in 1923 and refined across generations, our Maison carries a legacy of excellence worn by royalty and collectors worldwide.",
  },
];

function BrandPromiseSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-muted/10">
      {/* Subtle background gold glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_40%_at_50%_50%,oklch(0.78_0.14_58/0.05),transparent)]" />

      <div className="container max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTitle
            eyebrow="Our Promise"
            title="The Maison Standard"
            subtitle="Three pillars upon which every LUMIÈRE creation stands — a commitment that never wavers."
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {promises.map(({ id, Icon, label, desc }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group glass rounded-3xl p-8 border border-border/20 hover:border-primary/30 transition-smooth hover:glow-accent-sm text-center"
              data-ocid={`promise-${id}`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-6 group-hover:bg-primary/20 transition-smooth mx-auto">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <GoldDivider className="my-4 justify-center" />
              <h3 className="font-display italic text-xl text-foreground mb-3">
                {label}
              </h3>
              <p className="text-sm font-body text-muted-foreground leading-relaxed font-light">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Atelier Story ──────────────────────────────── */
function AtelierSection() {
  return (
    <section className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <SectionTitle
              eyebrow="The Maison"
              title={
                <>
                  Where Ancient Craft
                  <br />
                  Meets Celestial Vision
                </>
              }
              align="left"
              subtitle="Founded by master artisans with a singular vision: to create jewellery that transcends time. Every piece begins as a sketch inspired by the cosmos and ends as a wearable universe."
            />
            <div className="flex flex-wrap gap-8 pt-2">
              {(
                [
                  ["50+", "Master Artisans"],
                  ["1923", "Founded"],
                  ["140+", "Countries"],
                  ["∞", "Stories Told"],
                ] as const
              ).map(([num, lbl]) => (
                <div key={lbl}>
                  <p className="font-display italic text-3xl text-primary">
                    {num}
                  </p>
                  <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground mt-0.5">
                    {lbl}
                  </p>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              data-ocid="story-cta"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border hover:border-primary text-sm font-body text-foreground hover:text-primary transition-smooth"
            >
              Discover Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/assets/generated/about-atelier.dim_1200x800.jpg"
                alt="LUMIÈRE atelier master craftsmanship"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Floating cert badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 border border-primary/25 glow-accent-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Gem className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-body tracking-widest uppercase text-primary">
                    Certified
                  </p>
                  <p className="font-display italic text-sm text-foreground">
                    Conflict-Free Gems
                  </p>
                </div>
              </div>
            </motion.div>
            {/* Top-right accent */}
            <div className="absolute -top-3 -right-3 w-24 h-24 border border-primary/20 rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Testimonials ───────────────────────────────── */
const testimonials = [
  {
    id: "t1",
    quote:
      "The Aurora Necklace was the centrepiece of my wedding. Every guest was transfixed — it felt like wearing starlight.",
    name: "Sophia Marchetti",
    location: "Milan",
  },
  {
    id: "t2",
    quote:
      "LUMIÈRE's craftsmanship is in a category of its own. The Celestial Ring is beyond anything I have encountered in thirty years of collecting.",
    name: "James Ashford",
    location: "London",
  },
  {
    id: "t3",
    quote:
      "They created a bespoke piece that captured our love story perfectly. The attention to detail and artistry is extraordinary.",
    name: "Chloé Beaumont",
    location: "Paris",
  },
];

function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/20">
      <div className="container max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTitle
            eyebrow="Client Stories"
            title="Written in Light"
            subtitle="Those who wear LUMIÈRE carry a piece of artistry close to their heart."
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-2xl p-7 border border-border/20 text-left space-y-4 hover:border-primary/25 transition-smooth"
              data-ocid={`testimonial-${t.id}`}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="w-3.5 h-3.5 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground font-body font-light leading-relaxed italic">
                "{t.quote}"
              </p>
              <GoldDivider variant="left" className="my-2" />
              <div>
                <p className="font-display italic text-sm text-foreground">
                  {t.name}
                </p>
                <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Featured Section ───────────────────────────── */
function FeaturedSection() {
  const { data: featured, isLoading } = useFeaturedProducts();

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              eyebrow="Featured Pieces"
              title="Exceptional Selections"
              align="left"
              divider
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link
              to="/shop"
              data-ocid="featured-view-all"
              className="hidden md:flex items-center gap-2 text-xs font-body tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {isLoading ? (
          <LoadingSkeleton variant="product-grid" count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {(featured ?? []).slice(0, 4).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────── CTA Banner ─────────────────────────────────── */
function CtaBanner() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-card">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,oklch(0.78_0.14_58/0.08),transparent)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <p className="text-[10px] font-body tracking-[0.4em] uppercase text-primary">
            Bespoke Service
          </p>
          <h2 className="font-display italic text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
            A Piece Created
            <br />
            for You Alone
          </h2>
          <GoldDivider />
          <p className="text-sm md:text-base text-muted-foreground font-body font-light leading-relaxed max-w-xl mx-auto">
            Commission a bespoke jewel that tells your unique story. Our master
            artisans will guide you through every stage, from design sketch to
            final creation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/about"
              data-ocid="bespoke-cta"
              className="group relative px-10 py-4 rounded-full overflow-hidden text-xs font-body tracking-[0.25em] uppercase transition-smooth"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80 group-hover:opacity-90 transition-smooth" />
              <span className="relative text-primary-foreground">
                Begin Your Journey
              </span>
            </Link>
            <Link
              to="/shop"
              data-ocid="browse-cta"
              className="px-10 py-4 rounded-full glass border border-border hover:border-primary/50 text-foreground/80 text-xs font-body tracking-[0.25em] uppercase hover:text-primary transition-smooth"
            >
              Browse Collections
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Page Composition ───────────────────────────── */
export function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <CollectionsSection />
      <BestsellersSection />
      <NewArrivalsSection />
      <BrandPromiseSection />
      <AtelierSection />
      <FeaturedSection />
      <TestimonialsSection />
      <CtaBanner />
    </Layout>
  );
}
