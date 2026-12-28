import type { Metadata } from "next";
import PageHero from "@/components/projects/PageHero";
import ProjectRow from "@/components/projects/ProjectRow";
import ProjectsCta from "@/components/projects/ProjectsCta";
import { COMPLETED_PROJECTS } from "@/components/projects/data";

export const metadata: Metadata = {
  title: "Completed Projects | Tharwani Infrastructures",
  description:
    "See the homes Tharwani Infrastructures has already delivered - Ritu World, Rosalie, Tharwani Riverdale, Rosewood Heights, Riviera, Heights, Residency and Heritage across Mumbai.",
};

export default function CompletedProjectsPage() {
  return (
    <div className="bg-white text-black">
      <PageHero
       
        title="Delivered. Lived in. Loved."
        description="Twenty-five years of handing over homes - towers, townships and landmarks that families across Mumbai already call theirs."
        cta={{ label: "View Ongoing Projects", href: "/ongoing-projects" }}
      />

      <section aria-label="Completed projects" className="w-full">
        {COMPLETED_PROJECTS.map((project, i) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={i}
            total={COMPLETED_PROJECTS.length}
          />
        ))}
      </section>

      <div className="h-14 lg:h-20" />

      <ProjectsCta
        title="Like what you see? Explore our ongoing projects next."
        primary={{ label: "View Ongoing Projects", href: "/ongoing-projects" }}
      />
    </div>
  );
}
