import BannerCarousel from "@/components/home/BannerCarousel";
import WelcomeSection from "@/components/home/WelcomeSection";
import VideoGallery from "@/components/home/VideoGallery";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import InspirationStats from "@/components/home/InspirationStats";
import GalleryGrid from "@/components/home/GalleryGrid";
import InstagramReels from "@/components/home/InstagramReels";

export default function Home() {
  return (
    <div className="bg-white text-black">
      <h1 className="sr-only">
        Tharwani Infrastructures - Builders &amp; Developers in Kalyan, Badlapur
        &amp; Titwala
      </h1>
      <BannerCarousel />
      <WelcomeSection />
      <VideoGallery />
      <ProjectsShowcase />
      <InspirationStats />
      <GalleryGrid />
      <InstagramReels />
    </div>
  );
}
