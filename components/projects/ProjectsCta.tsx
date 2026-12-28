import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProjectsCta({
  title,
  primary,
}: {
  title: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="bg-espresso">
      <div className="site-container flex flex-col items-start justify-between gap-8 py-14 sm:flex-row sm:items-center lg:py-16">
        <div>
          <h2 className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-cream sm:text-3xl">
            {title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href={primary?.href ?? "/contact-us"}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-espresso"
          >
            {primary?.label ?? "Enquire Now"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="tel:+919766637979"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 text-sm tracking-wide text-cream transition-colors duration-200 hover:border-cream hover:bg-cream hover:text-espresso"
          >
            Call +91 97666 37979
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
