import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/projects/PageHero";
import ProjectsCta from "@/components/projects/ProjectsCta";
import FilteredProjectLists, {
  ProjectSections,
} from "@/components/projects/FilteredProjectLists";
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

      {/* Filtering comes from the hero search bar's query string. The
          fallback renders the identical unfiltered lists so first paint
          never flashes for direct visitors. */}
      <Suspense
        fallback={
          <ProjectSections
            ongoing={ONGOING_PROJECTS}
            completed={COMPLETED_PROJECTS}
          />
        }
      >
        <FilteredProjectLists
          ongoing={ONGOING_PROJECTS}
          completed={COMPLETED_PROJECTS}
        />
      </Suspense>

      <div className="h-14 lg:h-20" />

      <ProjectsCta
        title="Found a project you like? Talk to our team today."
        primary={{ label: "Enquire Now", href: "/contact-us" }}
      />
    </div>
  );
}
