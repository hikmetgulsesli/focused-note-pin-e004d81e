---
name: Deterministic Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#515f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e3fc'
  on-secondary-container: '#57657a'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d5e3fc'
  secondary-fixed-dim: '#b9c7df'
  on-secondary-fixed: '#0d1c2e'
  on-secondary-fixed-variant: '#3a485b'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 24px
  gutter: 16px
  component-gap-sm: 8px
  component-gap-md: 12px
---

## Brand & Style
The design system is engineered for cognitive endurance and high-density information management. It prioritizes a **Functional Minimalism** style, removing all non-essential decorative elements to focus entirely on the user's content. The brand personality is calm, deterministic, and professional, serving users who require a high-utility environment for deep work and note-taking.

Visual clarity is achieved through rigorous alignment, a restrained color palette, and purposeful whitespace. The UI evokes a sense of reliability and architectural stability, ensuring that the interface recedes into the background while the data remains prominent.

## Colors
This design system utilizes a high-contrast, limited palette to maximize legibility. 
- **Primary:** A deep, professional blue used exclusively for purposeful actions and primary focus indicators.
- **Secondary/Neutral:** A range of slates and light grays define the structure. Backgrounds use a very soft gray to reduce eye strain compared to pure white.
- **Functional:** Success, error, and warning states use standard semantic colors but are desaturated to maintain the system's calm temperament.
- **Contrast:** Text adheres to high-contrast charcoal tones to ensure maximum readability for long-form notes and dense tables.

## Typography
The typography system uses **Inter** for its neutral, highly legible glyphs across all weights. To support the "high-density" requirement, base body sizes are set to 14px and 13px. 

**JetBrains Mono** is introduced for labels, metadata, and data tables to provide a "technical" feel and clear character differentiation for IDs and timestamps. Headlines are kept compact with tight letter spacing and moderate line heights to allow more content to fit "above the fold."

## Layout & Spacing
The layout follows a **Fluid Grid** model with strict 4px increments. While the layout is fluid, it utilizes maximum width containers (1440px) to prevent line lengths from becoming unreadable on ultra-wide monitors.

- **Desktop:** 12-column grid, 16px gutters, 24px outer margins.
- **Tablet:** 8-column grid, 16px gutters, 16px outer margins.
- **Mobile:** 4-column grid, 12px gutters, 12px outer margins.

Density is prioritized: padding within components is minimized to ensure information density remains high without feeling cluttered. Horizontal lines and subtle borders are preferred over large gaps of whitespace to define sections.

## Elevation & Depth
Elevation is communicated through **Tonal Layers** and **Low-Contrast Outlines**. 
- **Level 0 (Background):** Used for the main canvas, a subtle off-white/gray.
- **Level 1 (Cards/Surface):** Pure white with a 1px solid border (#E2E8F0).
- **Level 2 (Popovers/Modals):** Pure white with a 1px border and a soft, highly diffused shadow (0px 4px 12px rgba(0,0,0,0.05)).

Shadows are never used for standard UI buttons or cards to maintain a flat, professional profile. They are reserved strictly for floating elements like dropdown menus or tooltips to indicate they exist on a separate functional plane.

## Shapes
The design system uses a **Soft** shape language. Standard UI elements (buttons, inputs, cards) use a 4px (0.25rem) radius. This provides a subtle modern touch while remaining sharp enough to feel professional and "engineered." Large containers or modals may use up to 8px (0.5rem), but never exceed this to avoid a "playful" or "consumer-grade" aesthetic.

## Components
- **Buttons:** Flat fills for primary actions using the Indigo accent. Secondary buttons use a subtle gray border with charcoal text. No gradients or inner shadows.
- **Inputs:** 1px borders. Focused state uses a 1px solid Primary Blue border with a soft blue 2px outer glow (ring).
- **Chips/Tags:** Rectangular with 4px radius. Use a light gray background and secondary text. For status, use a small 6px colored dot indicator next to the label.
- **Lists:** High-density rows with 8px vertical padding. Use subtle separators (#F1F5F9). Hover states should trigger a very slight background color change (#F8FAFC).
- **Cards:** White background, 1px border. No shadow. Used for grouping note "pins." Header and Body should be separated by a hairline stroke.
- **Progress Indicators:** Linear, thin (2px or 4px height) bars. Avoid circular spinners where possible to maintain the linear, data-heavy aesthetic.