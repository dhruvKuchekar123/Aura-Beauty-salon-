---
name: Aura Luminescence
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4f4445'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#807475'
  outline-variant: '#d2c3c4'
  surface-tint: '#70585b'
  primary: '#70585b'
  on-primary: '#ffffff'
  primary-container: '#fadadd'
  on-primary-container: '#765e61'
  inverse-primary: '#debfc2'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#58605a'
  on-tertiary: '#ffffff'
  tertiary-container: '#dbe4dc'
  on-tertiary-container: '#5d6660'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fbdbde'
  primary-fixed-dim: '#debfc2'
  on-primary-fixed: '#281719'
  on-primary-fixed-variant: '#574144'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#dce5dd'
  tertiary-fixed-dim: '#c0c9c1'
  on-tertiary-fixed: '#151d19'
  on-tertiary-fixed-variant: '#404943'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style
The brand personality is ethereal, sophisticated, and restorative. It targets a discerning clientele seeking a sanctuary of calm and high-end aesthetic care. The visual language balances **Minimalism** with **Glassmorphism** to create a sense of light, air, and depth. 

The emotional response should be one of immediate tranquility and confidence. We achieve this through expansive white space, "breathable" layouts, and high-end editorial styling that treats every service as a piece of art. The interface avoids clutter, opting for meaningful transitions and soft, translucent layers that mimic the diffused light of a luxury spa.

## Colors
The palette is rooted in soft, organic tones that evoke skin health and botanical purity. 

- **Primary (Blush Pink):** Used for soft backgrounds and primary brand moments.
- **Secondary (Metallic Gold):** Reserved for interactive accents, borders, and high-value calls to action.
- **Tertiary (Soft Sage):** Used for secondary service categories or restorative-focused content.
- **Neutral (Deep Charcoal):** Provides high-contrast legibility for all typography.
- **Surface (Cream/Off-White):** The foundation for all containers to ensure the design feels warmer and more premium than pure white.

## Typography
The typography system uses a classic editorial pairing. **Playfair Display** provides an authoritative, high-fashion serif voice for headlines, emphasizing beauty and tradition. **Montserrat** offers a clean, geometric counterpoint for body copy, ensuring modern legibility and a professional tone.

Maintain generous line heights to ensure a "relaxed" reading experience. Use the `label-md` style specifically for navigation items and small sub-headers to add a structured, rhythmic feel to the layout.

## Layout & Spacing
This design system utilizes a **Fluid Grid** with intentional "dead zones" to create a boutique feel. Desktop layouts use a 12-column grid, but content should frequently be centered or offset to create an asymmetrical, editorial flow.

Spacing is aggressive; do not fear large gaps between sections. Vertical rhythm is driven by the `section-padding` token to ensure each service or brand message feels distinct and unhurried. On mobile, margins tighten, but internal padding within cards and containers remains generous to maintain the luxurious aesthetic.

## Elevation & Depth
Depth is created through **Glassmorphism** and soft, multi-layered shadows rather than traditional z-index stacking.

- **Surface Layers:** Use a backdrop-filter (blur: 12px) with a semi-transparent cream background (alpha: 0.7).
- **Shadows:** Avoid harsh blacks. Use the `secondary_color` (Gold) or `neutral_color` (Charcoal) with very low opacity (5-8%) and large blur radii (30px+) to create an "ambient glow" effect.
- **Interactions:** Elements should appear to "lift" towards the user on hover through subtle scaling (1.02x) and an increase in shadow diffusion.

## Shapes
The shape language is primarily **Soft**. While "Pill-shaped" buttons are common in tech, this system uses 4px to 8px radii to maintain a sense of architectural structure and classic elegance. 

Images should utilize the same soft corner treatment. In specific "hero" moments, a "circle-cut" or "archway" shape may be used for imagery to mirror the soft curves of a salon environment.

## Components

### Buttons
Primary buttons feature a 1px `secondary_color_hex` (Gold) border with a transparent or white background. On hover, the button fills with a very soft `primary_color_hex` (Blush) tint. Typography within buttons must use the `label-md` style.

### Premium Cards
Cards use the Glassmorphism effect (backdrop blur). Borders are ultra-thin (0.5px) in a muted gold or off-white. Images within cards should have a slight zoom effect on hover to add dynamism without breaking the minimalist aesthetic.

### Form Fields
Fields are minimalist: a single 1px bottom border in `secondary_color_hex` that thickens slightly on focus. Labels float above the line in the `label-md` style. Avoid boxed input fields to keep the interface feeling open.

### Chips & Tags
Used for service categories (e.g., "Skincare", "Massage"). These should be text-only with a small gold dot prefix, or contained in a very light `tertiary_color_hex` (Sage) capsule with no border.

### Lists
Service menus should use a "dotted-leader" style (Service Name ........ $Price) to evoke high-end spa menus, utilizing `headline-sm` for the service name and `body-md` for descriptions.