import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const SITE = "https://www.tharwaniinfrastructures.com";

export default function WelcomeSection() {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="site-container py-16 sm:py-20 lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Text column */}
        <div className="lg:col-span-5">
          <Reveal>
           
            <h2
              id="welcome-heading"
              className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
            >
              Welcome to Tharwani Infrastructures
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-black/60 sm:text-base">
              For 28 years, Tharwani Infrastructures has been fulfilling dreams
              as a trusted real estate builder and developer. With 15 successful
              projects, we dedicate ourselves to delivering superior-quality
              construction and homes with exceptional architecture. Inspired by
              the grandeur of Roman architecture, we are the pioneers and
              influencers in creating spaces that resonate with the eternal
              charm of Rome.
            </p>
            <Link
              href="/about-us"
              className="group/cta mt-8 inline-flex items-center gap-3 rounded-full bg-espresso py-2 pr-2 pl-6 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Read More
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover/cta:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Image collage */}
        <div className="lg:col-span-7">
          <Reveal delay={120}>
            <div className="relative">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src={`${SITE}/img/main.jpeg`}
                  alt="Aerial view of Tharwani Infrastructures townships in the MMR"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              {/* Overlapping Roman-relief accent card */}
              <div className="absolute right-4 -bottom-6 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl shadow-black/10 sm:right-6 sm:w-40 lg:w-44">
                <Image
                  src={`${SITE}/image/coverimageee.jpg`}
                  alt="Roman relief medallion - the inspiration behind Tharwani's architecture"
                  width={440}
                  height={300}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
