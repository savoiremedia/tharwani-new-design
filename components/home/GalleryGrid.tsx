import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const SITE = "https://www.tharwaniinfrastructures.com";

const GALLERY = [
  {
    name: "Vedant Mayfair",
    img: `${SITE}/img/abc.png`,
    alt: "Vedant Mayfair tower elevation, Kalyan",
  },
  {
    name: "Vedant Connect",
    img: `${SITE}/image/project-gallery/27.webp`,
    alt: "Vedant Connect commercial tower, Kalyan",
  },
  {
    name: "Vedant Empire",
    img: `${SITE}/image/project-gallery/ep-1.webp`,
    alt: "Vedant Empire entrance facade, Kalyan",
  },
  {
    name: "Vedant Palacia",
    img: `${SITE}/image/project-gallery/vp-1.webp`,
    alt: "Vedant Palacia twin towers, Kalyan",
  },
  {
    name: "Vedant Nakshatra",
    img: `${SITE}/image/project-gallery/vn-1.webp`,
    alt: "Vedant Nakshatra towers and clubhouse, Badlapur",
  },
  {
    name: "Vedant Imperial",
    img: `${SITE}/image/project-gallery/vi-1.webp`,
    alt: "Vedant Imperial residential facade, Badlapur",
  },
  {
    name: "Vedant Millenia",
    img: `${SITE}/image/project-gallery/vm-1.webp`,
    alt: "Vedant Millenia township towers, Titwala",
  },
];

export default function GalleryGrid() {
  const [feature, ...rest] = GALLERY;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="site-container py-16 sm:py-20 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
           
            <h2
              id="gallery-heading"
              className="mt-4 text-4xl font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
            >
              From Our Gallery
            </h2>
          </div>
          <Link
            href="/our-projects"
            className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-xs font-bold tracking-[0.2em] text-espresso uppercase transition-colors duration-200 hover:border-espresso hover:bg-espresso hover:text-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
          >
            See More
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>

      {/* Broken grid: one hero tile + six small tiles + See More tile */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Reveal className="col-span-2 lg:row-span-2">
          <Tile
            item={feature}
            className="aspect-[4/3] lg:aspect-auto lg:h-[476px]"
            featured
          />
        </Reveal>

        {rest.map((item, index) => (
          <Reveal key={item.name} delay={(index % 3) * 70}>
            <Tile
              item={item}
              className="aspect-[4/3] lg:aspect-auto lg:h-[230px]"
            />
          </Reveal>
        ))}

        <Reveal delay={140} className="col-span-2 lg:col-span-2">
          <Link
            href="/our-projects"
            className="group flex aspect-[4/3] flex-col items-start justify-end rounded-2xl bg-espresso p-6 text-white transition-colors duration-300 hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none lg:aspect-auto lg:h-[230px]"
          >
            <span className="text-xs font-bold tracking-[0.25em] text-white/55 uppercase">
              15 Projects
            </span>
            <span className="mt-2 font-display text-2xl font-semibold tracking-tight">
              Explore them all
            </span>
            <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Tile({
  item,
  className = "",
  featured = false,
}: {
  item: (typeof GALLERY)[number];
  className?: string;
  featured?: boolean;
}) {
  return (
    <Link
      href="/our-projects"
      className={`group relative block overflow-hidden rounded-2xl bg-neutral-100 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none ${className}`}
    >
      <Image
        src={item.img}
        alt={item.alt}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 50vw"
            : "(max-width: 1024px) 50vw, 25vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="p-4 text-[11px] font-bold tracking-[0.2em] text-white uppercase sm:text-xs">
          {item.name}
        </span>
      </span>
    </Link>
  );
}
