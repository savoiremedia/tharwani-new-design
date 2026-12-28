import Link from "next/link";
import Reveal from "@/components/Reveal";
import { heroSubtext } from "./data";

export default function PageHero() {
  return (
    <section className="bg-cream">
      <div className="site-container pt-10 pb-16 text-center lg:pt-14 lg:pb-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-sm text-black/50">
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <span className="mx-2 text-black/30">/</span>
            <span className="text-black/80">About Us</span>
          </nav>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tight text-black sm:text-6xl lg:text-7xl">
            About Us
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-black/60">
            {heroSubtext}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
