import Image from "next/image";
import Link from "next/link";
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
    img: `${SITE}/img/abc.png`,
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

export default function ProjectsShowcase() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="site-container py-16 sm:py-20 lg:py-28"
    >
      <Reveal>
        <div className="max-w-3xl">
        
          <h2
            id="projects-heading"
            className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
          >
            Dream Living Spaces{" "}
            <span className="text-brand">Setting New Standards</span>
          </h2>
        </div>
      </Reveal>

      {/* Staggered two-column spread - every other card drops down a row */}
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:gap-x-12 lg:gap-y-16">
        {PROJECTS.map((project, index) => (
          <Reveal
            key={project.name}
            delay={(index % 2) * 100}
            className={index % 2 === 1 ? "sm:mt-16" : ""}
          >
            <article className="group h-full">
              <Link
                href={project.href}
                className="flex h-full flex-col focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src={project.img}
                    alt={project.imgAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-0 rounded-r-full  bg-brand px-3.5 py-1.5 text-[11px] font-bold tracking-widest text-shadow-espresso uppercase shadow-sm">
                    {project.location}
                  </span>
                </div>

                <div className="mt-5 flex grow flex-col">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-espresso sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug font-medium text-brand italic">
                    {project.tagline}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm leading-relaxed text-black/60"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-espresso/40"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-espresso uppercase transition-colors duration-200 group-hover:text-brand">
                    Discover More
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
