import { ArrowRight, PersonWalkingCane, Phone, Search, ShieldCheck, Sparkles } from "lucide-react";

const CARDS = [
  {
    icon: Search,
    title: "Smart shortlisting",
    text: "Tell us your budget and timeline - we surface only the options that actually fit.",
  },
  {
    icon: ShieldCheck,
    title: "100% Transparent",
    text: "Clear pricing, honest paperwork and no hidden charges - ever.",
  },
  {
    icon: PersonWalkingCane,
    title: "Site visits, on us",
    text: "Walk the actual property with our team, any day Mon – Sat.",
  },
  {
    icon: Phone,
    title: "Talk to us now",
    text: "+91 97666 37979 - Mon – Sat, 9:30 AM – 6:30 PM",
  },
];

export function ValueSection() {
  return (
    <section aria-label="Why contact us" className="border-b border-black/10 bg-white">
      <div className="site-container grid gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="lg:col-span-5">
        
          <h2 className="mt-6 max-w-md text-3xl font-semibold leading-[1.15] tracking-tight text-black sm:text-4xl lg:text-[2.75rem]">
            Discover the value behind a simple conversation
          </h2>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-black/55">
            We handle the heavy lifting - understanding your requirement,
            shortlisting the right options and arranging site visits - so you
            can decide with zero pressure and full clarity.
          </p>
          <a
            href="#enquiry"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm text-white transition-colors duration-200 hover:bg-brand"
          >
            Find the best for you
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Bento grid - uniform soft cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {CARDS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-black/5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-black">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/55">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
