import Reveal from "@/components/Reveal";
import { mission, vision } from "./data";

const chapters = [
  { index: "01", ...mission },
  { index: "02", ...vision },
];

export default function MissionVision() {
  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-7">
             
              <h2
                id="mission-vision-heading"
                className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-black text-balance sm:text-5xl lg:text-6xl"
              >
                Mission &amp; Vision
              </h2>
            </div>
          
          </div>
        </Reveal>

        <div className="border-t border-black/12">
          {chapters.map((chapter, idx) => (
            <Reveal key={chapter.title} delay={idx * 110}>
              <article className="group relative grid gap-6 border-b border-black/12 py-12 transition-colors duration-300 hover:bg-cream/40 sm:py-16 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-20">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                />

                <div className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-2">
                  <span className="font-display text-2xl font-medium text-brand tabular-nums sm:text-3xl">
                    {chapter.index}
                  </span>
                  <h3 className="text-xs font-semibold tracking-[0.24em] text-black/55 uppercase">
                    {chapter.title}
                  </h3>
                </div>

                <div className="lg:col-span-9">
                  <p className="max-w-3xl font-display text-2xl leading-[1.32] font-normal tracking-[-0.015em] text-pretty text-neutral-900 sm:text-3xl lg:text-[2.15rem]">
                    {chapter.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
