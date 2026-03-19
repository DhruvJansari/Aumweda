"use client";

/**
 * ProductCategories — Scroll-driven notebook page flip
 *
 * Architecture (Next.js App Router safe):
 * ─────────────────────────────────────────────────────────────────
 *  OUTER wrapper   → tall scroll container  (height: TOTAL * SCROLL_FACTOR vh)
 *  INNER sticky    → position: sticky; top: 0; height: 100vh
 *  GSAP            → ScrollTrigger WITHOUT pin:true (avoids DOM removeChild crash)
 *                    trigger = outer wrapper, start/end tied to its scroll range
 *  Cleanup         → single gsap.context(), ctx.revert() on unmount
 *                    no manual trigger.kill() needed — context handles it
 * ─────────────────────────────────────────────────────────────────
 */

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once at module level (safe for Next.js)
gsap.registerPlugin(ScrollTrigger);

// ─── How many viewport-heights each page flip "costs" in scroll ────────────
const SCROLL_FACTOR = 1.2; // total outer height = TOTAL * SCROLL_FACTOR * 100vh

// ─── SVG Icons ─────────────────────────────────────────────────────────────
const IconOrganicFood = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <path
      d="M36 54C36 54 20 43 20 31C20 23.82 26.27 18 34 18C35.3 18 36 18 36 18C36 18 36.7 18 38 18C45.73 18 52 23.82 52 31C52 43 36 54 36 54Z"
      fill="rgba(74,140,98,0.13)"
      stroke="#4a8c62"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <line
      x1="36"
      y1="54"
      x2="36"
      y2="31"
      stroke="#4a8c62"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M36 37C36 37 29 33 27 27"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M36 43C36 43 43 39 45 33"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="32" cy="58" r="1.8" fill="#4a8c62" opacity="0.35" />
    <circle cx="36" cy="61" r="1.8" fill="#4a8c62" opacity="0.35" />
    <circle cx="40" cy="58" r="1.8" fill="#4a8c62" opacity="0.35" />
  </svg>
);

const IconNaturalSkincare = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <ellipse
      cx="36"
      cy="44"
      rx="14"
      ry="18"
      fill="rgba(74,140,98,0.10)"
      stroke="#4a8c62"
      strokeWidth="1.4"
    />
    <path
      d="M36 26C36 26 36 18 36 14"
      stroke="#4a8c62"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M30 20C30 20 32.8 14 36 14C39.2 14 42 20 42 20"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <ellipse
      cx="36"
      cy="46"
      rx="6"
      ry="8"
      fill="rgba(74,140,98,0.18)"
      stroke="#4a8c62"
      strokeWidth="1"
    />
    <circle
      cx="25"
      cy="33"
      r="2.8"
      fill="rgba(74,140,98,0.18)"
      stroke="#4a8c62"
      strokeWidth="1"
    />
    <circle
      cx="47"
      cy="33"
      r="2.8"
      fill="rgba(74,140,98,0.18)"
      stroke="#4a8c62"
      strokeWidth="1"
    />
  </svg>
);

const IconHerbalSupplements = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <rect
      x="26"
      y="30"
      width="20"
      height="26"
      rx="4"
      fill="rgba(74,140,98,0.11)"
      stroke="#4a8c62"
      strokeWidth="1.4"
    />
    <rect
      x="29"
      y="24"
      width="14"
      height="8"
      rx="3"
      fill="rgba(74,140,98,0.18)"
      stroke="#4a8c62"
      strokeWidth="1.2"
    />
    <line
      x1="32"
      y1="38"
      x2="40"
      y2="38"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <line
      x1="32"
      y1="44"
      x2="40"
      y2="44"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <line
      x1="32"
      y1="50"
      x2="37"
      y2="50"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M36 20C36 20 31 16 28 12"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M36 20C36 20 41 16 44 12"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="28" cy="11" r="2" fill="rgba(74,140,98,0.4)" />
    <circle cx="44" cy="11" r="2" fill="rgba(74,140,98,0.4)" />
  </svg>
);

