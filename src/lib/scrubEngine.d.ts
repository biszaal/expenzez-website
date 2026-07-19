// Type declarations for the vendored, zero-dependency scroll-world engine
// (src/lib/scrubEngine.js). Keeps `tsc --noEmit` happy without enabling allowJs
// and gives Story.tsx a typed config.

export interface ScrollWorldCtaLink {
  label: string;
  href?: string;
}

export interface ScrollWorldCta {
  primary?: ScrollWorldCtaLink;
  secondary?: ScrollWorldCtaLink;
}

export interface ScrollWorldSection {
  id: string;
  label: string;
  /** Poster still (also the reduced-motion / no-clip fallback). */
  still: string;
  /** Desktop camera clip. Omit to show only the still. */
  clip?: string;
  /** Lighter 720p clip served on phones (mobile beta). */
  clipMobile?: string;
  accent?: string;
  /** Per-section override of diveScroll — more scroll = longer dwell. */
  scroll?: number;
  /** 0..1 — settle the camera mid-scene where the copy peaks. Keep <= 0.6. */
  linger?: number;
  eyebrow?: string;
  title?: string;
  body?: string;
  tags?: string[];
  /** Last section only. */
  cta?: ScrollWorldCta;
}

export interface ScrollWorldConfig {
  brand?: { name: string; href?: string };
  /** Viewport-heights of scroll per dive clip. */
  diveScroll?: number;
  /** Viewport-heights of scroll per connector clip. */
  connScroll?: number;
  hint?: string;
  nav?: boolean;
  atmosphere?: boolean;
  sections: ScrollWorldSection[];
  /** length = sections.length - 1 (nulls allowed). */
  connectors?: Array<string | null>;
  connectorsMobile?: Array<string | null>;
}

export function mountScrollWorld(
  container: HTMLElement,
  config: ScrollWorldConfig
): void;
