const STATS = [
  { value: "1 Day", label: "Average Reply" },
  { value: "Mon–Sat", label: "Office Open" },
  { value: "Free", label: "Site Visits" },
  { value: "100%", label: "Transparent Deals" },
];

export function StatsStrip() {
  return (
    <section aria-label="Key facts" className="border-b border-black/10 bg-white">
      <div className="site-container grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={[
              "px-2 text-center sm:px-6",
              index % 2 === 1 ? "border-l border-black/10" : "",
              index >= 2 ? "border-t border-black/10 pt-8 lg:border-t-0 lg:pt-0" : "",
              index === 2 || index === 3 ? "lg:border-l lg:border-black/10" : "",
            ].join(" ")}
          >
            <p className="text-3xl font-semibold tracking-tight text-black sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-black/45">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
