import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactCta() {
  return (
    <section className="bg-espresso">
      <div className="site-container flex flex-col items-start justify-between gap-8 py-14 sm:flex-row sm:items-center lg:py-16">
        <div>
       
          <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-snug tracking-tight text-cream sm:text-3xl">
            See the homes and spaces we&apos;ve already delivered.
          </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/completed-projects"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-espresso"
          >
            Completed Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/ongoing-projects"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 text-sm tracking-wide text-cream transition-colors duration-200 hover:border-cream hover:bg-cream hover:text-espresso"
          >
            Ongoing Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
