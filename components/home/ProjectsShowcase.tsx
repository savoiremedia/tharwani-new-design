"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const SITE = "https://www.tharwaniinfrastructures.com";

type HomeProject = {
  name: string;
  location: string;
  tagline: string;
  features: string[];
  img: string;
  imgAlt: string;
  href: string;
};

/** Same seven projects, same order as the original home page */
const PROJECTS: HomeProject[] = [
  {
    name: "Vedant Mayfair",
    location: "Hill Road, Kalyan",
    tagline: "Inspired by Eminence, Crafted Beyond Luxury",
    features: [
      "Futuristic elevation of a 39-storey tower, 2 flats per floor",
      "4 & 5 BHK deck residences with 12-ft floor-to-floor height",
      "Recreational indulgences on the 6th & 36th floors",
      "180° view for every homeowner",
    ],
    img: `${SITE}/img/m4.jpeg`,
    imgAlt: "Vedant Mayfair 39-storey tower elevation at Hill Road, Kalyan",
    href: "/contact-us",
  },
  {
    name: "Vedant Connect",
    location: "Prem Auto Circle, Kalyan",
    tagline: "Kalyan's First Emirates-Influenced Integrated Business Park",
    features: [
      "G+23 storey commercial integrated business park",
      "2 basement floors with puzzle parking; ground floor showrooms",
      "10 minutes from Kalyan Railway Station (2.8 kms)",
      "Office spaces from 450 sq.ft. to 1551 sq.ft.",
    ],
    img: `${SITE}/image/project-gallery/27.webp`,
    imgAlt: "Vedant Connect blue glass commercial tower at Prem Auto, Kalyan",
    href: "/ongoing-projects",
  },
  {
    name: "Vedant Empire",
    location: "Khadakpada, Kalyan",
    tagline: "Kalyan's First French Panache Living",
    features: [
      "2 – 38 storey residential cum commercial towers",
      "G+3 fully commercial tower with boutiques & banquet halls",
      "2 & 3 BHK super luxury homes in Kalyan's most prestigious enclave",
      "Dedicated restaurant spaces of 2,700 – 5,000 sq. ft.",
    ],
    img: `${SITE}/image/project-gallery/ep-1.webp`,
    imgAlt: "Vedant Empire French monumental facade with statue fountain, Kalyan",
    href: "/ongoing-projects",
  },
  {
    name: "Vedant Palacia",
    location: "Godrej Hill, Khadakpada, Kalyan",
    tagline: "Kalyan's Roman Grace, Glory & Grandeur",
    features: [
      "First 3 – 36 storey skyline of Kalyan",
      "2 & 3 BHK sample flat ready",
      "3-level state-of-the-art club house",
      "Next to DMart Kalyan & opposite Vibgyor School",
    ],
    img: `${SITE}/image/project-gallery/vp-1.webp`,
    imgAlt: "Vedant Palacia twin 36-storey towers, Khadakpada Kalyan",
    href: "/ongoing-projects",
  },
  {
    name: "Vedant Nakshatra",
    location: "Church Road, Badlapur West",
    tagline: "Badlapur's Abode of Royalty & Opulence",
    features: [
      "Massive 17-storey towers - Julius & Kasper",
      "1 & 2 BHK homes, just 1 km from Badlapur Station",
      "Don Bosco School within the compound",
      "Air-conditioned club house & 40+ ready-to-use amenities",
    ],
    img: `${SITE}/image/project-gallery/vn-1.webp`,
    imgAlt: "Vedant Nakshatra towers with domed clubhouse at Badlapur West",
    href: "/ongoing-projects",
  },
  {
    name: "Vedant Imperial",
    location: "Hendre Pada, Badlapur",
    tagline: "Lavish Homes, Comfort & Community",
    features: [
      "Built with a theme of royalty for a life of luxury",
      "Comfort and community at the heart of the vision",
      "Near Bharat College, Badlapur",
      "Thoughtfully designed residential towers",
    ],
    img: `${SITE}/image/project-gallery/vi-1.webp`,
    imgAlt: "Vedant Imperial residential tower balconies, Badlapur",
    href: "/ongoing-projects",
  },
  {
    name: "Vedant Millenia",
    location: "Titwala East",
    tagline: "The Rock Pool with Dome in Titwala",
    features: [
      "22-acre luxurious township of 1 & 2 BHK riverview homes",
      "Massive 25-storey towers with a 20,000+ sq.ft. club house",
      "Vast verdant gardens with 30+ amenities",
      "2 minutes from the majestic Mahaganpati Mandir",
    ],
    img: `${SITE}/image/project-gallery/vm-1.webp`,
    imgAlt: "Vedant Millenia 25-storey township towers at Titwala East",
    href: "/ongoing-projects",
  },
];

