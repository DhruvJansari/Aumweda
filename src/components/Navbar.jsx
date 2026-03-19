"use client";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import TransitionLink from "./TransitionLink";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  const Navlinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Cinzel:wght@400;500;700&display=swap');

        @keyframes slideInLeft {
          from { transform: translateX(-28px); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeDown {
          from { transform: translateY(-10px); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        @keyframes topbarGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes topbarShimmer {
          0%   { background-position: 0% center; }
          100% { background-position: 300% center; }
        }

        .nb-topbar {
          height: 2px; width: 100%;
          background: linear-gradient(90deg,#2f4f3f,#4a8c62,#c9d8b6,#4a8c62,#2f4f3f);
          background-size: 300% 100%;
          transform-origin: left;
          animation: topbarGrow 0.7s ease forwards, topbarShimmer 5s linear 0.7s infinite;
        }

        .nb-brand  { animation: slideInLeft 0.55s cubic-bezier(0.22,1,0.36,1) both; }
        .nb-link-1 { animation: fadeDown 0.45s 0.18s ease both; }
        .nb-link-2 { animation: fadeDown 0.45s 0.28s ease both; }
        .nb-cta    { animation: fadeDown 0.45s 0.38s ease both; }

        /* Nav link */
        .nb-link-label {
          font-family: 'Cinzel', serif;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.28em;
          color: rgba(47,79,63,50);
          transition: color 0.3s ease;
          position: relative; z-index: 1; display: block;
        }
        .nb-link-wrap:hover .nb-link-label,
        .nb-link-label.is-active { color: #2f4f3f; }

        .nb-link-underline {
          display: block; height: 1px;
          background: #2f4f3f;
          border-radius: 1px;
          transition: width 0.4s cubic-bezier(0.65,0,0.35,1);
          position: relative; z-index: 1;
        }

        /* Brand block */
        .nb-brand-wipe {
          position: absolute; inset: 0;
          background: #1a3028;
          transform: translateX(-105%);
          transition: transform 0.45s cubic-bezier(0.77,0,0.18,1);
        }
        .nb-brand-btn:hover .nb-brand-wipe { transform: translateX(0); }
        .nb-brand-btn:hover .nb-logo       { transform: rotate(-6deg) scale(1.1); }
        .nb-logo { transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1); }

        /* CTA — transparent outline, dark green border */
        .nb-cta-btn {
          position: relative; overflow: hidden;
          font-family: 'Cinzel', serif; font-size: 10px; font-weight: 800;
          letter-spacing: 0.28em; text-transform: uppercase;
          color: #2f4f3f;
          border: 1px solid rgba(47,79,63,0.35);
          padding: 10px 28px; cursor: pointer; background: transparent;
          display: inline-block;
          transition: border-color 0.35s ease, color 0.35s ease;
        }
        .nb-cta-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: #2f4f3f;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.77,0,0.18,1);
        }
        .nb-cta-btn:hover { border-color: #2f4f3f; color: #fff; }
        .nb-cta-btn:hover::before { transform: scaleX(1); }
        .nb-cta-btn:hover .nb-cta-arrow { transform: translateX(4px); opacity: 1; color: #c9d8b6; }
        .nb-cta-label { position: relative; z-index: 1; }
        .nb-cta-arrow {
          display: inline-block; margin-left: 8px;
          opacity: 0; transform: translateX(-4px);
          transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease;
          font-size: 14px; position: relative; z-index: 1;
        }

        .nb-scrolled { box-shadow: 0 2px 24px rgba(47,79,63,0.1); }
      `}</style>

      <header
        className={`sticky top-0 z-50 w-full transition-shadow duration-500 overflow-hidden ${scrolled ? "nb-scrolled" : ""}`}
        style={{
          background: `
            url("https://www.transparenttextures.com/patterns/subtle-white-feathers.png"),
            #ffffff
          `,
          backgroundBlendMode: "multiply",
          borderBottom: "1px solid rgba(47,79,63,0.1)",
        }}
      >
        {/* Botanical SVG right — dark green on white */}
        <svg
          className="absolute right-0 top-0 h-full pointer-events-none select-none z-0"
          style={{ opacity: 0.06, width: "220px" }}
          viewBox="0 0 240 72"
          fill="none"
          preserveAspectRatio="xMaxYMid meet"
        >
          <path
            d="M185 72 C178 52 165 32 182 10"
            stroke="#2f4f3f"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M182 10 C172 3 162 9 168 20"
            stroke="#2f4f3f"
            strokeWidth="0.9"
            fill="none"
          />
          <ellipse
            cx="160"
            cy="22"
            rx="12"
            ry="6"
            fill="#2f4f3f"
            transform="rotate(-38 160 22)"
          />
          <path
            d="M168 20 C158 16 153 25 160 32"
            stroke="#2f4f3f"
            strokeWidth="0.8"
            fill="none"
          />
          <ellipse
            cx="154"
            cy="33"
            rx="9"
            ry="5"
            fill="#2f4f3f"
            transform="rotate(-22 154 33)"
          />
          <path
            d="M200 68 C210 48 222 28 206 8"
            stroke="#2f4f3f"
            strokeWidth="1.2"
            fill="none"
          />
          <ellipse
            cx="214"
            cy="18"
            rx="11"
            ry="6"
            fill="#2f4f3f"
            transform="rotate(36 214 18)"
          />
          <path
            d="M206 8 C216 3 224 10 218 20"
            stroke="#2f4f3f"
            strokeWidth="0.8"
            fill="none"
          />
          <ellipse
            cx="220"
            cy="22"
            rx="8"
            ry="4"
            fill="#2f4f3f"
            transform="rotate(20 220 22)"
          />
          <path
            d="M226 40 C234 32 238 22 230 14"
            stroke="#2f4f3f"
            strokeWidth="0.7"
            fill="none"
          />
          <ellipse
            cx="232"
            cy="14"
            rx="7"
            ry="4"
            fill="#2f4f3f"
            transform="rotate(45 232 14)"
          />
        </svg>

        {/* Shimmer top bar */}
        <div className="nb-topbar relative z-10" />

        {/* Nav */}
        <nav className="flex items-stretch justify-between h-[66px] relative z-10">
          {/* LEFT — Brand block (stays green) */}
          <button
            className="nb-brand nb-brand-btn flex items-center gap-3 px-8 border-none cursor-pointer relative overflow-hidden"
            style={{ background: "#2f4f3f" }}
            onClick={() => router.push("/")}
            aria-label="Go to home"
          >
            <div className="nb-brand-wipe" />
            <Image
              src="/logo1.png"
              alt="Aumveda Logo"
              width={34}
              height={34}
              className="nb-logo relative z-10 rounded-full"
            />
            <div className="relative z-10 text-left">
              <p
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "18px",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: "#fff",
                  lineHeight: 1.1,
                }}
              >
                AUMVEDA
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "11px",
                  letterSpacing: "0.33em",
                  color: "rgba(201,216,182,65)",
                }}
              >
                WELLNESS LLP
              </p>
            </div>
          </button>

          {/* CENTER — Nav links */}
          <ul className="hidden md:flex items-center gap-10 list-none m-0 px-8">
            {Navlinks.map((link, i) => {
              const isActive = pathname === link.path;
              return (
                <li key={i} className={`relative nb-link-${i + 1}`}>
                  <TransitionLink href={link.path}>
                    <span className="nb-link-wrap flex flex-col items-start gap-[5px] cursor-pointer px-1 py-0.5 relative group block">
                      {/* Hover pill */}
                      <span
                        className="absolute -inset-x-3 -inset-y-2 rounded-md opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-[opacity,transform] duration-250"
                        style={{ background: "rgba(47,79,63,0.05)" }}
                      />
                      <span
                        className={`nb-link-label ${isActive ? "is-active" : ""}`}
                      >
                        {link.name}
                      </span>
                      <span
                        className="nb-link-underline"
                        style={{ width: isActive ? "100%" : "0%" }}
                      />
                    </span>
                  </TransitionLink>

                  {/* Active dot */}
                  {isActive && (
                    <span
                      className="absolute -bottom-[11px] left-1/2 -translate-x-1/2 block w-1 h-1 rounded-full"
                      style={{ background: "rgba(47,79,63,0.4)" }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* RIGHT — CTA transparent */}
          <div className="nb-cta hidden md:flex items-center pr-8">
            <TransitionLink href="/about#contact">
              <span className="nb-cta-btn">
                <span className="nb-cta-label">Contact Us</span>
                <span className="nb-cta-arrow">→</span>
              </span>
            </TransitionLink>
          </div>
        </nav>
      </header>
    </>
  );
}
