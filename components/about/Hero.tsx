import Image from "next/image";
import Link from "next/link";
import ProjectCarousel from "./ProjectCarousel";
import { hero, heroSubtext } from "./data";

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden">
      <Image
        src={hero.bg.src}
        alt={hero.bg.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/70" />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-5 pt-24 pb-8 text-center sm:px-6 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12">
          <h1 className=" text-3xl leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
            Tharwani Infrastructures
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base">
            {heroSubtext}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
            <Link
              href="/our-projects"
              className="rounded-full bg-brand  px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-espresso sm:px-7 sm:py-3"
            >
              Our Projects
            </Link>
            <Link
              href="/awards"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 sm:px-7 sm:py-3"
            >
              Awards &amp; Events
            </Link>
          </div>
        </div>

        <ProjectCarousel />
      </div>
    </section>
  );
}
