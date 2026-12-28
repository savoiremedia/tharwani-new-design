import Reveal from "@/components/Reveal";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import type { Project } from "../data";

export default function LocationSection({ project }: { project: Project }) {
  if (!project.detail) return null;

  const query = encodeURIComponent(project.detail.mapQuery);

  return (
    <section aria-label="Project location" className="relative">
      <div className="relative h-[420px] w-full sm:h-[500px]">
        <iframe
          title={`${project.name} location map`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[0.35]"
        />

        {/* Floating address card */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
          <Reveal className="pointer-events-auto w-full max-w-sm">
            <div className="rounded-3xl border border-black/10 bg-white/95 p-6 shadow-2xl shadow-black/25 backdrop-blur-sm sm:p-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight text-black">
                {project.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-black/55">
                {project.location}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${query}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-brand"
                >
                  Get Directions
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:rotate-45"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="tel:+919766637979"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-xs font-semibold tracking-wide text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
