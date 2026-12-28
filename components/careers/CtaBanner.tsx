import Reveal from "@/components/Reveal";
import { ArrowLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="site-container relative py-24 text-center text-white lg:py-32">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Ready to Build What&apos;s Next?
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mx-auto mt-4 max-w-lg lg:text-lg text-base leading-relaxed text-white/70">
            Nine roles open across Kalyan, Badlapur, Titwala and Ulhasnagar.
            Find yours and apply in under two minutes.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-9">
            <Link
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-black"
            >
              Join Our Team
              <ChevronRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
