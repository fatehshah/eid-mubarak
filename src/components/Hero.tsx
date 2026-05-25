import { useMemo } from "react";

const TAKBEER_ITEMS = [
  "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
  "✦  Eid ul-Adha Mubarak  ✦",
  "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ  ✦  Yawm an-Nahr  ✦  10 Dhul-Hijjah",
  "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
  "✦  Eid ul-Adha Mubarak  ✦",
  "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ  ✦  Yawm an-Nahr  ✦  10 Dhul-Hijjah",
];

const FIREFLIES = [
  { left: "8%",  top: "68%", delay: "0s",    dur: "7s"  },
  { left: "14%", top: "74%", delay: "-2.5s", dur: "9s"  },
  { left: "22%", top: "62%", delay: "-4s",   dur: "6.5s"},
  { left: "38%", top: "72%", delay: "-1.5s", dur: "8s"  },
  { left: "52%", top: "66%", delay: "-3.2s", dur: "7.5s"},
  { left: "68%", top: "71%", delay: "-0.8s", dur: "9.5s"},
  { left: "79%", top: "65%", delay: "-5s",   dur: "7s"  },
  { left: "88%", top: "73%", delay: "-2s",   dur: "8.5s"},
  { left: "93%", top: "60%", delay: "-3.8s", dur: "6s"  },
  { left: "30%", top: "58%", delay: "-6s",   dur: "10s" },
];

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${5 + ((i * 19) % 90)}%`,
  top:  `${10 + ((i * 13) % 70)}%`,
  delay: `${(i % 8) * 0.85}s`,
  dur:   `${9 + (i % 6) * 1.4}s`,
}));

interface HeroProps {
  onOpenMessage: () => void;
}

export function Hero({ onOpenMessage }: HeroProps) {
  const particles = useMemo(() => PARTICLES, []);
  const fireflies = useMemo(() => FIREFLIES, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden select-none">

      {/* ── Background ──────────────────── */}
      <div className="hero-bg" />
      <div className="stars-layer" />
      <div className="hero-overlay-1" />
      <div className="hero-overlay-2" />
      <div className="hero-vignette" />
      <div className="moon-glow" />
      <div className="river-sheen" />

      {/* ── Clouds ──────────────────────── */}
      <div className="cloud-wrap">
        <div className="cloud cloud-a" style={{ left: "-30vw" }} />
        <div className="cloud cloud-b" style={{ left: "-20vw" }} />
        <div className="cloud cloud-c" style={{ left: "-45vw" }} />
      </div>

      {/* ── Fireflies ───────────────────── */}
      {fireflies.map((f, i) => (
        <div key={i} className="firefly" style={{ left: f.left, top: f.top, animationDelay: f.delay, animationDuration: f.dur }} />
      ))}

      {/* ── Particles ───────────────────── */}
      {particles.map((p, i) => (
        <div key={i} className="particle" style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.dur }} />
      ))}

      {/* ── Lanterns ────────────────────── */}
      <Lantern side="left" />
      <Lantern side="right" delay="-2.2s" />

      {/* ── Header ──────────────────────── */}
      <header className="relative z-30 flex justify-center pt-8 px-4 md:pt-12 enter enter-d1">
        <div className="header-pill">
          <div className="header-icon-ring">
            <svg width="22" height="22" viewBox="0 0 36 36" fill="none">
              <defs>
                <mask id="hm">
                  <rect width="36" height="36" fill="black"/>
                  <circle cx="16" cy="18" r="13" fill="white"/>
                  <circle cx="22" cy="14" r="11" fill="black"/>
                </mask>
              </defs>
              <circle cx="16" cy="18" r="13" fill="#f0e0a0" mask="url(#hm)"/>
              <path d="M27 11 L28.5 15.5 L33 15.5 L29.5 18.2 L31 22.5 L27 19.5 L23 22.5 L24.5 18.2 L21 15.5 L25.5 15.5 Z" fill="#f0e0a0"/>
            </svg>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-cinzel text-base font-semibold tracking-wide text-amber-50 md:text-lg">
              Eid-ul-Adha Mubarak
            </span>
            <span className="font-cinzel text-[10px] tracking-[0.42em] text-amber-200/75 uppercase">
              Junior
            </span>
          </div>
        </div>
      </header>

      {/* ── Takbeer Ticker ──────────────── */}
      <div className="ticker-wrap relative z-20 py-3 mt-5 enter enter-d2">
        <div className="ticker-track">
          {TAKBEER_ITEMS.map((t, i) => (
            <span key={i} className="font-amiri text-amber-200/80 text-base md:text-lg tracking-wide">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Main Hero Card ──────────────── */}
      <div className="relative z-20 flex min-h-[calc(100vh-180px)] items-center justify-center px-4 pb-8 md:px-10">
        <div className="hero-card w-full max-w-lg enter enter-d3">
          <div className="hero-card-pattern" />

          {/* Badge */}
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-300/10 px-4 py-1.5 font-cinzel text-[10px] tracking-[0.35em] text-amber-200/90 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,1)]" />
              10 Dhul-Hijjah · Day of Sacrifice
            </span>
          </div>

          {/* Arabic Title */}
          <div className="text-center mb-1 enter enter-d3">
            <div
              className="arabic-verse text-5xl font-bold text-amber-100 md:text-6xl"
              style={{ textShadow: "0 0 40px rgba(200,165,60,0.35), 0 4px 20px rgba(0,0,0,0.5)" }}
            >
              عيد الأضحى مبارك
            </div>
          </div>

          {/* English Title */}
          <div className="text-center mt-3 enter enter-d4">
            <h1 className="font-cinzel text-2xl font-semibold text-white tracking-wide md:text-3xl">
              Eid-ul-Adha Mubarak
            </h1>
            <p className="font-cormorant mt-2 text-lg italic text-amber-200/75 md:text-xl">
              The Day of Qurbani — sacrifice, devotion &amp; divine love
            </p>
          </div>

          {/* Divider */}
          <div className="gold-line my-5 enter enter-d4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(200,165,60,0.7)">
              <path d="M12 2L15 9L22 9L16.5 13.5L18.5 20.5L12 16L5.5 20.5L7.5 13.5L2 9L9 9Z"/>
            </svg>
          </div>

          {/* Verse */}
          <div className="verse-box enter enter-d4">
            <div className="arabic-verse text-2xl text-amber-200 md:text-3xl">
              فَصَلِّ لِرَبِّكَ وَٱنْحَرْ
            </div>
            <p className="font-cormorant mt-3 text-lg italic text-slate-300/90 text-center">
              "So pray to your Lord and sacrifice to Him alone."
            </p>
            <p className="mt-2 text-center font-cinzel text-[10px] tracking-[0.3em] text-amber-400/60 uppercase">
              Surah Al-Kawthar · 108:2
            </p>
          </div>

          {/* Soft tagline */}
          <p className="font-cormorant mt-5 text-center text-base italic text-slate-300/60 md:text-lg enter enter-d5">
            "Some blessings are felt before they are spoken."
          </p>

          {/* CTA */}
          <div className="mt-6 flex justify-center enter enter-d5">
            <div className="relative">
              <span className="pulse-ring" />
              <button onClick={onOpenMessage} className="cta-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Open Your Eid Letter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll hint ─────────────────── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 enter enter-d5">
        <span className="font-cinzel text-[9px] tracking-[0.4em] text-amber-200/40 uppercase">Scroll</span>
        <div className="scroll-dot w-px h-7 bg-gradient-to-b from-amber-400/60 to-transparent rounded-full" />
      </div>
    </section>
  );
}

function Lantern({ side, delay }: { side: "left" | "right"; delay?: string }) {
  const id = side;
  return (
    <div className={`lantern-wrap ${side}`} style={{ animationDelay: delay }}>
      <div className="mx-auto w-px h-24 bg-gradient-to-b from-transparent via-amber-300/40 to-amber-900/50" />
      <div className="lantern-sway" style={{ animationDelay: delay }}>
        <svg width="56" height="84" viewBox="0 0 56 84" className="overflow-visible">
          <defs>
            <linearGradient id={`lg-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe8b0" stopOpacity="0.92"/>
              <stop offset="100%" stopColor="#c07020" stopOpacity="0.90"/>
            </linearGradient>
            <linearGradient id={`mg-${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5d070"/>
              <stop offset="50%" stopColor="#a06820"/>
              <stop offset="100%" stopColor="#3a1a06"/>
            </linearGradient>
            <filter id={`glow-${id}`}>
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {/* Cap */}
          <path d="M22 0 H34 L37 7 H19 Z" fill={`url(#mg-${id})`}/>
          {/* Body */}
          <path d="M28 7 C42 15 48 28 46 48 C43 63 37 71 28 77 C19 71 13 63 10 48 C8 28 14 15 28 7 Z"
            fill={`url(#lg-${id})`} stroke={`url(#mg-${id})`} strokeWidth="1.8" className="lantern-flame"/>
          {/* Inner glow */}
          <ellipse cx="28" cy="42" rx="10" ry="18" fill="#fff8d0" opacity="0.82" filter={`url(#glow-${id})`} className="lantern-flame"/>
          {/* Ribs */}
          <path d="M15 22 C22 26 34 26 41 22 M12 46 C20 42 36 42 44 46" stroke={`url(#mg-${id})`} strokeWidth="1.4" fill="none"/>
          {/* Base */}
          <path d="M20 77 H36 L33 83 H23 Z" fill={`url(#mg-${id})`}/>
          {/* Tassel */}
          <line x1="26" y1="83" x2="25" y2="92" stroke={`url(#mg-${id})`} strokeWidth="1.2"/>
          <line x1="28" y1="83" x2="28" y2="93" stroke={`url(#mg-${id})`} strokeWidth="1.2"/>
          <line x1="30" y1="83" x2="31" y2="92" stroke={`url(#mg-${id})`} strokeWidth="1.2"/>
        </svg>
        {/* Ambient glow under lantern */}
        <div className="mx-auto -mt-1 w-16 h-16 rounded-full blur-2xl" style={{ background: "rgba(255,180,60,0.18)" }}/>
      </div>
    </div>
  );
}