/* Touch-only devices: first tap reveals the details, second tap follows the
   link. Desktop keeps plain hover + keyboard focus behaviour. */
const HOVER_NONE_QUERY = "(hover: none)";

function subscribeHoverNone(callback: () => void) {
  const mq = window.matchMedia(HOVER_NONE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getHoverNoneSnapshot() {
  return window.matchMedia(HOVER_NONE_QUERY).matches;
}

function getHoverNoneServerSnapshot() {
  return false;
}

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();

  const hoverNone = useSyncExternalStore(
    subscribeHoverNone,
    getHoverNoneSnapshot,
    getHoverNoneServerSnapshot,
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Inertia spring softens wheel ticks & trackpad steps into velvety horizontal glide
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
    restDelta: 0.0005,
  });
  const activeProgress = reducedMotion ? scrollYProgress : smoothProgress;

  // Track is N full-screen slides wide; shifting it by (N-1)/N of its own
  // width lands exactly on the last slide - resolution independent.
  const trackShift = `-${((PROJECTS.length - 1) / PROJECTS.length) * 100}%`;
  const x = useTransform(activeProgress, [0, 1], ["0%", trackShift]);

  useMotionValueEvent(activeProgress, "change", (value) => {
    const index = Math.round(value * (PROJECTS.length - 1));
    setCurrent(Math.max(0, Math.min(PROJECTS.length - 1, index)));
  });

  return (
    <section aria-labelledby="projects-heading">
      {/* Heading stays in the normal container flow */}
      <div className="site-container pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-28">
        <Reveal>
          <div className="max-w-3xl">
            <h2
              id="projects-heading"
              className="text-4xl leading-[1.05] font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
            >
              Dream Living Spaces{" "}
              <span className="text-brand">Setting New Standards</span>
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Full-bleed horizontal gallery: vertical scroll drives horizontal motion */}
      <div ref={sectionRef} className="relative h-[600svh]">
        <div className="sticky top-0 h-svh overflow-hidden bg-neutral-950">
          {/* w-max: track must be as wide as its slides (700vw) or the
              percentage x shift below resolves against 100vw only. */}
          <motion.div
            style={{ x }}
            className="flex h-full w-max will-change-transform"
          >
            {PROJECTS.map((project, index) => {
              const isOpen = revealed === index;

              return (
                <article
                  key={project.name}
                  className="group relative h-full w-screen shrink-0 overflow-hidden bg-neutral-950"
                >
                  <Image
                    src={project.img}
                    alt={project.imgAlt}
                    fill
                    sizes="100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />

                  {/* Legibility scrim for the overlay */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/60"
                  />

                  {/* Stretched link: whole card is the hit target */}
                  <Link
                    href={project.href}
                    aria-label={`Explore ${project.name}`}
                    onClick={(event) => {
                      if (hoverNone && revealed !== index) {
                        event.preventDefault();
                        setRevealed(index);
                      }
                    }}
                    className="absolute inset-0 z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white focus-visible:outline-none"
                  />

                  {/* Details: rise in on hover / touch / keyboard focus */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 transition-all duration-500 ease-out sm:p-10 lg:p-14 ${
                      isOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    } group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100`}
                  >
                    <span className="inline-flex rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-bold tracking-widest text-white uppercase shadow-sm">
                      {project.location}
                    </span>
                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm italic text-white/85 sm:text-base">
                      {project.tagline}
                    </p>
                    <ul className="mt-4 hidden max-w-3xl gap-x-8 gap-y-1.5 sm:grid sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-3 text-sm leading-snug text-white/75"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-white uppercase">
                      Discover More
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              );
            })}
          </motion.div>

          {/* Slide counter + progress rail */}
          <div className="pointer-events-none absolute right-5 bottom-5 z-30 flex items-center gap-3 sm:right-8 sm:bottom-8">
            <span className="text-xs font-bold tracking-[0.2em] text-white tabular-nums">
              {String(current + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-14 bg-white/30 sm:w-20">
              <motion.span
                style={{ scaleX: activeProgress }}
                className="block h-full origin-left bg-white will-change-transform"
              />
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-white/50 tabular-nums">
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
