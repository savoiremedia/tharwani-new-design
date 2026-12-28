import type { Metadata } from "next";
import PageHero from "@/components/projects/PageHero";
import ProjectRow from "@/components/projects/ProjectRow";
import ProjectsCta from "@/components/projects/ProjectsCta";
import { ONGOING_PROJECTS } from "@/components/projects/data";

export const metadata: Metadata = {
  title: "Ongoing Projects | Tharwani Infrastructures",
  description:
    "Browse ongoing and newly launched Tharwani projects - Vedant Connect, Vedant Empire, Vedant Palacia, Vedant Millenia, Vedant Nakshatra, Vedant Imperial and Nirvana Gardens with RERA details.",
};

export default function OngoingProjectsPage() {
  return (
    <div className="bg-white text-black">
      <PageHero
        eyebrow="Ongoing Projects"
        title="Under development. On their way to you."
        description="New launches and projects currently under construction - each RERA registered, with phase-wise details so you can pick the home that fits."
        cta={{ label: "Enquire Now", href: "/contact-us" }}
      />

      <section aria-label="Ongoing projects" className="w-full">
        {ONGOING_PROJECTS.map((project, i) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={i}
            total={ONGOING_PROJECTS.length}
          />
        ))}
      </section>

      <div className="h-14 lg:h-20" />

      <ProjectsCta
        title="Want the best rate on an ongoing project? Enquire now."
        primary={{ label: "Book a Site Visit", href: "/contact-us" }}
      />
    </div>
  );
}
