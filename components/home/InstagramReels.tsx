"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Reveal from "@/components/Reveal";
import Link from "next/link";

// Brand icon as inline SVG — lucide-react no longer ships brand logos
// (same glyph as Footer's ICON_PATHS.instagram)
const INSTAGRAM_PATH =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z";

function InstagramGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={INSTAGRAM_PATH} />
    </svg>
  );
}
const SITE = "https://www.tharwaniinfrastructures.com";
const PROFILE = "https://www.instagram.com/tharwani.infra";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const REELS = [
  { src: `${SITE}/img/reel1.mp4`, label: "Project walkthrough reel" },
  { src: `${SITE}/img/reel2.mp4`, label: "Construction update reel" },
  { src: `${SITE}/img/reel3.mp4`, label: "Lifestyle at Tharwani reel" },
];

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

/** Attaches the video source only when it approaches the viewport, and
 *  pauses it again once scrolled away — the three reels total ~57 MB. */
function Reel({
  reel,
  index,
  allowAutoplay,
}: {
  reel: (typeof REELS)[number];
  index: number;
  allowAutoplay: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setNear(entries[0].isIntersecting),
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (near && allowAutoplay) video.play().catch(() => {});
    else video.pause();
  }, [near, allowAutoplay]);

  return (
    <Reveal
      delay={index * 90}
      className="w-[78vw] shrink-0 snap-start sm:w-auto"
    >
      <Link
        href={PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${reel.label} — opens Instagram`}
        className="group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-black focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
      >
        <video
          ref={ref}
          src={near ? reel.src : undefined}
          muted
          loop
          playsInline
          autoPlay={allowAutoplay}
          controls={!allowAutoplay}
          preload={near ? "auto" : "none"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <InstagramGlyph className="h-4 w-4" />
        </span>
      </Link>
    </Reveal>
  );
}

export default function InstagramReels() {
  // Autoplay muted loops only when the visitor hasn't asked for reduced motion
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const allowAutoplay = !reducedMotion;

  return (
    <section
      aria-labelledby="instagram-heading"
      className="bg-cream py-16 sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
            
              <h2
                id="instagram-heading"
                className="mt-4 text-4xl font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
              >
                Instagram Gallery
              </h2>
            </div>
            <Link
              href={PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-espresso px-6 py-3 text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors duration-200 hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              <InstagramGlyph className="h-4 w-4" />
              Follow @tharwani.infra
            </Link>
          </div>
        </Reveal>

        {/* Horizontal snap row on mobile, 3-up grid on sm+ */}
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:gap-6">
          {REELS.map((reel, index) => (
            <Reel
              key={reel.src}
              reel={reel}
              index={index}
              allowAutoplay={allowAutoplay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
