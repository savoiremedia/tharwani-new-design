"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { hero } from "./data";

/** Carousel speed in px/second */
const SPEED = 45;
/** Cards bleed this far past the bottom edge of the hero */
const BLEED = " -mb-6 sm:-mb-10 lg:-mb-14";

export default function ProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const x = useMotionValue(0);
  const [half, setHalf] = useState(0);
  const reducedMotion = useReducedMotion();

  // The track holds two identical copies; half = width of one copy,
  // so wrapping at -half gives a seamless loop.
  useEffect(() => {
    const measure = () => setHalf((trackRef.current?.scrollWidth ?? 0) / 2);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || paused.current || half <= 0) return;
    const next = x.get() - (SPEED * Math.min(delta, 64)) / 1000;
    x.set(next <= -half ? next + half : next);
  });

  const items = [...hero.slides, ...hero.slides];

  return (
    <div
      className={`relative z-10 w-full shrink-0 overflow-hidden${BLEED}`}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max gap-4 px-4 sm:gap-5"
      >
        {items.map((slide, index) => (
          <div
            key={`${slide.src}-${index}`}
            aria-hidden={index >= hero.slides.length || undefined}
            className="relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-3xl bg-white/10 shadow-2xl shadow-black/30 sm:w-44 lg:w-52"
          >
            <Image
              src={slide.src}
              alt={index >= hero.slides.length ? "" : slide.alt}
              fill
              sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 208px"
              className="object-cover"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
