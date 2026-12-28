import type { Metadata } from "next";
import PageHero from "@/components/about/PageHero";
import BentoIntro from "@/components/about/BentoIntro";
import StorySection from "@/components/about/StorySection";
import StatsStrip from "@/components/about/StatsStrip";
import MissionVision from "@/components/about/MissionVision";
import GallerySection from "@/components/about/GallerySection";

export const metadata: Metadata = {
  title: "About Us | Tharwani Infrastructure",
  description:
    "With 25 years of experience, Tharwani Infrastructures resonates with the building dreams of many people and emerged as one of the most trustworthy allies for the people",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHero />
      <BentoIntro />
      <StorySection />
      <StatsStrip />
      <MissionVision />
      <GallerySection />
    </>
  );
}
