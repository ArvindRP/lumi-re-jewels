import { Layout } from "@/components/layout/Layout";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Gem,
  Globe,
  Leaf,
  MapPin,
  Quote,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// ── Data ───────────────────────────────────────────────────────────────────────

const VALUES = [
  {
    icon: Gem,
    title: "Master Craftsmanship",
    description:
      "Every AETHERIA piece is handcrafted by master artisans with generations of expertise, using only the finest precious metals and ethically sourced gemstones.",
  },
  {
    icon: Award,
    title: "Exceptional Quality",
    description:
      "We hold every piece to the most exacting standards. Each gemstone is hand-selected for exceptional colour, clarity, and brilliance before it earns a place in our collection.",
  },
  {
    icon: Globe,
    title: "Global Heritage",
    description:
      "Our artisans draw from traditions spanning Paris, Milan, and the ateliers of Asia, weaving a global tapestry of jewellery-making excellence.",
  },
  {
    icon: Leaf,
    title: "Ethical Responsibility",
    description:
      "AETHERIA is committed to responsible sourcing. All gemstones are certified conflict-free, and our metals are responsibly mined and traceable.",
  },
];

const MILESTONES = [
  {
    year: "1923",
    title: "Founded in Paris",
    description:
      "AETHERIA opens its first atelier on the Rue de la Paix, establishing a legacy of uncompromising quality.",
  },
  {
    year: "1958",
    title: "Royal Appointment",
    description:
      "Appointed as preferred jeweller to three European royal families, cementing our reputation for exceptional craftsmanship.",
  },
  {
    year: "1989",
    title: "Global Expansion",
    description:
      "AETHERIA opens boutiques in London, New York, Tokyo, and Dubai, bringing our vision to discerning clients worldwide.",
  },
  {
    year: "2005",
    title: "The Celestial Collection",
    description:
      "Our landmark collection inspired by the cosmos becomes the defining expression of our aesthetic philosophy.",
  },
  {
    year: "2026",
    title: "A New Chapter",
    description:
      "AETHERIA enters the digital realm, bringing the boutique experience to collectors everywhere without compromise.",
  },
];

const ATELIERS = [
  { city: "Paris", role: "Maison Principale", since: "Est. 1923" },
  { city: "Milan", role: "Gemstone Atelier", since: "Est. 1989" },
  { city: "Tokyo", role: "Asian Collections", since: "Est. 1994" },
  { city: "New York", role: "Americas Boutique", since: "Est. 1989" },
];

const STATS = [
  { value: "100+", label: "Years of Heritage" },
  { value: "50+", label: "Master Artisans" },
  { value: "12K+", label: "Pieces Created" },
  { value: "4", label: "Global Ateliers" },
];

// ── Parallax Hero ──────────────────────────────────────────────────────────────

