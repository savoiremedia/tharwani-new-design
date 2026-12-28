"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import EnquiryDialog from "@/components/EnquiryDialog";
import BentoMarquee from "./BentoMarquee";
import {
  ALL_GALLERY_ITEMS,
  PROJECTS,
  PROJECT_LABEL,
  type ProjectId,
} from "./data";

type Filter = "all" | ProjectId;

const HEIGHTS = {
  home: "h-[65svh] min-h-[480px] sm:h-[72svh] lg:h-[80svh] lg:min-h-[620px]",
  page: "h-[72svh] min-h-[520px] sm:h-[78svh] lg:h-[85svh] lg:min-h-[680px]",
} as const;

export default function GallerySection({
  variant = "home",
}: {
  /** "home" = homepage section, "page" = standalone /gallery page */
  variant?: "home" | "page";
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [brochureOpen, setBrochureOpen] = useState(false);

  const items = useMemo(
    () =>
      filter === "all"
        ? ALL_GALLERY_ITEMS
        : ALL_GALLERY_ITEMS.filter((item) => item.project === filter),
    [filter],
  );

  const activeLabel =
    filter === "all" ? "All Projects" : PROJECT_LABEL[filter];

  return (
    <section
      aria-labelledby="gallery-heading"
      className={
        variant === "home"
          ? "site-container py-16 sm:py-20 lg:py-28"
          : "site-container pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pb-28"
      }
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-brand uppercase">
              Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 text-4xl font-semibold tracking-tight text-espresso text-balance sm:text-5xl"
            >
              {variant === "home"
                ? "From Our Gallery"
                : "Every Frame, Every Project"}
            </h2>
          </div>
          {variant === "home" && (
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-xs font-bold tracking-[0.2em] text-espresso uppercase transition-colors duration-200 hover:border-espresso hover:bg-espresso hover:text-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              View Full Gallery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </Reveal>

      {/* Project filter pills */}
      <Reveal delay={70}>
        <div
          role="group"
          aria-label="Filter gallery by project"
          className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-10"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
              filter === "all"
                ? "bg-espresso text-white"
                : "border border-black/10 bg-white text-black/60 hover:text-black"
            }`}
          >
            All Projects
          </button>
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setFilter(project.id)}
              aria-pressed={filter === project.id}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                filter === project.id
                  ? "bg-espresso text-white"
                  : "border border-black/10 bg-white text-black/60 hover:text-black"
              }`}
            >
              {project.label}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Auto-moving bento grid - pauses on hover / touch */}
      <div className="mt-8 sm:mt-10">
        <BentoMarquee items={items} heightClass={HEIGHTS[variant]} />
      </div>

      {/* Bottom-centre brochure CTA (gated behind the enquiry form) */}
      <div className="mt-8 flex justify-center sm:mt-10">
        <button
          type="button"
          onClick={() => setBrochureOpen(true)}
          className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-espresso py-2 pr-2 pl-7 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Download Brochure
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>

      <EnquiryDialog
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        title="Download Brochure"
        description={`Share your details and we'll email the ${activeLabel} brochure to you within one business day.`}
        messagePreset={`Please send me the brochure for ${activeLabel}.`}
      />
    </section>
  );
}
