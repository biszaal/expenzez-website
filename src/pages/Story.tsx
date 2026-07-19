import React, { useEffect, useRef } from "react";
import Seo from "../components/Seo";
import { AppSchema, OrganizationSchema } from "../components/StructuredData";
import { mountScrollWorld, type ScrollWorldConfig } from "../lib/scrubEngine";
import "./Story.css";

/**
 * "From fog to clarity" — a scroll-scrubbed night journey through Expenzez's
 * money story, across six after-dark clay-diorama scenes (Higgsfield `z_image`),
 * with the accent tracking each scene's own light (cobalt → cyan → mint):
 *   fog      → scattered statements (the problem)
 *   upload   → a private upload, no bank login (the differentiator)
 *   sorting  → AI categorises every transaction
 *   insights → the patterns hiding in the statements
 *   budgets  → smart budgets + credit tracking
 *   clarity  → the whole picture + the download CTA (the payoff)
 *
 * Each section's `still` is the poster AND the reduced-motion fallback, and the
 * engine scale/parallax-scrubs it by scroll position. Adding a `clip` (+
 * `clipMobile`) per section upgrades it to a true scroll-scrubbed camera flight —
 * that needs Higgsfield video, which requires a paid Basic+ plan (the free plan
 * returns job_minimum_basic_plan_required for ALL video models).
 */

// Shared night-diorama palette (mirrors src/theme/tokens.ts / src/index.css).
const COBALT = "#4E7CFF";
const CYAN = "#7DA0FF";
const MINT = "#5FE3A1";

const config: ScrollWorldConfig = {
  brand: { name: "Expenzez", href: "/" },
  hint: "scroll to fly through",
  nav: true,
  atmosphere: true,
  diveScroll: 1.3,
  sections: [
    {
      id: "fog",
      label: "Fog",
      still: "/story/fog.webp",
      // clip/clipMobile are added once the Higgsfield leg for this scene is
      // rendered + encoded (see /story/vid/). Until then the engine shows the
      // still — no clip reference means no 404s.
      accent: COBALT,
      scroll: 1.4,
      eyebrow: "Your money, scattered",
      title: "It starts in the fog.",
      body: "Spending spread across statements you never actually read.",
      tags: ["PDFs", "Receipts", "Guesswork"],
    },
    {
      id: "upload",
      label: "Upload",
      still: "/story/upload.webp",
      accent: CYAN,
      scroll: 1.5,
      linger: 0.4,
      eyebrow: "No bank login. Ever.",
      title: "You upload. Nothing connects.",
      body: "Drop in the PDF or CSV your UK bank already gives you. It stays yours.",
      tags: ["PDF or CSV", "No Open Banking", "Private"],
    },
    {
      id: "sorting",
      label: "Sort",
      still: "/story/sorting.webp",
      accent: COBALT,
      scroll: 1.3,
      eyebrow: "AI reads every line",
      title: "Chaos, categorised.",
      body: "Every transaction sorted into categories automatically — in seconds, not evenings.",
      tags: ["Auto-categorised", "Seconds"],
    },
    {
      id: "insights",
      label: "Insights",
      still: "/story/insights.webp",
      accent: CYAN,
      scroll: 1.4,
      linger: 0.35,
      eyebrow: "Patterns you'd miss",
      title: "See where it actually goes.",
      body: "AI spending insights surface the habits hiding in your statements.",
      tags: ["Spending insights", "Trends"],
    },
    {
      id: "budgets",
      label: "Budgets",
      still: "/story/budgets.webp",
      accent: MINT,
      scroll: 1.3,
      eyebrow: "Guardrails that hold",
      title: "Budgets you'll actually keep.",
      body: "Smart budgets and credit tracking, so nothing creeps up on you.",
      tags: ["Smart budgets", "Credit tracking"],
    },
    {
      id: "clarity",
      label: "Clarity",
      still: "/story/clarity.webp",
      accent: MINT,
      scroll: 1.8,
      linger: 0.5,
      eyebrow: "See everything",
      title: "Clarity, finally.",
      body: "Your whole money picture in one place — free on iOS & Android.",
      tags: ["Free to start", "iOS & Android"],
      cta: {
        primary: { label: "Get Expenzez free", href: "/download" },
        secondary: { label: "See pricing", href: "/#pricing" },
      },
    },
  ],
  // Architecture A: the legs chain seamlessly on their own, no connectors.
  connectors: [],
};

const Story: React.FC = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    // Single-mount guard: React.StrictMode double-invokes effects in dev, and the
    // engine builds its own DOM, so guard against a duplicate mount. On real
    // unmount (route change) the engine's rAF/scroll loops self-terminate once the
    // host container leaves the DOM (see scrubEngine.js isConnected guards).
    if (mountedRef.current || !hostRef.current) return;
    mountedRef.current = true;
    mountScrollWorld(hostRef.current, config);
  }, []);

  return (
    <>
      <Seo
        title="Expenzez — a night flight through your money"
        description="Scroll through the Expenzez story: scattered statements, a private upload with no bank login, and instant AI clarity. Free on iOS & Android."
        path="/story"
      />
      <AppSchema />
      <OrganizationSchema />
      <div
        ref={hostRef}
        className="story-world"
        style={
          {
            // Theme the engine to the Expenzez night palette.
            "--sw-bg": "#0A1226",
            "--sw-ink": "#EEF1FA",
            "--sw-ink-soft": "rgba(238,241,250,0.62)",
            "--sw-accent": COBALT,
            "--sw-font-display": '"Geist", ui-sans-serif, system-ui, sans-serif',
            "--sw-font-body": '"Geist", ui-sans-serif, system-ui, sans-serif',
          } as React.CSSProperties
        }
      />
    </>
  );
};

export default Story;
