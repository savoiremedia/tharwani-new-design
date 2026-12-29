"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronRight, MapPin, X } from "lucide-react";
import type { Project } from "./data";

function statusBadgeClass(status: Project["status"]) {
  switch (status) {
    case "Newly Launched":
      return "border-brand/60 bg-brand text-white";
    case "Under Development":
      return "border-white/25 bg-espresso text-white";
    default:
      return "border-white/25 bg-black/60 text-white";
  }
}

export default function ProjectRow({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const isOngoing = project.status !== "Completed";
  const [expanded, setExpanded] = useState(false);

  const stats = isOngoing
    ? [
        { label: "Configuration", value: project.config },
        {
          label: "RERA",
          value: project.rera?.length
            ? `${project.rera.length} Phase${project.rera.length > 1 ? "s" : ""}`
            : "Registered",
        },
        { label: "Locality", value: project.locality },
      ]
    : [
        ...(project.stats ?? []).slice(0, 2),
        { label: "Configuration", value: project.config },
      ];

  const renderCta = (label = "Explore", extraClass = "") => {
    const cls = `group/cta inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-neutral-900 uppercase shadow-lg transition-all duration-300 hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-8 sm:py-3.5 ${extraClass}`;
    const content = (
      <>
        {label}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
      </>
    );

    if (project.externalUrl) {
      return (
        <a
          href={project.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
        >
          {content}
        </a>
      );
    }
    if (project.detailPath) {
      return (
        <Link href={project.detailPath} className={cls}>
          {content}
        </Link>
      );
    }
    return (
      <Link href="/contact-us" className={cls}>
        {content}
      </Link>
    );
  };

  return (
    <article
      data-expanded={expanded || undefined}
      style={{ zIndex: index + 1 }}
      className="group sticky top-16 mb-12 h-[calc(100svh-4rem)] min-h-[480px] w-full overflow-hidden bg-neutral-950 shadow-[0_-24px_60px_-16px_rgba(0,0,0,0.55)] last:mb-0 sm:mb-16 sm:min-h-[540px] lg:top-20 lg:mb-20 lg:h-[calc(100svh-5rem)] lg:min-h-[600px]"
    >
      {/* Full-bleed background photography */}
      <Image
        src={project.image}
        alt={`${project.name} - ${project.locality}`}
        fill
        sizes="100vw"
        loading={index < 2 ? "eager" : "lazy"}
        className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.05] group-data-[expanded=true]:scale-[1.05]"
      />

      {/* Base vignette — keeps resting centered title crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20"
      />

      {/* Left-side gradient boost when details panel slides in */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:opacity-100 md:group-focus-within:opacity-100 group-data-[expanded=true]:opacity-100"
      />

      {/* Top bar: status pill */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12 lg:pt-8">
        <span
          className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase backdrop-blur-md sm:text-[11px] ${statusBadgeClass(
            project.status,
          )}`}
        >
          {project.status}
        </span>
      </div>

      {/* RESTING CENTERED COMPOSITION (matches reference banner) — fades smoothly on hover (desktop) or Details tap (mobile) */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-14 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-y-4 md:group-hover:opacity-0 md:group-focus-within:opacity-0 group-data-[expanded=true]:pointer-events-none group-data-[expanded=true]:opacity-0 sm:pb-14 lg:pb-16">
        <div
          aria-hidden="true"
          className="mb-4 flex items-center gap-3 opacity-90"
        >
          <span className="h-px w-8 bg-white/50 sm:w-12" />
          <span className="h-1.5 w-1.5 rotate-45 bg-white" />
          <span className="h-px w-8 bg-white/50 sm:w-12" />
        </div>

        <h3 className="font-display text-4xl leading-[1.05] font-normal tracking-[0.14em] text-balance text-white uppercase drop-shadow-sm sm:text-6xl lg:text-7xl">
          {project.name}
        </h3>

        <p className="mt-3 text-[11px] font-medium tracking-[0.3em] text-white/90 uppercase sm:text-xs lg:text-sm">
          {project.config}
          <span className="mx-2.5 text-white/45">•</span>
          {project.locality}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {renderCta("Explore")}

          {/* Mobile / touch toggle to open left details panel */}
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/35 bg-black/30 px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md transition-colors duration-200 hover:bg-white/20 md:hidden"
          >
            Details
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* LEFT-SIDE DETAILS PANEL — hover/focus on desktop (md+), explicit toggle on mobile */}
      <aside
        aria-label={`${project.name} details`}
        className="pointer-events-none absolute inset-y-0 left-0 z-30 flex w-full -translate-x-6 flex-col justify-center overflow-y-auto border-r border-white/10 bg-black/80 px-6 pt-20 pb-10 text-left opacity-0 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[58%] md:bg-black/75 md:px-10 md:group-hover:pointer-events-auto md:group-hover:translate-x-0 md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:translate-x-0 md:group-focus-within:opacity-100 group-data-[expanded=true]:pointer-events-auto group-data-[expanded=true]:translate-x-0 group-data-[expanded=true]:opacity-100 sm:w-[78%] sm:px-10 lg:w-[46%] lg:px-14 xl:w-[42%] xl:px-16"
      >
        {/* Mobile close button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            e.currentTarget.blur();
            setExpanded(false);
          }}
          aria-label="Close details"
          className="absolute top-5 right-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-brand active:scale-95 md:hidden"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[11px] font-semibold tracking-[0.28em] text-brand uppercase">
          {project.type}
        </p>

        <h3 className="mt-3 font-display text-3xl leading-[1.08] font-normal tracking-[0.06em] text-white uppercase sm:text-4xl lg:text-5xl">
          {project.name}
        </h3>

        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/75">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
            aria-hidden="true"
          />
          <span>{project.location}</span>
        </p>

        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-[15px]">
          {project.description}
        </p>

        {/* Stats strip */}
        <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-white/15 py-4 sm:gap-6">
          {stats.map((item) => (
            <div key={item.label}>
              <dt className="text-[10px] font-medium tracking-[0.2em] text-white/50 uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-xs font-semibold text-white sm:text-sm">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* RERA units (ongoing only) */}
        {isOngoing && project.rera && project.rera.length > 0 && (
          <ul className="mt-6 flex flex-col gap-2">
            {project.rera.map((unit) => (
              <li
                key={unit.number + unit.label}
                className="inline-flex w-fit max-w-full flex-wrap items-center gap-x-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[11px] text-white/85"
              >
                <span className="font-medium text-white">{unit.label}</span>
                <span className="text-white/30">|</span>
                <span className="tabular-nums">{unit.number}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8">
          {renderCta(
            project.externalUrl
              ? "Visit Project Website"
              : project.detailPath
                ? "View Project"
                : "Enquire Now",
          )}
        </div>
      </aside>
    </article>
  );
}
