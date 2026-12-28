import { Eye, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import { mission, vision } from "./data";

const items = [
  { icon: Target, ...mission },
  { icon: Eye, ...vision },
];

export default function MissionVision() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="site-container">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl leading-tight font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
              Our Mission &amp; Vision Statement
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <article className="h-full rounded-2xl border border-black/10 bg-cream p-8 transition-colors duration-300 hover:border-brand/40 lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                  <item.icon size={24} strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-black lg:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-black/60">
                  {item.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
