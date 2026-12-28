export function ContactHero() {
  return (
    <section className="border-b border-black/10 bg-white">
      <div className="site-container flex flex-col items-center pb-14 pt-14 text-center lg:pb-20 lg:pt-20">
        <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-6xl">
          Let&apos;s build something{" "}
          <span className="relative inline-block">
            lasting
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-0 h-1.5 w-full rounded-full bg-brand"
            />
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/55 sm:text-base">
          Whether you&apos;re looking for a new home, a commercial space or a
          partnership - tell us a little and our team will take it from there.
        </p>
      </div>
    </section>
  );
}
