import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import DetailHero from "@/components/projects/detail/DetailHero";
import Overview from "@/components/projects/detail/Overview";
import SpecsAndAmenities from "@/components/projects/detail/SpecsAndAmenities";
import LocationSection from "@/components/projects/detail/LocationSection";
import ProjectsCta from "@/components/projects/ProjectsCta";
import { COMPLETED_PROJECTS, PROJECTS } from "@/components/projects/data";

const DETAIL_SLUGS = PROJECTS.filter((p) => p.detail).map((p) => p.slug);

type Params = { params: Promise<{ slug: string }> };

// This route reads params for metadata + rendering; block instead of
// streaming to avoid the "URL data outside Suspense" prerender warning.
export const instant = false;

function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug && p.detail);
}

export function generateStaticParams() {
  return DETAIL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found | Tharwani Infrastructures" };

  return {
    title: `${project.name} - ${project.locality} | Tharwani Infrastructures`,
    description: `${project.name}, ${project.locality} - ${project.description}`,
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = COMPLETED_PROJECTS.filter(
    (p) => p.slug !== project.slug,
  ).slice(0, 3);

  return (
    <div className="bg-white text-black">
      <DetailHero project={project} />
      <Overview project={project} />
      <SpecsAndAmenities project={project} />
      <LocationSection project={project} />

      {/* Other completed projects */}
      {related.length > 0 && (
        <section className="border-t border-black/10 bg-cream">
          <div className="site-container py-16 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
               
                <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-espresso sm:text-4xl">
                  Other completed projects.
                </h2>
              </div>
              <Link
                href="/completed-projects"
                className="group inline-flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors hover:text-brand"
              >
                View all completed projects
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:rotate-45"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => {
                const href = p.detailPath ?? "/contact-us";
                return (
                  <Reveal key={p.slug} delay={i * 100}>
                    <Link
                      href={href}
                      className="group block overflow-hidden rounded-3xl border border-black/10 bg-white transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/10"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={p.image}
                          alt={`${p.name}, ${p.locality}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                        />
                        <span className="absolute top-3.5 left-3.5 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                          Completed
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3 p-5">
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-brand">
                            {p.name}
                          </h3>
                          <p className="mt-1 text-sm text-black/50">
                            {p.locality} · {p.config}
                          </p>
                        </div>
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <ProjectsCta
        title={`Interested in ${project.name}? Talk to our team today.`}
        primary={{ label: "Enquire Now", href: "/contact-us" }}
      />
    </div>
  );
}
