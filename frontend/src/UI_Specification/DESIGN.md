---
name: Academic Emerald
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#3f4944'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#6f7973'
  outline-variant: '#bec9c2'
  surface-tint: '#1b6b51'
  primary: '#004532'
  on-primary: '#ffffff'
  primary-container: '#065f46'
  on-primary-container: '#8bd6b7'
  inverse-primary: '#8bd6b6'
  secondary: '#416656'
  on-secondary: '#ffffff'
  secondary-container: '#c3ecd7'
  on-secondary-container: '#476c5b'
  tertiary: '#353c4c'
  on-tertiary: '#ffffff'
  tertiary-container: '#4c5364'
  on-tertiary-container: '#c0c7dc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a6f2d1'
  primary-fixed-dim: '#8bd6b6'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#00513b'
  secondary-fixed: '#c3ecd7'
  secondary-fixed-dim: '#a8cfbc'
  on-secondary-fixed: '#002115'
  on-secondary-fixed-variant: '#294e3f'
  tertiary-fixed: '#dce2f7'
  tertiary-fixed-dim: '#c0c6db'
  on-tertiary-fixed: '#141b2b'
  on-tertiary-fixed-variant: '#404758'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The design system is engineered for academic rigor and intellectual clarity. It rejects the generic vibrancy of modern SaaS platforms in favor of a "Physical Library" aesthetic—stable, authoritative, and precise. The brand personality is scholarly and sophisticated, targeting researchers, students, and educators who value focus over distraction.

The visual style is **Academic Minimalism**. It utilizes a structured, high-contrast framework that emphasizes content hierarchy through sharp geometry and a restrained, meaningful color application. By avoiding the common "AI blue" tropes, the system creates a custom-built, bespoke atmosphere that feels like a premium digital publication or a private institutional tool.

## Colors

The palette is anchored by **Emerald Green**, used sparingly for primary actions and brand presence to denote growth and tradition. **Sage Green** serves as a soft secondary accent for highlighting, success states, or subtle container backgrounds.

Typography is set in **Charcoal**, providing a softer but high-contrast alternative to pure black, ensuring long-form readability without eye strain. Borders use a **Deep Slate** tint to maintain structural integrity without the heaviness of solid lines. The background is a stark, clean white with a faint "paper" warmth to prevent the clinical feel of pure hex #FFFFFF.

## Typography

This design system utilizes **Inter** exclusively to achieve a systematic, utilitarian look. The typeface was chosen for its exceptional legibility in technical and academic contexts. 

- **Headlines:** Feature tight letter-spacing and heavier weights to create a sense of structural permanence.
- **Body Text:** Uses generous line-height (1.5x) to facilitate deep reading and information retention.
- **Labels:** Utilize uppercase styling with increased letter spacing for categorization, mimicking the metadata labels found in archives and research papers.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is housed in a centered container with a maximum width of 1280px for desktop to maintain optimal line lengths for reading. 

The spacing rhythm is based on a **4px baseline grid**, ensuring that every element—from the height of a button to the padding of a card—is a multiple of 4. This mathematical precision reinforces the "Academic" nature of the system. On mobile, margins reduce to 16px, while gutters remain tight to maximize screen real estate for text-heavy content.

## Elevation & Depth

To maintain the clean, minimalist aesthetic, depth is communicated through **low-contrast outlines** rather than heavy shadows. 

- **Surface Level:** The primary background is the lowest layer.
- **Raised Level:** Cards and modals use a 1px border in Deep Slate (#e2e8f0) and a very subtle, diffused shadow (0px 2px 4px, 5% opacity charcoal) to appear slightly lifted from the "paper."
- **Interactive Depth:** When a user interacts with an element, the elevation does not increase; instead, the background color shifts (e.g., from white to Sage #d1fae5), maintaining the flat, architectural integrity of the page.

## Shapes

The shape language is defined by **Precision Corners**. A consistent **4px radius** (Soft) is applied to all components—buttons, inputs, and cards. This slight rounding prevents the UI from feeling aggressive or "brutalist" while remaining significantly sharper and more professional than the pill-shaped trends of consumer apps. Large containers, such as modals or featured sections, may use 8px for a slightly softer visual anchor, but never exceed this limit.

## Components

### Buttons
- **Primary:** Solid Emerald Green (#065f46) with white text. 4px radius. No gradient.
- **Secondary:** Sage Green (#d1fae5) background with Emerald text. High legibility.
- **Ghost:** No background, Charcoal text, 1px Deep Slate border.

### Input Fields
- **Default State:** 1px Deep Slate border, white background. 
- **Focus State:** 1px Emerald Green border with a subtle 2px Sage outer glow. Text remains Charcoal.

### Cards
- **Research Cards:** White background, 1px border (#e2e8f0), 4px radius. Use Sage Green for category chips or tags within the card.

### Lists & Tables
- **Academic Data:** Tables use a minimal horizontal-only border style. Header rows are highlighted with a very faint Sage background (#f0fdf4) and bold Charcoal labels.

### Chips & Tags
- Always rectangular with a 4px radius. Use Sage background for active tags and light grey for inactive metadata.