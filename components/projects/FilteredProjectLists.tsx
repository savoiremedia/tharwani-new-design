"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import ProjectRow from "@/components/projects/ProjectRow";
import { PROJECTS, type Project } from "@/components/projects/data";

type Props = {
  ongoing: Project[];
  completed: Project[];
};

/** The two project lists exactly as the page renders them unfiltered. */
export function ProjectSections({ ongoing, completed }: Props) {
  return (
    <>
      {ongoing.length > 0 && (
        <section className="w-full">
          <header className="site-container pt-14 pb-8 lg:pt-20 lg:pb-10">
            <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
              Ongoing Projects
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Taking shape right now.
            </h2>
          </header>
          <div className="w-full">
            {ongoing.map((project, i) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={i}
                total={ongoing.length}
              />
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section className="w-full">
          <header className="site-container pt-14 pb-8 lg:pt-20 lg:pb-10">
            <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
              Completed Projects
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              Delivered. Lived in. Loved.
            </h2>
          </header>
          <div className="w-full">
            {completed.map((project, i) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={i}
                total={completed.length}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/** Reads ?locality=&type=&status= from the hero search bar and filters
 *  the project lists. Must live under a <Suspense> boundary. */
export default function FilteredProjectLists({ ongoing, completed }: Props) {
  const searchParams = useSearchParams();
  const locality = searchParams.get("locality");
  const type = searchParams.get("type");
  const status = searchParams.get("status");

  const matches = (project: Project) =>
    (!locality || project.locality === locality) &&
    (!type || project.type.includes(type)) &&
    (!status || project.status === status);

  const ongoingList = ongoing.filter(matches);
  const completedList = completed.filter(matches);
  const total = ongoingList.length + completedList.length;
  const activeFilters = [locality, type, status].filter(Boolean) as string[];

  if (activeFilters.length === 0) {
    return <ProjectSections ongoing={ongoingList} completed={completedList} />;
  }

  return (
    <>
      {/* Active filter summary */}
      <div className="site-container pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-cream px-5 py-4">
          <p className="text-sm text-black/65">
            <span className="font-semibold text-black">{total}</span>{" "}
            {total === 1 ? "project" : "projects"} found
          </p>
          <ul className="flex flex-wrap gap-2">
            {activeFilters.map((filter) => (
              <li
                key={filter}
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-espresso shadow-sm"
              >
                {filter}
              </li>
            ))}
          </ul>
          <Link
            href="/our-projects"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-1.5 text-xs font-bold tracking-widest uppercase transition-colors duration-200 hover:border-black hover:bg-black hover:text-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </Link>
        </div>
      </div>

      {total === 0 ? (
        <div className="site-container py-20 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-espresso">
            No projects match that search
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-black/60">
            Try a different location, property type or status — or clear the
            filters to see all {PROJECTS.length} Tharwani projects.
          </p>
          <Link
            href="/our-projects"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-black focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <ProjectSections ongoing={ongoingList} completed={completedList} />
      )}
    </>
  );
}
