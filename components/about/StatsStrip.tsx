import Reveal from "@/components/Reveal";
import { stats } from "./data";

export default function StatsStrip() {
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={[
                  "px-4 py-6 text-center border-black/10 sm:px-6 lg:py-4",
                  index % 2 === 0 ? "border-l-0" : "border-l",
                  index > 0 ? "lg:border-l" : "lg:border-l-0",
                  index >= 2 ? "border-t lg:border-t-0" : "",
                ].join(" ")}
              >
                <div className="text-4xl leading-none font-semibold tracking-tight text-black sm:text-5xl lg:text-6xl">
                  {stat.value}
                </div>
                <div className="mt-3 text-xs text-black/55 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
