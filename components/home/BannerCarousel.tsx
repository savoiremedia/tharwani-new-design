"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const SITE = "https://www.tharwaniinfrastructures.com";

const SLIDES: Slide[] = [
  {
    src: `${SITE}/banner/vedant-empire-new-banner.jpg`,
    alt: "Vedant Empire - the perfect prelude to luxury residences, 38 storey towers at Khadakpada Kalyan",
    width: 1920,
    height: 800,
  },
  {
    src: `${SITE}/banner/vedant-connect-new-banner.jpg`,
    alt: "Vedant Connect - Kalyan's first integrated business park with Emirates influence architecture, offices from 355 to 1551 sqft",
    width: 3840,
    height: 1600,
  },
  {
    src: `${SITE}/img/np-july.webp`,
    alt: "Vedant Palacia - the Roman grandeur living, 2 & 3 BHK 36 storey towers at Khadakpada Kalyan, sample flat ready",
    width: 1920,
    height: 799,
  },
  {
    src: `${SITE}/banner/new-banner-big.jpg`,
    alt: "Vedant Millenia Titwala - semi-furnished home offer, 25 storey towers with 1, 2 & 3 BHK homes",
    width: 1920,
    height: 800,
  },
  {
    src: `${SITE}/banner/nakshatra-big.jpg`,
    alt: "Vedant Nakshatra Badlapur - semi-furnished home offer, 17 storey towers with 1 & 2 BHK homes",
    width: 1920,
    height: 800,
  },
  {
    src: "/banner/bluemoon-new-banner.jpg",
    alt: "Vedant Millenia Blue Moon - newly launched Phase IV tower, 16 storey 1BHK homes at Titwala East",
    width: 2560,
    height: 1067,
  },
  {
    src: `${SITE}/img/m1.jpeg`,
    alt: "Vedant Mayfair Hill Road Kalyan - inspired by eminence, crafted beyond luxury, 39 storey 4 & 5 BHK deck residences",
    width: 3840,
    height: 1600,
  },
  {
    src: `${SITE}/img/m2.jpeg`,
    alt: "Vedant Mayfair design philosophy - concept sketches of podium shaping, tower articulation and crown identity",
    width: 3840,
    height: 1600,
  },
  {
    src: `${SITE}/img/m3.jpeg`,
    alt: "Vedant Mayfair design philosophy concept board",
    width: 3840,
    height: 1600,
  },
  {
    src: `${SITE}/img/m4.jpeg`,
    alt: "Vedant Mayfair design philosophy concept board",
    width: 3840,
    height: 1600,
  },
];

// Clone last slide at index 0 and first slide at the end for a seamless infinite loop
const EXTENDED_SLIDES = [SLIDES[SLIDES.length - 1], ...SLIDES, SLIDES[0]];
const LAST_REAL_INDEX = SLIDES.length;

const INTERVAL_MS = 4500;
const TRANSITION_MS = 650;
const SWIPE_THRESHOLD_PX = 45;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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

