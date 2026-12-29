"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";

type Inspiration = {
  quote: string;
  discipline: string;
};

/** Architectural signatures from the home page's inspiration showcase */
const INSPIRATIONS: Inspiration[] = [
  {
    quote: "Inspired by eminence, crafted beyond luxury.",
    discipline: "Elevated Living",
  },
  {
    quote: "An Emirates-influenced integrated business park.",
    discipline: "Commercial Landmark",
  },
  {
    quote: "A remarkable French monumental appearance.",
    discipline: "Classical Facade",
  },
  {
    quote: "Roman architecture symbolizing grandeur & power.",
    discipline: "Heritage Form",
  },
  {
    quote: "Roman grandeur reimagined with a classic vision.",
    discipline: "Timeless Scale",
  },
  {
    quote: "Craftsmanship built for extravagance & comfort.",
    discipline: "Bespoke Interiors",
  },
  {
    quote: "Badlapur's abode of royalty & opulence.",
    discipline: "Regal Living",
  },
  {
    quote: "The rock pool with an architectural dome in Titwala.",
    discipline: "Resort Amenities",
  },
  {
    quote: "Tube-shaped club bliss designed for Titwala.",
    discipline: "Signature Club",
  },
];

type StatItem = {
  value: number;
  unit?: string;
  label: string;
  detail: string;
  format?: boolean;
};

const HERO_STATS: StatItem[] = [
  {
    value: 28,
    label: "Years of Experience",
    detail: "Three decades shaping skylines across the MMR",
  },
  {
    value: 8000,
    label: "Happy Families",
    detail: "Trust earned through timely, enduring homes",
    format: true,
  },
];

const SUPPORT_STATS: StatItem[] = [
  {
    value: 55,
    unit: "Lac",
    label: "SqFt Area Developed",
    detail: "Completed residential & commercial landmarks",
  },
  {
    value: 30,
    unit: "Lac",
    label: "SqFt Under Development",
    detail: "Active towers rising in Kalyan, Badlapur & Titwala",
  },
  {
    value: 2500,
    label: "Flats Under Development",
    detail: "New residences crafted for modern living",
    format: true,
  },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const CYCLE_MS = 2000;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/** Counts 0 → target once the ledger scrolls into view; renders the final
 *  value immediately for SSR and reduced-motion users. */
function useCountUp(target: number, active: boolean, reduced: boolean) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!active || reduced) return;
    let raf = 0;
    const start = performance.now();
    const duration = 500;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, reduced]);

  return display;
}

function StatNumber({
  stat,
  active,
  reduced,
  className,
}: {
  stat: StatItem;
  active: boolean;
  reduced: boolean;
  className: string;
}) {
  const raw = useCountUp(stat.value, active, reduced);
  const formatted = stat.format ? raw.toLocaleString("en-IN") : String(raw);

  return (
    <p
      className={`font-display font-medium tracking-[-0.03em] text-[#faf5f6] tabular-nums ${className}`}
    >
      {formatted}
      {stat.unit && (
        <span className="ml-2 text-[0.38em] font-normal tracking-normal text-white/60">
          {stat.unit}
        </span>
      )}
      <span className="ml-0.5 text-[0.72em] font-normal text-brand">+</span>
    </p>
  );
}

export default function InspirationStats() {
  const [statsActive, setStatsActive] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ledgerRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  // Trigger number count-up when ledger enters viewport
  useEffect(() => {
    const el = ledgerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle auto-rotation of architectural signatures (pauses on hover/focus)
  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % INSPIRATIONS.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const activeQuote = INSPIRATIONS[quoteIndex];

  const stepQuote = (dir: -1 | 1) => {
    setQuoteIndex(
      (i) => (i + dir + INSPIRATIONS.length) % INSPIRATIONS.length,
    );
  };

  return (
    <section
      aria-labelledby="inspiration-heading"
      className="relative overflow-hidden bg-[#120b0d] text-[#faf5f6]"
    >
   

      <div className="site-container relative py-20 sm:py-24 lg:py-32">
      
        <div
          className="grid gap-12 pb-16 sm:pb-20 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-24"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Left column - section identity & controls */}
          <Reveal className="lg:col-span-5">
          
            <h2
              id="inspiration-heading"
              className=" font-display text-3xl font-medium tracking-tight text-white md:text-4xl xl:text-5xl"
            >
              Our Inspiration
            </h2>
            <p className="mt-4  text-sm md:text-lg leading-relaxed text-white/55">
              Every Tharwani address draws from timeless global architecture -
              adapted with precision for the way families live today.
            </p>

         
          </Reveal>

          {/* Right column - monumental quote stage & chapter selector */}
          <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-12">
            <div className="min-h-[10.5rem] sm:min-h-[11.5rem] lg:min-h-[13rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p className="text-[11px] font-medium tracking-[0.24em] text-white/45 uppercase">
                    {activeQuote.discipline}
                  </p>
                  <blockquote className="mt-5 font-display text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-balance text-white sm:text-5xl lg:text-[3.4rem]">
                    "{activeQuote.quote}"
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

         
          </div>
        </div>

        {/* -----------------------------------------------------------------
            LOWER SPREAD - Monumental Typographic Ledger
           ----------------------------------------------------------------- */}
        <div ref={ledgerRef} className="border-t border-white/10">
          {/* Primary duo - monumental figures */}
          <div className="grid border-b border-white/10 md:grid-cols-2">
            {HERO_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 90}
                className={[
                  "group relative py-12 transition-colors duration-300 hover:bg-white/[0.02] sm:py-16",
                  idx === 1
                    ? "border-t border-white/10 md:border-t-0 md:border-l md:pl-12 lg:pl-16"
                    : "md:pr-12 lg:pr-16",
                ].join(" ")}
              >
                {/* Hover top rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                />
                <StatNumber
                  stat={stat}
                  active={statsActive}
                  reduced={reducedMotion}
                  className="text-7xl leading-[0.88] sm:text-8xl lg:text-[7.25rem]"
                />
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-xs font-semibold tracking-[0.22em] text-white uppercase">
                    {stat.label}
                  </p>
                  <p className="text-xs text-white/45">{stat.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Supporting trio - razor-sharp 3-column ledger */}
          <div className="grid sm:grid-cols-3">
            {SUPPORT_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={140 + idx * 80}
                className={[
                  "group relative py-10 transition-colors duration-300 hover:bg-white/[0.02] sm:py-12",
                  idx > 0
                    ? "border-t border-white/10 sm:border-t-0 sm:border-l sm:pl-8 lg:pl-12"
                    : "sm:pr-8 lg:pr-12",
                  idx === 1 ? "sm:pr-8 lg:pr-12" : "",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                />
                <StatNumber
                  stat={stat}
                  active={statsActive}
                  reduced={reducedMotion}
                  className="text-5xl leading-[0.95] sm:text-5xl lg:text-6xl"
                />
                <p className="mt-5 text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                  {stat.label}
                </p>
                <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-white/45">
                  {stat.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
