import BannerCarousel from "@/components/home/BannerCarousel";
import HeroSearch from "@/components/home/HeroSearch";
import WelcomeSection from "@/components/home/WelcomeSection";
import VideoGallery from "@/components/home/VideoGallery";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import InspirationStats from "@/components/home/InspirationStats";
import InstagramReels from "@/components/home/InstagramReels";
import GallerySection from "@/components/gallery/GallerySection";

export default function Home() {
  return (
    <div className="bg-white text-black">
      <h1 className="sr-only">
        Tharwani Infrastructures — Builders &amp; Developers in Kalyan, Badlapur
        &amp; Titwala
      </h1>
      <BannerCarousel />
     
      <div className="relative z-30 -mt-8 px-4 sm:-mt-10">
        <HeroSearch />
      </div>
      <WelcomeSection />
      <VideoGallery />
      <ProjectsShowcase />
      <InspirationStats />
      <GallerySection />
      <InstagramReels />
    </div>
  );
}