export default function BannerCarousel() {
  // Starts at index 1 (the first real slide; index 0 is the trailing clone)
  const [trackIndex, setTrackIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const touchStartX = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);
  const safetyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeIndex =
    ((trackIndex - 1) % SLIDES.length + SLIDES.length) % SLIDES.length;

  // Re-enable CSS transitions after an instant clone-to-real snap
  useEffect(() => {
    if (isAnimating) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsAnimating(true);
        isTransitioningRef.current = false;
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isAnimating]);

  // Pause autoplay when the tab is hidden
  useEffect(() => {
    const onVisibility = () => setIsPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const clearSafetyTimeout = useCallback(() => {
    if (safetyTimeoutRef.current) {
      clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = null;
    }
  }, []);

  const snapIfClone = useCallback(
    (index: number) => {
      clearSafetyTimeout();
      if (index === 0) {
        setIsAnimating(false);
        setTrackIndex(LAST_REAL_INDEX);
        return;
      }
      if (index === SLIDES.length + 1) {
        setIsAnimating(false);
        setTrackIndex(1);
        return;
      }
      isTransitioningRef.current = false;
    },
    [clearSafetyTimeout],
  );

  const step = useCallback(
    (dir: -1 | 1, resetTimer = true) => {
      if (reducedMotion) {
        setTrackIndex((i) => {
          const next =
            ((((i - 1 + dir) % SLIDES.length) + SLIDES.length) %
              SLIDES.length) +
            1;
          return next;
        });
        if (resetTimer) setTimerKey((k) => k + 1);
        return;
      }

      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setIsAnimating(true);
      setTrackIndex((i) => {
        const next = Math.max(0, Math.min(SLIDES.length + 1, i + dir));
        clearSafetyTimeout();
        safetyTimeoutRef.current = setTimeout(() => {
          snapIfClone(next);
        }, TRANSITION_MS + 120);
        return next;
      });
      if (resetTimer) setTimerKey((k) => k + 1);
    },
    [clearSafetyTimeout, reducedMotion, snapIfClone],
  );

  const goTo = useCallback(
    (realIndex: number) => {
      if (realIndex === activeIndex) return;
      if (reducedMotion) {
        setTrackIndex(realIndex + 1);
        setTimerKey((k) => k + 1);
        return;
      }
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;
      setIsAnimating(true);
      const next = realIndex + 1;
      setTrackIndex(next);
      clearSafetyTimeout();
      safetyTimeoutRef.current = setTimeout(() => {
        snapIfClone(next);
      }, TRANSITION_MS + 120);
      setTimerKey((k) => k + 1);
    },
    [activeIndex, clearSafetyTimeout, reducedMotion, snapIfClone],
  );

  // Clean up safety timer on unmount
  useEffect(() => () => clearSafetyTimeout(), [clearSafetyTimeout]);

  // Autoplay interval - pauses on hover/focus/hidden tab & skipped for reduced motion
  useEffect(() => {
    if (reducedMotion || isPaused) return;
    const timer = setInterval(() => step(1, false), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, reducedMotion, step, timerKey]);

  const handleTransitionEnd = () => {
    snapIfClone(trackIndex);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      step(delta > 0 ? -1 : 1);
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  return (
    <section
      aria-label="Featured banners"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative mt-16 aspect-4/3 w-full overflow-hidden bg-neutral-950 outline-none sm:aspect-2/1 lg:mt-20 lg:aspect-auto lg:h-[calc(100svh-5rem)] lg:min-h-[520px] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
    >
      {/* Seamless infinite slide track */}
      <div
        className={`flex h-full will-change-transform ${
          isAnimating && !reducedMotion
            ? "transition-transform ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "transition-none"
        }`}
        style={{
          transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
          transitionDuration: isAnimating && !reducedMotion ? `${TRANSITION_MS}ms` : "0ms",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {EXTENDED_SLIDES.map((slide, i) => {
          const isClone = i === 0 || i === EXTENDED_SLIDES.length - 1;
          const isCurrent = i === trackIndex;
          const isFirstReal = i === 1;

          return (
            <div
              key={`${isClone ? "clone" : "slide"}-${i}-${slide.src}`}
              className="relative h-full w-full shrink-0 overflow-hidden bg-neutral-950"
              aria-hidden={!isCurrent || isClone}
            >
              {/* Mobile only: blurred fill so the taller container never
                  shows dead space around the uncropped banner */}
              <Image
                src={slide.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="100vw"
                loading="eager"
                draggable={false}
                className="scale-110 object-cover object-center opacity-70 blur-xl select-none sm:hidden"
              />
              {/* Full banner on mobile (contain), edge-to-cover crop on sm+ */}
              <Image
                src={slide.src}
                alt={isClone ? "" : slide.alt}
                fill
                sizes="100vw"
                loading="eager"
                preload={isFirstReal}
                fetchPriority={isFirstReal ? "high" : undefined}
                draggable={false}
                className="select-none object-contain object-center sm:object-cover"
              />
            </div>
          );
        })}
      </div>

    

      {/* Previous / Next Controls */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => step(-1)}
        className="cursor-pointer absolute left-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-brand hover:bg-brand active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-5 sm:h-11 sm:w-11 lg:left-8 lg:h-12 lg:w-12"
      >
        <ChevronLeft
          className="h-5 w-5 sm:h-6 sm:w-6"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => step(1)}
        className="cursor-pointer absolute right-2.5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-brand hover:bg-brand active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-5 sm:h-11 sm:w-11 lg:right-8 lg:h-12 lg:w-12"
      >
        <ChevronRight
          className="h-5 w-5 sm:h-6 sm:w-6"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {/* Bottom pagination dots — raised clear of the search bar overlapping
          the banner's bottom edge. */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-5 px-4 pb-12 sm:pb-16">
      

        <div
          role="tablist"
          aria-label="Banner slide navigation"
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-2.5 py-1.5 backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-2"
        >
          {SLIDES.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${i + 1} of ${SLIDES.length}`}
                onClick={() => goTo(i)}
                className={`relative h-1.5 rounded-full transition-all duration-300 before:absolute before:-inset-x-2 before:-inset-y-3 before:block before:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-2 ${
                  isActive
                    ? "w-6 bg-white sm:w-8"
                    : "w-1.5 bg-white/45 hover:bg-white/80 sm:w-2"
                }`}
              />
            );
          })}
        </div>
      </div>

   
    </section>
  );
}
