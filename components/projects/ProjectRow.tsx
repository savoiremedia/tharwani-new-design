import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "./data";

function statusBadgeClass(status: Project["status"]) {
  switch (status) {
    case "Newly Launched":
      return "bg-brand text-white";
    case "Under Development":
      return "bg-espresso text-white";
    default:
      return "bg-black/70 text-white";
  }
}

export default function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reversed = index % 2 === 1;
  const isOngoing = project.status !== "Completed";

  return (
    <article className="grid items-center gap-8 border-b border-black/10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
      {/* Image */}
      <Reveal
        className={reversed ? "lg:order-2" : ""}
        effect="up"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/5">
          <Image
            src={project.image}
            alt={`${project.name} - ${project.locality}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-105"
          />
          <span
            className={`absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase ${statusBadgeClass(
              project.status,
            )}`}
          >
            {project.status}
          </span>
        </div>
      </Reveal>

      {/* Content */}
      <Reveal delay={100} className={reversed ? "lg:order-1" : ""}>
        <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          {project.type}
        </p>

        <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl lg:text-4xl">
          {project.name}
        </h3>

        <p className="mt-3 flex items-start gap-2 text-sm text-black/55">
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
            aria-hidden="true"
          />
          {project.location}
        </p>

        <p className="mt-4 max-w-xl leading-relaxed text-black/70">
          {project.description}
        </p>

        {/* Stat strip */}
        <dl className="mt-7 grid max-w-xl grid-cols-3 gap-4 border-y border-black/10 py-4">
          {(isOngoing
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
              ]
          ).map((item) => (
            <div key={item.label}>
              <dt className="text-[11px] font-medium tracking-wider text-black/45 uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold break-words sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* RERA units (ongoing only) */}
        {isOngoing && project.rera && project.rera.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.rera.map((unit) => (
              <li
                key={unit.number + unit.label}
                className="rounded-full border border-black/10 bg-black/[0.03] px-3.5 py-1.5 text-xs text-black/65"
              >
                <span className="font-medium text-black/80">{unit.label}</span>
                <span className="mx-1.5 text-black/25">|</span>
                {unit.number}
              </li>
            ))}
          </ul>
        )}

        {/* Action */}
        {project.externalUrl ? (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-black"
          >
            Visit Project Website
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : project.detailPath ? (
          <Link
            href={project.detailPath}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-black"
          >
            View Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <a
            href="/contact-us"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-black/20 px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </Reveal>
    </article>
  );
}
