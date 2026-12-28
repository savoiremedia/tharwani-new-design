"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Search, X } from "lucide-react";
import type { GalleryItem } from "./data";
import { PROJECT_LABEL } from "./data";

/**
 * Auto-moving bento gallery.
 *
 * Items are distributed round-robin across a set of columns (6 on desktop,
 * 4 on tablet, 2 on mobile). Every column is an independent vertical marquee:
 * its content is rendered twice and translated 0 → -50% on a linear loop, so
 * the seam is invisible. Odd columns run in reverse at their own speed.
 *
 * The whole grid pauses when the user hovers, holds a finger down (touch),
 * opens the lightbox, or when the section scrolls out of view.
 */

const COLUMN_COUNTS = { mobile: 2, tablet: 4, desktop: 6 } as const;

/** Per-column loop duration in seconds - varied so columns drift apart. */
const DURATIONS = [122, 154, 130, 144, 160, 118];

/** Tile aspect ratios cycled inside a column for the bento rhythm. */
const ASPECTS = ["aspect-[2/3]", "aspect-[3/4]", "aspect-[5/7]", "aspect-[3/4]"];

const SIZES = "(max-width: 767px) 50vw, (max-width: 1279px) 25vw, 17vw";

/** Muted, looping, chrome-less embed for the tile that plays inline. */
const tileEmbed = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&modestbranding=1&rel=0&disablekb=1`;

/** Full player for the lightbox. */
const lightboxEmbed = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1`;

function useColumnCount() {
  const [count, setCount] = useState<number>(COLUMN_COUNTS.desktop);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const tablet = window.matchMedia("(min-width: 768px)");
    const update = () =>
      setCount(
        desktop.matches
          ? COLUMN_COUNTS.desktop
          : tablet.matches
            ? COLUMN_COUNTS.tablet
            : COLUMN_COUNTS.mobile,
      );
    update();
    desktop.addEventListener("change", update);
    tablet.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);

  return count;
}

type TileProps = {
  item: GalleryItem;
  aspect: string;
  /** Only the first (non-duplicated) copy of a video tile gets the iframe. */
  allowEmbed: boolean;
  onOpen: () => void;
};

function Tile({ item, aspect, allowEmbed, onOpen }: TileProps) {
  const isVideo = item.type === "video";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={isVideo ? `Play video: ${item.alt}` : `View ${item.alt}`}
      className={`group relative block w-full shrink-0 overflow-hidden rounded-2xl bg-neutral-100 ${aspect}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={SIZES}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
      />
      {isVideo && allowEmbed && (
        <iframe
          src={tileEmbed(item.videoId!)}
          title={item.alt}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full border-0"
        />
      )}
      {isVideo ? (
        /* Small corner badge - the tile itself is already playing */
        <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition-transform duration-300 group-hover:scale-110">
          <Play size={15} fill="currentColor" className="ml-0.5" />
        </span>
      ) : (
        <span className="absolute right-3 bottom-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Search size={16} />
        </span>
      )}
    </button>
  );
}

export default function BentoMarquee({
  items,
  heightClass = "h-[68svh] min-h-[500px] sm:h-[74svh] lg:h-[82svh] lg:min-h-[640px]",
}: {
  items: GalleryItem[];
  heightClass?: string;
}) {
  const columnCount = useColumnCount();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);

  // Round-robin distribution: item i lives in column i % columnCount.
  const columns = useMemo(() => {
    const result: GalleryItem[][] = Array.from(
      { length: columnCount },
      () => [],
    );
    items.forEach((item, index) => {
      result[index % columnCount].push(item);
    });
    return result;
  }, [items, columnCount]);

  // Pause the loop while the section is scrolled out of view.
  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lightbox keyboard controls + scroll lock.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight")
        setLightboxIndex((index) =>
          index === null ? index : (index + 1) % items.length,
        );
      if (event.key === "ArrowLeft")
        setLightboxIndex((index) =>
          index === null ? index : (index - 1 + items.length) % items.length,
        );
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [lightboxIndex, items.length]);

  const paused = held || !inView || lightboxIndex !== null;
  const active = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div
        ref={gridRef}
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
        className={`bento-grid flex gap-3 sm:gap-4 ${heightClass} ${
          paused ? "is-paused" : ""
        }`}
      >
        {columns.map((column, columnIndex) => {
          const duplicated = [...column, ...column];
          return (
            <div key={columnIndex} className="bento-col flex-1">
              <div
                className="bento-track"
                style={{
                  animationDuration: `${DURATIONS[columnIndex % DURATIONS.length]}s`,
                  animationDirection:
                    columnIndex % 2 === 1 ? "reverse" : "normal",
                }}
              >
                {duplicated.map((item, index) => (
                  <div
                    key={`${item.src}-${item.videoId ?? ""}-${index}`}
                    className="mb-3 shrink-0 sm:mb-4"
                  >
                    <Tile
                      item={item}
                      /* Aspects must repeat within each copy (not across the
                         whole track) or the -50% loop seam would jump. */
                      aspect={ASPECTS[(index % column.length) % ASPECTS.length]}
                      allowEmbed={index < column.length}
                      onOpen={() => {
                        const original = column[index % column.length];
                        const at = items.indexOf(original);
                        if (at >= 0) setLightboxIndex(at);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-colors duration-200 hover:bg-brand hover:text-white sm:top-6 sm:right-6"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex(
                (index) =>
                  index === null
                    ? index
                    : (index - 1 + items.length) % items.length,
              );
            }}
            aria-label="Previous"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-black sm:left-6"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((index) =>
                index === null ? index : (index + 1) % items.length,
              );
            }}
            aria-label="Next"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-black sm:right-6"
          >
            <ChevronRight size={24} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-6xl"
          >
            {active.type === "video" ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={lightboxEmbed(active.videoId!)}
                  title={active.alt}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            ) : (
              <Image
                src={active.src}
                alt={active.alt}
                width={1600}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="mx-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain"
              />
            )}
            <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-white/75">
              {PROJECT_LABEL[active.project]}
              {active.type === "video" ? ` — ${active.alt}` : ""}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
