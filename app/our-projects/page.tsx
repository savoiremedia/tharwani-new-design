import type { Metadata } from "next";
import PageHero from "@/components/projects/PageHero";
import ProjectRow from "@/components/projects/ProjectRow";
import ProjectsCta from "@/components/projects/ProjectsCta";
import {
  COMPLETED_PROJECTS,
  ONGOING_PROJECTS,
} from "@/components/projects/data";

export const metadata: Metadata = {
  title: "Our Projects | Tharwani Infrastructures",
  description:
    "Explore ongoing and completed Tharwani Infrastructures projects across Kalyan, Badlapur, Titwala, Kharghar, Sanpada and Kamothe - 1, 2, 3 & 4 BHK homes and commercial spaces.",
};

export default function OurProjectsPage() {
  return (
    <div className="bg-white text-black">
      <PageHero
        eyebrow="Our Projects"
        title="Homes and spaces built across Mumbai."
        description="From newly launched addresses in Kalyan to landmarks already delivered in Kharghar, Sanpada and Kamothe - explore every Tharwani project in one place."
        cta={{ label: "Explore Ongoing Projects", href: "/ongoing-projects" }}
      />

      <section className="site-container">
        <header className="pt-14 lg:pt-20">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
            Ongoing Projects
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Taking shape right now.
          </h2>
        </header>

        <div className="mt-8">
          {ONGOING_PROJECTS.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className="site-container">
        <header className="pt-14 lg:pt-20">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
            Completed Projects
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Delivered. Lived in. Loved.
          </h2>
        </header>

        <div className="mt-8">
          {COMPLETED_PROJECTS.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <div className="h-14 lg:h-20" />

      <ProjectsCta
        title="Found a project you like? Talk to our team today."
        primary={{ label: "Enquire Now", href: "/contact-us" }}
      />
    </div>
  );
}
