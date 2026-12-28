import Reveal from "@/components/Reveal";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const collage = [
  {
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    alt: "Team member at work",
    size: "h-36 w-20 sm:h-44 sm:w-28 lg:h-52 lg:w-36",
    grayscale: true,
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Workstation",
    size: "h-44 w-28 sm:h-56 sm:w-40 lg:h-64 lg:w-52",
    grayscale: false,
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    alt: "The team together",
    size: "h-52 w-32 sm:h-64 sm:w-44 lg:h-72 lg:w-56",
    grayscale: false,
  },
  {
    src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
    alt: "Open office",
    size: "h-44 w-28 sm:h-56 sm:w-40 lg:h-64 lg:w-52",
    grayscale: false,
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
    alt: "Team meeting",
    size: "h-36 w-20 sm:h-44 sm:w-28 lg:h-52 lg:w-36",
    grayscale: true,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=80"
          alt="Contact Hero Background"
          fill
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="site-container relative py-20 text-center lg:py-28">
        <Reveal>
          <h1 className="mx-auto max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Your Next Chapter Starts at Tharwani.
          </h1>
        </Reveal>

        <Reveal delay={150}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65">
            Design, build and deliver landmark projects across Mumbai -with a
            team that believes in growing together.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="#open-roles"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-black"
            >
              View Open Positions
             <ChevronRight />
            </Link>
            <Link
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              Join the team
            </Link>
          </div>
        </Reveal>

        <Reveal delay={450}>
          <div className="mt-14 flex items-center justify-center gap-2.5 sm:gap-4">
            {collage.map((image) => (
              <div
                key={image.src}
                className={`shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 ${image.size}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                 
                  className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-105 ${
                    image.grayscale ? "grayscale" : ""
                  }`}
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