function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative py-36 md:py-52 overflow-hidden bg-card"
    >
      {/* Parallax image */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src="/assets/generated/about-atelier.dim_1200x800.jpg"
          alt="AETHERIA atelier — jewellers at work"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-card/30 to-card" />
      </motion.div>

      {/* Ambient orbs */}
      <div className="absolute top-10 left-1/3 w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-60 h-60 rounded-full bg-accent/6 blur-3xl pointer-events-none" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 container max-w-4xl mx-auto px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-body tracking-[0.45em] uppercase text-primary mb-4"
        >
          Since 1923
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="font-display italic text-5xl md:text-7xl lg:text-8xl text-foreground leading-tight mb-6"
        >
          The House of
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(90deg, oklch(var(--primary)), oklch(var(--accent)), oklch(var(--primary)))",
            }}
          >
            Timeless Light
          </span>
        </motion.h1>

        <GoldDivider />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-base text-muted-foreground font-body font-light leading-relaxed max-w-2xl mx-auto mt-4"
        >
          For over a century, AETHERIA has been crafting jewellery that
          transcends time. We believe that each piece should tell a story — of
          the universe, of the human spirit, of a love that endures.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20 rounded-2xl overflow-hidden glass border border-border/20"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-6 py-5 space-y-1 bg-background/30">
              <p className="font-display italic text-2xl md:text-3xl text-primary">
                {s.value}
              </p>
              <p className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export function AboutPage() {
  return (
    <Layout>
      <AboutHero />

      {/* Founder's Vision */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="/assets/generated/about-atelier.dim_1200x800.jpg"
                  alt="AETHERIA master craftsmanship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating quote card */}
              <div className="absolute -bottom-6 -right-4 md:right-auto md:-left-6 max-w-xs glass rounded-2xl border border-border/20 p-5 space-y-2">
                <Quote className="w-5 h-5 text-primary/60" />
                <p className="text-xs text-muted-foreground font-body font-light italic leading-relaxed">
                  Every stone has a story, and the jeweller's art is to let that
                  story be told.
                </p>
                <p className="text-[10px] font-body tracking-widest uppercase text-primary">
                  — Elise Vauban, Founder
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-6 pt-8 lg:pt-0"
            >
              <SectionTitle
                eyebrow="Our Foundation"
                title="Born of a Celestial Vision"
                align="left"
                subtitle="AETHERIA was founded on a singular belief: that jewellery is not merely adornment — it is the tangible expression of the invisible. Of love, of aspiration, of the stars that guided us long before we could name them."
              />
              <p className="text-sm text-muted-foreground font-body font-light leading-relaxed">
                Our founder, Elise Vauban, apprenticed under the finest
                goldsmiths of Paris before establishing AETHERIA in 1923. Her
                guiding philosophy was simple but profound: every stone has a
                story, and the jeweller's art is to let that story be told.
              </p>
              <p className="text-sm text-muted-foreground font-body font-light leading-relaxed">
                Today, five generations later, we remain faithful to that
                vision. Our atelier in Paris employs over fifty master
                craftspeople, each devoted to their singular discipline — stone
                setting, engraving, metalwork, or enamel.
              </p>
              <Link
                to="/shop"
                data-ocid="about-shop-cta"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary text-primary text-sm font-body tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                Explore Our Pieces <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-muted/20">
        <div className="container max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Our Principles"
            title="What We Stand For"
            subtitle="AETHERIA is guided by four uncompromising principles that have shaped every piece we have ever made."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-border/20 space-y-4 hover:border-primary/30 hover:shadow-glow-subtle transition-smooth"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <v.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display italic text-lg text-foreground">
                  {v.title}
                </h3>
                <GoldDivider variant="left" className="my-0" />
                <p className="text-sm text-muted-foreground font-body font-light leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container max-w-4xl mx-auto px-6">
          <SectionTitle eyebrow="Our History" title="A Century of Excellence" />
          <div className="relative mt-14 space-y-0">
            {/* Vertical line */}
            <div className="absolute left-[4.5rem] md:left-[5.5rem] top-3 bottom-3 w-px bg-gradient-to-b from-primary/70 via-primary/30 to-transparent" />

            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6 md:gap-10 pb-10 last:pb-0"
              >
                <div className="flex-shrink-0 w-[4.5rem] md:w-[5.5rem] text-right pt-0.5">
                  <span className="font-display italic text-sm text-primary">
                    {m.year}
                  </span>
                </div>
                {/* Dot */}
                <div className="relative flex-shrink-0 mt-1.5">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-glow-subtle ring-2 ring-primary/20" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-body font-medium text-foreground text-sm mb-1.5">
                    {m.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body font-light leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Ateliers */}
      <section className="py-24 bg-card border-y border-border/10">
        <div className="container max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Our Presence"
            title="Ateliers Around the World"
            subtitle="Each location carries the same commitment to excellence, adapted to the traditions and tastes of its region."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {ATELIERS.map((a, i) => (
              <motion.div
                key={a.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={cn(
                  "glass rounded-2xl p-6 border border-border/20 space-y-3 group",
                  "hover:border-primary/30 transition-smooth",
                )}
              >
                <div className="flex items-center gap-2 text-primary">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10px] font-body tracking-widest uppercase text-muted-foreground">
                    {a.since}
                  </span>
                </div>
                <h3 className="font-display italic text-2xl text-foreground group-hover:text-primary transition-smooth">
                  {a.city}
                </h3>
                <p className="text-xs font-body text-muted-foreground">
                  {a.role}
                </p>
                <GoldDivider variant="left" className="my-0 pt-2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="relative z-10 container max-w-3xl mx-auto px-6 text-center">
          <SectionTitle
            eyebrow="Begin Your Story"
            title="Every Piece Has Your Name"
            subtitle="Discover the collection that speaks to you, or speak to our consultants about a bespoke commission."
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              to="/shop"
              data-ocid="about-explore-cta"
              className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-body text-xs tracking-widest uppercase hover:bg-primary/90 transition-smooth shadow-glow-subtle hover:shadow-glow-md inline-block"
            >
              Explore Collections
            </Link>
            <Link
              to="/account"
              data-ocid="about-account-cta"
              className="px-8 py-4 rounded-full border border-border/40 text-muted-foreground font-body text-xs tracking-widest uppercase hover:border-primary/60 hover:text-foreground transition-smooth inline-block"
            >
              My Account
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
