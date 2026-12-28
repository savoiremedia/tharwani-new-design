import Image from "next/image";
import Reveal from "@/components/Reveal";
import { bento } from "./data";

function StatTile({
  value,
  label,
  tone,
}: {
  value: string;
  label: string;
  tone: "brand" | "black" | "cream";
}) {
  const tones = {
    brand: "bg-brand text-white",
    black: "bg-black text-white",
    cream: "bg-cream text-black border border-black/10",
  } as const;

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl p-5 sm:p-7 ${tones[tone]}`}
    >
      <span className="text-3xl leading-none font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        {value}
      </span>
      <span
        className={`mt-6 text-xs leading-snug sm:text-sm ${tone === "cream" ? "text-black/60" : "text-white/80"}`}
      >
        {label}
      </span>
    </div>
  );
}

function BentoPhoto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-black/5 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
}

export default function BentoIntro() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="site-container">
        <Reveal>
          <div className="grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[160px] lg:auto-rows-[190px] lg:grid-cols-4 lg:gap-4">
            {/* Main image - 2 x 2 */}
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl bg-black/5">
              <Image
                src={bento.main.src}
                alt={bento.main.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <StatTile value="25+" label="Years of experience" tone="brand" />
            <BentoPhoto {...bento.photos[0]} />

            <StatTile value="15" label="Projects delivered" tone="black" />
            <BentoPhoto {...bento.photos[1]} />

            <div className="col-span-2">
              <StatTile value="Est. 1997" label="Ulhasnagar, Maharashtra" tone="cream" />
            </div>
            <div className="col-span-2">
              <BentoPhoto {...bento.photos[2]} className="h-full w-full" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
