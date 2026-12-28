import Reveal from "@/components/Reveal";
import { storyParagraphs } from "./data";

export default function StorySection() {
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <div className="site-container">
        <div className="grid items-start gap-8 border-t border-black/10 pt-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
              Welcome to
              <br />
              Tharwani Infrastructures
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5 text-[15px] leading-relaxed text-black/60">
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
