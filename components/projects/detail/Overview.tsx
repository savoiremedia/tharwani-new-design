import Reveal from "@/components/Reveal";
import type { Project } from "../data";

export default function Overview({ project }: { project: Project }) {
  if (!project.detail) return null;

  const counters = [
    project.detail.specs.find((s) => s.label === "Total Area"),
    project.detail.specs.find((s) => s.label === "No of Buildings"),
    project.detail.specs.find((s) => s.label === "No of Units"),
    project.detail.specs.find((s) => s.label === "No of Floors"),
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <section className="site-container py-16 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Sticky heading column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
            
              <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-tight text-espresso sm:text-4xl lg:text-5xl">
                About
                <br />
                {project.name}
              </h2>
              <span className="mt-6 block h-px w-16 bg-brand" aria-hidden="true" />
            </Reveal>
          </div>
        </div>

        {/* Copy column */}
        <div className="lg:col-span-7">
          <Reveal delay={100}>
            <p className="text-lg leading-[1.85] text-black/75 first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-semibold first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-brand lg:text-xl">
              {project.detail.about}
            </p>
          </Reveal>

          {/* Big counters */}
          <Reveal delay={200}>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-black/10 pt-8 lg:grid-cols-4">
              {counters.map((item) => (
                <div key={item.label}>
                  <dd className="text-3xl font-semibold tracking-tight text-espresso lg:text-4xl">
                    {item.value}
                  </dd>
                  <dt className="mt-2 text-[11px] font-medium tracking-[0.15em] text-black/45 uppercase">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
