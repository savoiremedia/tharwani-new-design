import Reveal from "@/components/Reveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const IMG_BASE = "https://www.tharwaniinfrastructures.com/image/project/";

/** Floating project thumbnails around the hero (like the reference design) */
const DEFAULT_FLOATERS = [
  {
    src: `${IMG_BASE}3_web%20Banar-368%20x%20282.jpg`,
    alt: "Vedant Palacia",
    className: "top-28 left-6 h-28 w-36 lg:h-32 lg:w-44",
    rotate: "-rotate-3",
  },
  {
    src: `${IMG_BASE}18.jpg`,
    alt: "Rosalie",
    className: "bottom-16 left-16 h-24 w-32 lg:h-28 lg:w-40",
    rotate: "rotate-2",
  },
  {
    src: `${IMG_BASE}1_web%20Banar-368%20x%20282.jpg`,
    alt: "Vedant Connect",
    className: "top-24 right-8 h-32 w-40 lg:h-36 lg:w-48",
    rotate: "rotate-3",
  },
  {
    src: `${IMG_BASE}4.jpg`,
    alt: "Ritu World",
    className: "bottom-20 right-16 h-24 w-32 lg:h-28 lg:w-40",
    rotate: "-rotate-2",
  },
  {
    src: `${IMG_BASE}2_web%20Banar-368%20x%20282.jpg`,
    alt: "Vedant Palacia",
    className: "top-1/3 right-1/4 h-24 w-32 lg:h-28 lg:w-40",
    rotate: "-rotate-2",
  },
 
];

export default function PageHero({
  eyebrow,
  title,
  description,
  cta,
  background = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
  background?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={background}
          alt={`${eyebrow} background`}
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-70" />
      </div>

      {/* Floating project cards */}
      <div aria-hidden="true" className="absolute inset-0 hidden md:block">
        {DEFAULT_FLOATERS.map((f) => (
          <div
            key={f.src + f.alt}
            className={`absolute overflow-hidden rounded-2xl border-4 border-white shadow-2xl shadow-black/20 ${f.className} ${f.rotate}`}
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="200px"
              loading="lazy"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="site-container relative py-24 text-center lg:py-36">
        <Reveal>
          {eyebrow && (
            <p className="text-xs md:text-sm lg:text-base font-bold tracking-[0.25em] text-brand uppercase">
              {eyebrow}
            </p>
          )}
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tight text-brand sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white">
            {description}
          </p>
        </Reveal>

        {cta && (
          <Reveal delay={300}>
            <Link
              href={cta.href}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-brand py-2 pr-2 pl-7 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-espresso"
            >
              {cta.label}
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
