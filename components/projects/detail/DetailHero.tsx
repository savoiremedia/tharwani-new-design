import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ChevronRight, MapPin, MapPinPen, Phone } from "lucide-react";
import type { Project } from "../data";

export default function DetailHero({ project }: { project: Project }) {
  const rera = project.detail?.specs.find((s) => s.label === "RERA No")?.value;

  const meta = [
    { label: "Location", value: project.locality },
    { label: "Status", value: project.status },
    { label: "Configuration", value: project.config },
    { label: "RERA No", value: rera ?? "NA" },
  ];

  /** Strip dividers: vertical on desktop, 2-col grid with top borders on mobile */
  const cellClass = (i: number) => {
    const base = "px-4 py-5 lg:px-6 lg:py-7";
    const vBorder = i % 2 === 1 ? "border-l border-white/15" : "";
    const topBorder =
      i >= 2 ? "border-t border-white/15 lg:border-t-0" : "";
    const desktopLeft = i === 2 ? "lg:border-l lg:border-white/15" : "";
    return `${base} ${vBorder} ${topBorder} ${desktopLeft}`;
  };

  return (
    <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-neutral-950 text-white lg:min-h-[86svh]">
      {/* Background — image stays visible, gradients only frame it */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={project.image}
          alt={`${project.name}, ${project.locality}`}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/35 to-black/90" />
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/60 to-transparent" />
      </div>

      {/* Top: breadcrumb */}
      <div className="site-container pt-8 lg:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/60">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                href="/completed-projects"
                className="transition-colors hover:text-white"
              >
                Completed Projects
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-white/90">
              {project.name}
            </li>
          </ol>
        </nav>
      </div>

      {/* Middle: breathing room — the building is the hero */}
      <div className="flex-1" aria-hidden="true" />

      {/* Bottom: title left, actions right */}
      <div className="site-container pb-10 lg:pb-12">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
             
              <h1 className="text-balance text-4xl leading-[1.02] font-semibold tracking-tight sm:text-5xl lg:text-7xl">
                {project.name}
              </h1>
              <p className="mt-4 flex max-w-xl items-start gap-2.5 text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
                <MapPinPen
                  className="mt-1 h-5 w-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                {project.location}
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="lg:col-span-5">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-3 rounded-full bg-brand py-2 pr-2 pl-7 text-sm font-semibold tracking-wide transition-colors duration-300 hover:bg-white hover:text-black"
              >
                Enquire Now
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
              <a
                href="tel:+919766637979"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium tracking-wide backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-black"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Meta strip — solid, evenly divided, reads at any background */}
      <Reveal delay={250}>
        <div className="border-t border-white/15 bg-black/45 backdrop-blur-md">
          <dl className="site-container grid grid-cols-2 lg:grid-cols-4">
            {meta.map((item, i) => (
              <div key={item.label} className={cellClass(i)}>
                <dt className="text-[11px] font-medium tracking-[0.15em] text-white/55 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold break-words lg:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
