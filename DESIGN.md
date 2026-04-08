# Design Brief

## Direction
Premium luxury jewellery e-commerce inspired by Cartier/Tiffany with futuristic cinematic aesthetic. Dark royal + warm gold + glassmorphism. Immersive storytelling, not grid-based product display. Smooth, aspirational digital experience.

## Palette

| Mode | Surface | Foreground | Primary | Accent | Muted | Border |
|------|---------|-----------|---------|--------|-------|--------|
| **Light** | L:0.96 C:0.02 H:70 (ivory) | L:0.2 C:0.02 H:50 (deep charcoal) | L:0.72 C:0.08 H:56 (warm gold) | L:0.75 C:0.12 H:55 (luminous gold) | L:0.88 C:0.02 H:70 (pale cream) | L:0.92 C:0.02 H:70 (soft grey) |
| **Dark** | L:0.12 C:0.01 H:255 (obsidian) | L:0.94 C:0.01 H:70 (cream) | L:0.75 C:0.12 H:55 (warm gold) | L:0.78 C:0.14 H:58 (bright gold) | L:0.20 C:0.01 H:255 (dark slate) | L:0.24 C:0.01 H:255 (charcoal) |

## Typography
| Tier | Font | Size | Weight | Usage |
|------|------|------|--------|-------|
| **Display** | Instrument Serif (italic) | 48–72px | 400 | Hero titles, collection names, product highlights |
| **Body** | DM Sans | 14–16px | 400 | Body copy, descriptions, UI labels |
| **Mono** | Geist Mono | 12–14px | 400 | Code, pricing, technical details |

## Structural Zones
| Zone | Treatment | Elevation |
|------|-----------|-----------|
| **Hero** | Glass card with glow, parallax particles, dark obsidian bg (dark), ivory bg (light) | Elevated with glow-lg |
| **Product Cards** | Glassmorphic with shimmer loading, warm gold glow, semi-transparent overlay | glow-md, elevation-md |
| **Header/Nav** | Minimal glass bar, semi-transparent backdrop blur, subtle border | glass, elevation-sm |
| **Sections** | Alternating card + muted bg zones for rhythm, smooth transitions | elevation-md |
| **Footer** | Muted background, glass-influenced footer bar, soft gradient | muted/40 bg |

## Component Patterns
- **Buttons**: Gold primary (warm gold), minimal secondary (transparent + border), smooth 0.3s transitions
- **Input fields**: Rounded-lg, subtle glow on focus, glass-style border
- **Product cards**: Glassmorphic container, shimmer on loading, gold accent glow, story-driven copy overlay
- **Modals/Popovers**: Glass effect, centered, smooth fade-in, elevated shadow
- **Navigation**: Minimal, aligned right, active state with gold underline

## Motion & Animations
| Animation | Duration | Trigger | Purpose |
|-----------|----------|---------|---------|
| **Float** | 3s infinite | Hero elements | Subtle vertical motion on gems, hero accent |
| **Glow-pulse** | 2s infinite | Product cards | Breathing glow effect on featured items |
| **Fade-in** | 0.5s | Page/section load | Smooth entrance of content |
| **Transition-smooth** | 0.3s | Hover/state change | All interactive elements |
| **Shimmer** | 2s infinite | Card loading | Premium loading indicator |

## Constraints
- Glassmorphism sparingly: hero, nav, featured cards only — not every element
- Gold chroma ≥0.08 for visibility; H:50–60 hue range for warmth consistency
- Dark mode obsidian L:0.12–0.16 for reduced eye strain; avoid pure black
- Parallax + animations at 60fps; disable on low-end devices via prefers-reduced-motion
- Accessibility: all interactive elements keyboard-accessible, focus visible with gold ring

## Signature Detail
Gold-trimmed glassmorphic product cards with subtle inward glow and shimmer loading state. Parallax hero section with floating particle effect and warm gold accent. Minimal but purposeful typography using serif display for luxury storytelling.

