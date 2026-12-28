import Reveal from "@/components/Reveal";
import type { Project } from "../data";

export default function SpecsAndAmenities({ project }: { project: Project }) {
  if (!project.detail) return null;

  return (
    <section className="bg-espresso text-cream">
      <div className="site-container grid gap-14 py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
        <div>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase">
              Property Detail
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              The numbers behind it.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <dl className="mt-9 border-t border-cream/20">
              {project.detail.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 border-b border-cream/15 py-4 transition-colors hover:bg-cream/[0.06]"
                >
                  <dt className="text-sm text-cream/60">{spec.label}</dt>
                  <dd className="text-right text-sm font-semibold sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase">
              Amenities
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Everything on offer.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/60">
              {project.detail.amenities.length} amenities across the
              township - from fitness and recreation to everyday convenience.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-9 grid gap-x-8 sm:grid-cols-2">
              {project.detail.amenities.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-cream/15 py-3.5"
                >
                  <span className="w-6 shrink-0 pt-0.5 text-[11px] font-semibold tracking-wider text-brand tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug text-cream/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
