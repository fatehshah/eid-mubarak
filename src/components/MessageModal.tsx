import { useEffect, useState } from "react";

interface Props { show: boolean; onClose: () => void; }

export function MessageModal({ show, onClose }: Props) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (show) {
      window.addEventListener("keydown", fn);
      document.body.style.overflow = "hidden";
      // tiny delay then "open" the letter
      setOpened(false);
      const t = setTimeout(() => setOpened(true), 350);
      return () => { clearTimeout(t); window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
    }
    return () => { window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      className="modal-bg fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 md:p-6"
      style={{ background: "rgba(2,8,17,0.88)", backdropFilter: "blur(16px)" }}
      onClick={onClose}
    >
      {/* Floating golden particles inside modal */}
      <div className="pointer-events-none fixed inset-0 z-[51]">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${10 + ((i * 23) % 80)}%`,
              top: `${15 + ((i * 17) % 70)}%`,
              animationDelay: `${(i % 5) * 0.7}s`,
              animationDuration: `${10 + (i % 4) * 1.5}s`,
            }}
          />
        ))}
      </div>

      <div
        className={`modal-card relative z-[52] my-4 w-full max-w-xl ${opened ? "letter-open" : "letter-closed"}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Layered backgrounds */}
        <div className="modal-pattern" />
        <div className="modal-paper-grain" />

        {/* Corner ornaments */}
        <CornerSVG cls="tl" />
        <CornerSVG cls="tr" />
        <CornerSVG cls="bl" />
        <CornerSVG cls="br" />

        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-amber-300/15 bg-white/5 text-amber-100/70 backdrop-blur-md transition-all hover:scale-110 hover:bg-white/12 hover:text-amber-100"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* ═══════════ TOP BANNER ═══════════ */}
        <div className="relative z-10 px-7 pt-9 pb-5 md:px-12 md:pt-12">
          {/* Mini badge */}
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-cinzel text-[9px] tracking-[0.42em] text-amber-200/85 uppercase">
              <Star size={9} />
              A Personal Letter
              <Star size={9} />
            </span>
          </div>

          {/* Bismillah */}
          <p className="text-center font-amiri text-lg text-amber-200/75 md:text-xl" dir="rtl">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </p>

          {/* Crescent with rays */}
          <div className="mt-5 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 -m-3 rounded-full bg-amber-300/15 blur-2xl" />
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="relative">
                <defs>
                  <mask id="modal-moon-mask">
                    <rect width="56" height="56" fill="black" />
                    <circle cx="25" cy="28" r="18" fill="white" />
                    <circle cx="32" cy="23" r="16" fill="black" />
                  </mask>
                  <linearGradient id="moon-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f4d77a" />
                    <stop offset="100%" stopColor="#c08e2a" />
                  </linearGradient>
                </defs>
                <circle cx="25" cy="28" r="18" fill="url(#moon-grad)" mask="url(#modal-moon-mask)" />
                <path d="M43 14 L44.6 18.6 L49.5 18.6 L45.5 21.4 L47.2 26 L43 23.2 L38.8 26 L40.5 21.4 L36.5 18.6 L41.4 18.6 Z" fill="#f4d77a" />
              </svg>
            </div>
          </div>

          {/* Eid title */}
          <div
            className="mt-5 text-center font-amiri text-4xl font-bold text-amber-100 md:text-5xl"
            style={{ direction: "rtl", textShadow: "0 0 35px rgba(200,165,60,0.35), 0 2px 8px rgba(0,0,0,0.5)" }}
          >
            عيد الأضحى مبارك
          </div>

          <div className="mt-2 text-center font-cinzel text-sm font-semibold tracking-[0.32em] text-amber-200/75 uppercase md:text-base">
            Eid-ul-Adha Mubarak
          </div>

          {/* Date / context */}
          <div className="mt-3 text-center font-cormorant italic text-sm text-amber-100/55 md:text-base">
            On the blessed day of Qurbani
          </div>
        </div>

        {/* Decorative divider */}
        <FancyDivider />

        {/* ═══════════ THE LETTER ═══════════ */}
        <div className="relative z-10 px-7 md:px-12">
          {/* Opening line - elegant calligraphy style */}
          <p className="font-cormorant text-center text-2xl italic text-amber-100/85 md:text-3xl leading-snug"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}>
            "Some names visit the heart
            <br />
            before they reach the lips."
          </p>

          {/* Body paragraphs */}
          <div className="mt-7 space-y-5">
            <p className="font-cormorant text-lg leading-9 text-slate-200/90 md:text-xl text-center">
              In the quiet beauty of this Eid morning, among all the duas being whispered, your name found its way into mine — gently, the way blessings always do.
            </p>

            <p className="font-cormorant text-lg leading-9 text-slate-200/90 md:text-xl text-center">
              Allah ﷻ honors His servants with many gifts — kind words, peaceful homes, and certain people whose presence feels like rahmah quietly walking into a room.
            </p>

            <p className="font-cormorant text-lg leading-9 text-slate-200/90 md:text-xl text-center">
              I pray Allah keeps you in His protection, fills your home with barakah, lifts every worry from your heart, and answers every dua you have not yet spoken aloud.
            </p>
          </div>
        </div>

        {/* Quranic touch */}
        <div className="relative z-10 mx-7 mt-8 md:mx-12">
          <div className="rounded-2xl border border-amber-400/15 bg-gradient-to-br from-amber-500/8 via-transparent to-amber-500/4 px-5 py-5 text-center md:px-8 md:py-6">
            <p className="font-amiri text-2xl text-amber-200/90 leading-relaxed md:text-3xl" dir="rtl">
              وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ
            </p>
            <p className="font-cormorant mt-3 text-base italic text-amber-100/75 md:text-lg">
              "And that man shall have nothing but what he strives for."
            </p>
            <p className="mt-2 font-cinzel text-[9px] tracking-[0.32em] text-amber-300/60 uppercase">
              Surah An-Najm · 53 : 39
            </p>
          </div>
        </div>

        {/* Closing line */}
        <div className="relative z-10 mt-7 px-7 md:px-12">
          <p className="font-cormorant text-center text-xl italic text-amber-200/80 md:text-2xl leading-snug">
            "If hearts could speak this Eid,
            <br />
            mine would simply pray for yours."
          </p>
        </div>

        {/* Dua tile */}
        <div className="relative z-10 mx-7 mt-6 md:mx-12">
          <div className="rounded-xl border border-amber-300/15 bg-black/30 px-5 py-4 text-center">
            <p className="font-amiri text-xl text-amber-200/85 md:text-2xl" dir="rtl">
              تَقَبَّلَ ٱللَّهُ مِنَّا وَمِنْكُمْ
            </p>
            <p className="font-cormorant mt-1.5 text-sm italic text-amber-100/55 md:text-base">
              May Allah accept from us and from you.
            </p>
          </div>
        </div>

        {/* Fancy divider before signature */}
        <FancyDivider />

        {/* ═══════════ SIGNATURE ═══════════ */}
        <div className="relative z-10 px-7 pb-9 md:px-12 md:pb-12">
          <div className="sig-card text-center">
            {/* Calligraphic flourish */}
            <svg className="mx-auto" width="58" height="14" viewBox="0 0 58 14" fill="none">
              <path d="M2 7 Q14 1 29 7 T56 7" stroke="#c8a53a" strokeWidth="1.2" opacity="0.55"/>
              <circle cx="29" cy="7" r="1.8" fill="#c8a53a" opacity="0.7"/>
            </svg>

            <p className="mt-3 font-cinzel text-[9px] tracking-[0.5em] text-amber-200/45 uppercase">
              Written for you, by
            </p>

            <div
              className="mt-2 font-cinzel text-4xl font-bold text-amber-100 tracking-wide md:text-5xl"
              style={{ textShadow: "0 0 22px rgba(200,165,60,0.35), 0 2px 4px rgba(0,0,0,0.5)" }}
            >
              Fateh
            </div>

            <div className="mt-1 font-cormorant text-base italic text-amber-200/55">
              ( Junior )
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-400/35" />
              <span className="font-cinzel text-[9px] tracking-[0.45em] text-amber-200/45 uppercase">
                You are in my duas
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-400/35" />
            </div>
          </div>

          {/* Closing date/seal */}
          <div className="mt-5 flex items-center justify-center gap-2 font-cinzel text-[9px] tracking-[0.32em] text-amber-300/35 uppercase">
            <span>10 Dhul-Hijjah · 1446 AH</span>
          </div>
        </div>

      </div>
    </div>
  );
}

