import Reveal from "@/components/Reveal";

/** Project one-liners from the original site's "Our Inspiration" carousel */
const TAGLINES = [
  "Inspired by Eminence Crafted Beyond Luxury",
  "Emirates-Influenced Integrated Business Park",
  "The Remarquable French Monumental Appearance",
  "Roman Architecture Symbolizes Grandeur & Power",
  "The Roman Grandeur with a Classic Vision",
  "Perfect Craftsmanship for Extravagance & Comfort",
  "Badlapur's Abode of Royalty & Opulence",
  "The Rock Pool with Dome in Titwala",
  "Tube Shaped Club Bliss in Titwala",
];

const STATS = [
  { value: "28", unit: "", label: "Years of Experience" },
  { value: "55", unit: "Lac", label: "SqFt Area Developed" },
  { value: "30", unit: "Lac", label: "SqFt Under Development" },
  { value: "8000", unit: "", label: "Happy Families" },
  { value: "2500", unit: "", label: "Flats Under Development" },
];

function TaglineRow() {
  return (
    <>
      {TAGLINES.map((tagline) => (
        <span
          key={tagline}
          className="flex items-center gap-6 whitespace-nowrap text-xs font-bold tracking-[0.25em] text-espresso/70 uppercase sm:text-sm"
        >
          {tagline}
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand"
          />
        </span>
      ))}
    </>
  );
}

export default function InspirationStats() {
  return (
    <section aria-labelledby="inspiration-heading" className="overflow-hidden">
      {/* Auto-scrolling tagline marquee */}
      <div className="border-y border-black/10 bg-cream py-4">
        <div className="marquee-track flex w-max">
          {/* Two identical rows = seamless -50% loop; pr keeps the
              spacing between rows identical to the internal gap */}
          <span className="flex shrink-0 gap-6 pr-6 sm:gap-10 sm:pr-10" aria-hidden="true">
            <TaglineRow />
          </span>
          <span className="flex shrink-0 gap-6 pr-6 sm:gap-10 sm:pr-10">
            <TaglineRow />
          </span>
        </div>
      </div>

      {/* Espresso stats band */}
      <div className="bg-espresso py-14 text-white sm:py-16">
        <div className="site-container">
          

          <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            {STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 90}>
                <div className="border-t border-white/20 pt-5">
                  <p className="font-display text-5xl leading-none font-semibold tracking-tight lg:text-6xl">
                    {stat.value}
                    {stat.unit && (
                      <span className="text-2xl font-normal lg:text-3xl">
                        {" "}
                        {stat.unit}
                      </span>
                    )}
                    <span className="text-brand">+</span>
                  </p>
                  <p className="mt-3 text-xs leading-relaxed font-medium tracking-widest text-white/75 uppercase">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
