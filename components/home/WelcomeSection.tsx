"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const SITE = "https://www.tharwaniinfrastructures.com";

export default function WelcomeSection() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Scrubs 0 → 1 as the image scrolls into view, and reverses 1 → 0 scrolling up
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
    restDelta: 0.0005,
  });
  const progress = reducedMotion ? scrollYProgress : smoothProgress;

  // Frame expands smoothly bigger as you scroll down (and shrinks back on scroll up)
  const frameScale = useTransform(progress, [0, 1], [0.84, 1]);
  const frameRadius = useTransform(progress, [0, 1], [28, 0]);
  // Subtle inner image zoom settles as the frame opens up
  const imgScale = useTransform(progress, [0, 1], [1.1, 1]);
  // Gentle parallax drift on the overlapping relief card
  const accentY = useTransform(progress, [0, 1], [24, -8]);

  return (
    <section
      aria-labelledby="welcome-heading"
      className="w-full overflow-x-clip py-16 sm:py-20"
    >
      <div className="space-y-10">
        {/* Text column */}
        <div className="site-container flex flex-col items-center justify-center">
          <Reveal>
            <h2
              id="welcome-heading"
              className="mt-4 text-center text-4xl leading-[1.05] font-semibold tracking-tight text-espresso text-balance sm:text-5xl lg:text-6xl"
            >
              Welcome to Tharwani Infrastructures
            </h2>
            <p className="mx-auto mt-6 max-w-4xl text-sm text-center leading-relaxed text-black/60 sm:text-base">
              For 28 years, Tharwani Infrastructures has been fulfilling dreams
              as a trusted real estate builder and developer. With 15 successful
              projects, we dedicate ourselves to delivering superior-quality
              construction and homes with exceptional architecture. Inspired by
              the grandeur of Roman architecture, we are the pioneers and
              influencers in creating spaces that resonate with the eternal
              charm of Rome.
            </p>
            <div className="flex justify-center items-center">

            <Link
              href="/about-us"
              className="group/cta mt-8 inline-flex items-center justify-center gap-5 rounded-full bg-espresso py-2 pr-3 pl-6 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Read More
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover/cta:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            </div>
          </Reveal>
        </div>

        {/* Scroll-linked expanding full-width image collage */}
        <div ref={imageWrapRef} className="relative w-full pt-2 pb-6">
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { scale: frameScale, borderRadius: frameRadius }
            }
            className="relative aspect-[16/9] w-full origin-center overflow-hidden bg-neutral-100 shadow-2xl shadow-black/10 will-change-transform"
          >
            <motion.div
              style={reducedMotion ? undefined : { scale: imgScale }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={`${SITE}/img/main.jpeg`}
                alt="Aerial view of Tharwani Infrastructures townships in the MMR"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Overlapping Roman-relief accent card */}
          <motion.div
            style={reducedMotion ? undefined : { y: accentY }}
            className="absolute right-4 -bottom-2 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl shadow-black/15 will-change-transform sm:right-6 sm:w-40 lg:w-44"
          >
            <Image
              src={`${SITE}/image/coverimageee.jpg`}
              alt="Roman relief medallion - the inspiration behind Tharwani's architecture"
              width={440}
              height={300}
              className="h-auto w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