const IconAyurvedic = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <path
      d="M36 16L39.5 27H51.5L42 34L45.5 45L36 38L26.5 45L30 34L20.5 27H32.5L36 16Z"
      fill="rgba(74,140,98,0.13)"
      stroke="#4a8c62"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <circle
      cx="36"
      cy="36"
      r="5.5"
      fill="rgba(74,140,98,0.22)"
      stroke="#4a8c62"
      strokeWidth="1"
    />
    <circle cx="36" cy="36" r="2.2" fill="#4a8c62" />
    <path
      d="M36 55C36 55 33 51 33 49C33 47.35 34.35 46 36 46C37.65 46 39 47.35 39 49C39 51 36 55 36 55Z"
      fill="rgba(74,140,98,0.28)"
      stroke="#4a8c62"
      strokeWidth="1"
    />
  </svg>
);

const IconOrganicClothing = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <path
      d="M25 22L17 32L25 36V56H47V36L55 32L47 22C47 22 43 28 36 28C29 28 25 22 25 22Z"
      fill="rgba(74,140,98,0.11)"
      stroke="#4a8c62"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M30 22C30 22 32.5 27 36 27C39.5 27 42 22 42 22"
      stroke="#4a8c62"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <line
      x1="25"
      y1="42"
      x2="47"
      y2="42"
      stroke="#4a8c62"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.35"
    />
    <line
      x1="25"
      y1="48"
      x2="47"
      y2="48"
      stroke="#4a8c62"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.35"
    />
  </svg>
);

const IconEcoLiving = () => (
  <svg
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    width="56"
    height="56"
  >
    <circle
      cx="36"
      cy="36"
      r="34"
      fill="rgba(74,140,98,0.08)"
      stroke="rgba(74,140,98,0.18)"
      strokeWidth="1"
    />
    <circle
      cx="36"
      cy="33"
      r="14"
      fill="rgba(74,140,98,0.10)"
      stroke="#4a8c62"
      strokeWidth="1.4"
    />
    <line
      x1="36"
      y1="19"
      x2="36"
      y2="33"
      stroke="#4a8c62"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="36"
      y1="33"
      x2="45"
      y2="26"
      stroke="#4a8c62"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="36"
      y1="33"
      x2="27"
      y2="26"
      stroke="#4a8c62"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="25"
      y1="50"
      x2="47"
      y2="50"
      stroke="#4a8c62"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      x1="29"
      y1="55"
      x2="43"
      y2="55"
      stroke="#4a8c62"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// ─── Data ──────────────────────────────────────────────────────────────────
const categories = [
  {
    name: "Organic Food",
    tagline: "From Earth to Table",
    description:
      "Farm-fresh certified organic produce free from pesticides — nourishing your family with nature's purest gifts.",
    Icon: IconOrganicFood,
    accent: "#5a9e72",
  },
  {
    name: "Natural Skincare",
    tagline: "Botanicals & Bloom",
    description:
      "Plant-based formulations that nourish your skin with the gentleness of nature. No synthetics, no compromises.",
    Icon: IconNaturalSkincare,
    accent: "#4a8c62",
  },
  {
    name: "Herbal Supplements",
    tagline: "Ancient Wisdom, Modern Form",
    description:
      "Time-tested herbal blends crafted to support vitality, immunity, and inner balance — bottled with integrity.",
    Icon: IconHerbalSupplements,
    accent: "#3d7a55",
  },
  {
    name: "Ayurvedic Medicines",
    tagline: "5000 Years of Healing",
    description:
      "Ancient Ayurvedic science in modern formulations — holistic healing aligned with the rhythms of your body.",
    Icon: IconAyurvedic,
    accent: "#4a8c62",
  },
  {
    name: "Organic Clothing",
    tagline: "Wear the Earth Gently",
    description:
      "Breathable sustainable fabrics woven with care for your body and the planet. Style that leaves no trace.",
    Icon: IconOrganicClothing,
    accent: "#5a9e72",
  },
  {
    name: "Eco-Friendly Living",
    tagline: "Home in Harmony",
    description:
      "Thoughtfully curated household essentials that reduce your ecological footprint without sacrificing comfort.",
    Icon: IconEcoLiving,
    accent: "#3d7a55",
  },
];

const TOTAL = categories.length;

// ─── Sub-components (pure, no hooks — stable across renders) ───────────────
function RuledLines() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: 22 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "56px",
            right: "14px",
            top: `${38 + i * 20}px`,
            height: "1px",
            background: "rgba(74,140,98,0.075)",
          }}
        />
      ))}
    </div>
  );
}