function FancyDivider() {
  return (
    <div className="relative z-10 my-2 flex items-center justify-center gap-3 px-7 md:px-12">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/40 to-amber-400/40" />
      <Star size={10} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="rgba(200,165,60,0.7)">
        <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5Z"/>
      </svg>
      <Star size={10} />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-400/40 to-amber-400/40" />
    </div>
  );
}

function Star({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="rgba(200,165,60,0.65)">
      <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" />
    </svg>
  );
}

function CornerSVG({ cls }: { cls: string }) {
  return (
    <svg className={`corner-ornament ${cls}`} viewBox="0 0 64 64" fill="none">
      <path d="M2 32 Q2 2 32 2" stroke="#c8a53a" strokeWidth="1.4" opacity="0.55"/>
      <path d="M9 32 Q9 9 32 9" stroke="#c8a53a" strokeWidth="1" opacity="0.38"/>
      <path d="M16 32 Q16 16 32 16" stroke="#c8a53a" strokeWidth="0.8" opacity="0.25"/>
      <circle cx="20" cy="20" r="2.4" fill="#c8a53a" opacity="0.6"/>
      <path d="M28 5 L30 9 L34 9 L31 12 L33 16 L28 13.5 L24 16 L26 12 L22 9 L26 9 Z" fill="#c8a53a" opacity="0.5"/>
      <circle cx="32" cy="2" r="1.3" fill="#c8a53a" opacity="0.5"/>
    </svg>
  );
}
