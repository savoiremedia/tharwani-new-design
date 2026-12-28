import type { Metadata } from "next";
import PageHero from "@/components/projects/PageHero";
import GallerySection from "@/components/gallery/GallerySection";

export const metadata: Metadata = {
  title: "Gallery | Tharwani Infrastructures",
  description:
    "Actual images, artistic renders and films from Vedant Palacia, Vedant Imperial, Vedant Nakshatra and Vedant Millenia - every Tharwani project in one gallery.",
};

export default function GalleryPage() {
  return (
    <div className="bg-white text-black">
      <PageHero
        eyebrow="Gallery"
        title="Moments from our projects."
        description="Actual images, artistic renders and films from Vedant Palacia, Vedant Imperial, Vedant Nakshatra and Vedant Millenia."
        background="https://www.tharwaniinfrastructures.com/gallery/palacia/img-14.jpg"
      />

      <GallerySection variant="page" />
    </div>
  );
}