function GutterLine() {
  return (
    <div
      style={{
        position: "absolute",
        left: "54px",
        top: 0,
        bottom: 0,
        width: "1px",
        background: "rgba(195,65,65,0.09)",
        pointerEvents: "none",
      }}
    />
  );
}

function SpineShadow() {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "26px",
        background:
          "linear-gradient(to right, rgba(47,79,63,0.10), transparent)",
        pointerEvents: "none",
        zIndex: 2,
      }}
    />
  );
}

function PageBody({ cat, idx }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "16px",
        bottom: "16px",
        left: "60px",
        right: "16px",
        display: "flex",
        flexDirection: "column",
        zIndex: 3,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "7px",
            letterSpacing: "0.45em",
            color: "rgba(47,79,63,55)",
            textTransform: "uppercase",
          }}
        >
          Wellness
        </span>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "10px",
            color: "rgba(47,79,63,55)",
            letterSpacing: "0.06em",
          }}
        >
          {String(idx + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
        </span>
      </div>

      <div
        style={{
          marginBottom: "20px",
          transform: "scale(1.2)",
          transformOrigin: "left top",
        }}
      >
        <cat.Icon />
      </div>

      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(13px, 1.7vw, 22px)",
          fontWeight: 800,
          color: "#2f4f3f",
          letterSpacing: "0.03em",
          lineHeight: 1.2,
          marginBottom: "5px",
        }}
      >
        {cat.name}
      </div>

      <div
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "8px",
          letterSpacing: "0.3em",
          color: cat.accent,
          textTransform: "uppercase",
          marginBottom: "15px",
        }}
      >
        {cat.tagline}
      </div>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "clamp(10px, 1.2vw, 18px)",
          color: "rgba(47,79,63,100)",
          lineHeight: 1.65,
          flex: 1,
          overflow: "hidden",
        }}
      >
        {cat.description}
      </p>

      <div
        style={{
          marginTop: "8px",
          paddingTop: "8px",
          borderTop: "1px solid rgba(47,79,63,0.07)",
          display: "flex",
          alignItems: "center",
          gap: "7px",
        }}
      >
        <div
          style={{
            width: "14px",
            height: "1px",
            background: "rgba(47,79,63,0.22)",
          }}
        />
        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "5.5px",
            letterSpacing: "0.38em",
            color: "rgba(47,79,63,0.28)",
            textTransform: "uppercase",
          }}
        >
          Explore
        </span>
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function ProductCategories() {
  // ── Refs ──────────────────────────────────────────────────────
  const outerRef = useRef(null); // tall scroll container — ScrollTrigger trigger
  const stickyRef = useRef(null); // position:sticky visual panel
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const bookRef = useRef(null);
  const rightRef = useRef(null);
  const pagesRef = useRef([]); // one ref per flip-page
  const panelRefs = useRef([]); // one ref per right-panel content item
  const tlRef = useRef(null); // keep timeline ref for cleanup guard

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0); // mirror without stale closure

  // ── GSAP setup ────────────────────────────────────────────────
  useEffect(() => {
    // Guard: all page DOM nodes must exist
    if (pagesRef.current.some((p) => !p)) return;

    // Single context — ctx.revert() kills ALL triggers + tweens inside
    const ctx = gsap.context(() => {
      // ── 1. Title reveal ───────────────────────────────────────
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 38, skewY: 1.5 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power2.out",
          delay: 0.35,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 88%",
            once: true,
          },
        },
      );

      // ── 2. Book + right-panel entrance ───────────────────────
      gsap.fromTo(
        bookRef.current,
        { opacity: 0, scale: 0.92, y: 28 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      // ── 3. Initial page states ────────────────────────────────
      pagesRef.current.forEach((page, i) => {
        gsap.set(page, {
          rotateY: 0,
          zIndex: TOTAL - i,
          transformOrigin: "left center",
        });
      });

      panelRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 22 });
      });

      // ── 4. Build paused timeline ──────────────────────────────
      // Each page flip occupies one integer unit [i, i+1]
      // Total timeline length = TOTAL units
      const tl = gsap.timeline({ paused: true });
      tlRef.current = tl;

      for (let i = 0; i < TOTAL; i++) {
        tl.to(
          pagesRef.current[i],
          {
            rotateY: -180,
            ease: "power3.inOut",
            duration: 1,
          },
          i,
        ); // label = i (starts at second i)

        tl.to({}, { duration: 0.3 }, i + 0.7); // breathing pause
      }

      // ── 5. ScrollTrigger WITHOUT pin ─────────────────────────
      //
      //  trigger  = outerRef (the tall wrapper)
      //  start    = when top of outer hits top of viewport
      //  end      = when bottom of outer hits bottom of viewport
      //             → this equals the extra scroll height we added
      //  scrub    = ties scroll position directly to tl.progress()
      //
      ScrollTrigger.create({
        trigger: outerRef.current,
        start: "top top",
        // end must match the extra CSS height we gave outerRef
        // outerRef height = TOTAL * SCROLL_FACTOR * 100vh
        // minus 100vh for the sticky panel itself
        // → extra scrollable pixels = (TOTAL * SCROLL_FACTOR - 1) * 100vh
        end: () => `+=${(TOTAL * SCROLL_FACTOR - 1) * window.innerHeight}`,
        scrub: 1.8,
        invalidateOnRefresh: true,
        onUpdate(self) {
          // Drive the paused timeline with scroll progress
          tl.progress(self.progress);

          // Determine active page index
          const raw = self.progress * TOTAL;
          const idx = Math.min(Math.floor(raw), TOTAL - 1);

          if (idx !== activeIdxRef.current) {
            activeIdxRef.current = idx;
            setActiveIdx(idx);
          }
        },
        snap: {
          snapTo: 1 / TOTAL,
          duration: { min: 0.35, max: 0.75 },
          ease: "power2.inOut",
          delay: 0.06,
        },
      });
    }, outerRef); // scope context to outer wrapper

    // ctx.revert() kills every tween + ScrollTrigger created inside —
    // no manual .kill() loop needed, no DOM removeChild errors
    return () => ctx.revert();
  }, []); // run once on mount

  // ── Animate right panel when activeIdx changes ─────────────────
  useEffect(() => {
    panelRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === activeIdx) {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
      } else {
        gsap.to(el, {
          opacity: 0,
          y: i < activeIdx ? -18 : 22,
          duration: 0.28,
          ease: "power2.in",
        });
      }
    });
  }, [activeIdx]);

  // ── Render ─────────────────────────────────────────────────────
  const currentCat = categories[activeIdx];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cinzel:wght@500;700&display=swap');

        /* ── Flip page ───────────────────────────────────────── */
        .fp-page {
          position: absolute;
          top: 0; bottom: 0; left: 20px; right: 0;
          transform-style: preserve-3d;
          transform-origin: left center;
          will-change: transform;
          border-radius: 2px 10px 10px 2px;
          /* Paper texture */
          background: #fdfcf7 url("https://www.transparenttextures.com/patterns/paper-fibers.png");
          background-blend-mode: multiply;
          box-shadow:
            2px 2px 20px rgba(0,0,0,0.10),
            inset -4px 0 10px rgba(0,0,0,0.03),
            inset 0 0 0 1px rgba(0,0,0,0.05);
        }

        /* Front face — visible before flip */
        .fp-front {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          overflow: hidden;
          border-radius: 2px 10px 10px 2px;
        }

        /* Back face — visible after flip (rotated 180) */
        .fp-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          transform: rotateY(180deg);
          background: #faf9f4 url("https://www.transparenttextures.com/patterns/paper-fibers.png");
          background-blend-mode: multiply;
          overflow: hidden;
          border-radius: 2px 10px 10px 2px;
          box-shadow: inset 2px 0 10px rgba(0,0,0,0.04);
        }

        /* Right-panel content items */
        .rp-item {
          position: absolute;
          inset: 0;
        }

        /* CTA button */
        .nb-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Cinzel', serif;
          font-size: 12px;
          letter-spacing: 0.44em;
          text-transform: uppercase;
          font-weight: 600;
          color: #4a8c62;
          background: transparent;
          border: 1px solid rgba(74,140,98,0.32);
          padding: 11px 22px;
          cursor: pointer;
          border-radius: 2px;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
        }
        .nb-btn:hover {
          background: rgba(47,79,63,0.08);
          border-color: rgba(74,140,98,0.7);
          color: #2f4f3f;
          transform: translateY(-1px);
        }

        /* Progress pip */
        .pip {
          display: inline-block;
          height: 3px;
          border-radius: 2px;
          transition: width 0.38s ease, background 0.38s ease;
        }
      `}</style>

      {/*
        ═══════════════════════════════════════════════════════════
          OUTER — tall scroll container
          Height = TOTAL * SCROLL_FACTOR * 100vh
          This gives scroll distance for the animation.
          ScrollTrigger watches this element.
        ═══════════════════════════════════════════════════════════
      */}
      <div
        id="categories"
        ref={outerRef}
        style={{
          position: "relative",
          height: `${TOTAL * SCROLL_FACTOR * 100}vh`,
          // Background lives here so it tiles with the page
          background: `
            radial-gradient(circle at 30% 20%, rgba(47,79,63,0.04), transparent 40%),
            radial-gradient(circle at 70% 80%, rgba(47,79,63,0.06), transparent 50%),
            url("https://www.transparenttextures.com/patterns/paper-fibers.png"),
            #eef3ef
          `,
          backgroundBlendMode: "multiply",
        }}
      >
        {/*
          ═══════════════════════════════════════════════════════
            STICKY — 100vh panel, sticks to top while user
            scrolls through the outer container's extra height.
            No GSAP pin needed — pure CSS.
          ═══════════════════════════════════════════════════════
        */}
        <div
          ref={stickyRef}
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            width: "100%",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              padding: "3.5rem 1.5rem 2.5rem",
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* ── Section Title ──────────────────────────────── */}
            <div
              style={{
                textAlign: "center",
                maxWidth: "680px",
                margin: "0 auto 3rem",
              }}
            >
              <div ref={titleRef} style={{ opacity: 0 }}>
                <p
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "9px",
                    letterSpacing: "0.56em",
                    textTransform: "uppercase",
                    color: "rgba(47,79,63,65)",
                    marginBottom: "13px",
                  }}
                >
                  What We Offer
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                    fontWeight: 700,
                    color: "#2f4f3f",
                    letterSpacing: "0.04em",
                    lineHeight: 1.15,
                    marginBottom: "14px",
                  }}
                >
                  Our Product{" "}
                  <em style={{ fontWeight: 900, color: "#4a8c62" }}>
                    Categories
                  </em>
                </h2>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(16px, 2vw, 22px)",
                    fontStyle: "italic",
                    color: "rgba(47,79,63,64)",
                    lineHeight: 1.75,
                  }}
                >
                  Curated organic, Ayurvedic, and eco-friendly wellness products
                  designed to support a healthier lifestyle.
                </p>
              </div>
              <div
                ref={lineRef}
                style={{
                  width: "60px",
                  height: "1px",
                  background: "rgba(47,79,63,0.28)",
                  margin: "18px auto 0",
                  transformOrigin: "center",
                  transform: "scaleX(0)",
                }}
              />
            </div>

            {/* ── Book + Right Panel ─────────────────────────── */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(2rem, 5vw, 5rem)",
                flex: 1,
                maxWidth: "1040px",
                margin: "0 auto",
                width: "100%",
                flexWrap: "wrap",
              }}
            >
              {/* ── NOTEBOOK (left) ──────────────────────────── */}
              <div
                ref={bookRef}
                style={{
                  flexShrink: 0,
                  opacity: 0,
                  width: "clamp(270px, 30vw, 370px)",
                }}
              >
                {/* 3D perspective container */}
                <div
                  style={{
                    perspective: "1300px",
                    perspectiveOrigin: "52% 50%",
                    position: "relative",
                  }}
                >
                  {/* Stack depth illusion — ghost pages behind */}
                  {[5, 4, 3, 2, 1].map((d) => (
                    <div
                      key={d}
                      style={{
                        position: "absolute",
                        top: `${d * 1.4}px`,
                        left: `${20 + d * 2.2}px`,
                        right: `${-d * 2}px`,
                        height: "clamp(330px, 42vw, 450px)",
                        borderRadius: "2px 10px 10px 2px",
                        background: "#fdfcf7",
                        backgroundImage:
                          "url('https://www.transparenttextures.com/patterns/paper-fibers.png')",
                        backgroundBlendMode: "multiply",
                        opacity: 1 - d * 0.15,
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.04)",
                        zIndex: 0,
                        pointerEvents: "none",
                      }}
                    />
                  ))}

                  {/* Book body */}
                  <div
                    style={{
                      position: "relative",
                      height: "clamp(330px, 42vw, 450px)",
                      transformStyle: "preserve-3d",
                      zIndex: 1,
                    }}
                  >
                    {/* Spine */}
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: "5px",
                        bottom: "5px",
                        width: "20px",
                        background:
                          "linear-gradient(165deg, #2f4f3f 0%, #4a8c62 50%, #2f4f3f 100%)",
                        borderRadius: "4px 0 0 4px",
                        boxShadow:
                          "2px 0 12px rgba(0,0,0,0.22), inset -2px 0 5px rgba(0,0,0,14)",
                        zIndex: 30,
                      }}
                    >
                      {[12, 28, 48, 68, 84].map((pct, ri) => (
                        <div
                          key={ri}
                          style={{
                            position: "absolute",
                            top: `${pct}%`,
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.14)",
                            border: "1px solid rgba(255,255,255,0.2)",
                          }}
                        />
                      ))}
                    </div>

                    {/* Base page (last category, always behind all flippable pages) */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: "20px",
                        right: 0,
                        borderRadius: "2px 10px 10px 2px",
                        background: "#fdfcf7",
                        backgroundImage:
                          "url('https://www.transparenttextures.com/patterns/paper-fibers.png')",
                        backgroundBlendMode: "multiply",
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)",
                        overflow: "hidden",
                        zIndex: 0,
                      }}
                    >
                      <RuledLines />
                      <GutterLine />
                      <SpineShadow />
                      <PageBody cat={categories[TOTAL - 1]} idx={TOTAL - 1} />
                    </div>

                    {/* Flipping pages — index 0 on top (z = TOTAL) */}
                    {categories.map((cat, i) => (
                      <div
                        key={i}
                        ref={(el) => {
                          pagesRef.current[i] = el;
                        }}
                        className="fp-page"
                        style={{ zIndex: TOTAL - i }}
                      >
                        <div className="fp-front">
                          <RuledLines />
                          <GutterLine />
                          <SpineShadow />
                          <PageBody cat={cat} idx={i} />
                        </div>
                        <div className="fp-back">
                          <RuledLines />
                          <SpineShadow />
                        </div>
                      </div>
                    ))}

                    {/* Ambient top edge shadow */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: "20px",
                        right: 0,
                        height: "28px",
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0.04), transparent)",
                        borderRadius: "2px 10px 0 0",
                        pointerEvents: "none",
                        zIndex: 50,
                      }}
                    />
                  </div>
                </div>

                {/* Scroll cue */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    marginTop: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "1px",
                      background: "rgba(47,79,63,65)",
                    }}
                  />

                  <div
                    style={{
                      width: "18px",
                      height: "1px",
                      background: "rgba(47,79,63,0.2)",
                    }}
                  />
                </div>
              </div>

              {/* ── RIGHT PANEL ──────────────────────────────── */}
              <div
                ref={rightRef}
                style={{
                  flex: 1,
                  maxWidth: "360px",
                  minWidth: "260px",
                  position: "relative",
                  minHeight: "380px",
                  opacity: 0,
                }}
              >
                {categories.map((cat, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      panelRefs.current[i] = el;
                    }}
                    className="rp-item"
                    style={{ opacity: i === 0 ? 1 : 0 }}
                  >
                    {/* Chapter label */}
                    <div style={{ marginBottom: "18px" }}>
                      <span
                        style={{
                          fontFamily: "'Cinzel', serif",
                          fontSize: "10px",
                          letterSpacing: "0.6em",
                          color: "rgba(47,79,63,80)",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: "8px",
                        }}
                      >
                        Chapter {String(i + 1).padStart(2, "0")}
                      </span>
                      <div
                        style={{
                          width: "50px",
                          height: "1px",
                          background: "rgba(47,79,63,0.22)",
                        }}
                      />
                    </div>

                    {/* Icon */}
                    <div style={{ marginBottom: "16px" }}>
                      <cat.Icon />
                    </div>

                    {/* Name */}
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "clamp(1.65rem, 3vw, 2.3rem)",
                        fontWeight: 700,
                        color: "#2f4f3f",
                        lineHeight: 1.1,
                        marginBottom: "7px",
                        letterSpacing: "0.025em",
                      }}
                    >
                      {cat.name}
                    </h3>

                    {/* Tagline */}
                    <p
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "10px",
                        letterSpacing: "0.34em",
                        color: cat.accent,
                        textTransform: "uppercase",
                        marginBottom: "18px",
                      }}
                    >
                      {cat.tagline}
                    </p>

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontStyle: "italic",
                        fontSize: "clamp(15px, 1.7vw, 20px)",
                        color: "rgba(47,79,63,68)",
                        lineHeight: 1.8,
                        marginBottom: "26px",
                      }}
                    >
                      {cat.description}
                    </p>

                    {/* CTA */}
                    <button className="nb-btn">
                      Explore Collection
                      <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                        <path
                          d="M0 4h11M8.5 1l3 3-3 3"
                          stroke="#4a8c62"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {/* Progress pips */}
                    <div
                      style={{
                        display: "flex",
                        gap: "6px",
                        marginTop: "28px",
                        alignItems: "center",
                      }}
                    >
                      {categories.map((_, di) => (
                        <span
                          key={di}
                          className="pip"
                          style={{
                            width: di === i ? "28px" : "6px",
                            background:
                              di === i ? cat.accent : "rgba(47,79,63,0.15)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* end sticky */}
      </div>
      {/* end outer */}
    </>
  );
}
