import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const pillars = [
  {
    title: "Keep Learning",
    copy: "Every challenge is an opportunity to discover something new -site certifications, design workshops and mentorship funded by us.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    alt: "Learning together at the office",
  },
  {
    title: "Make an Impact",
    copy: "From luxury apartments to commercial towers, your work ends up on Mumbai's skyline -and at people's doorsteps.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    alt: "Construction site progress",
  },
  {
    title: "A Healthy Workplace",
    copy: "We endeavour to ensure all our associates have an enriching and engaging work experience -where talents are explored and teams contribute their best.",
    image:
      "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=800&q=80",
    alt: "Colleagues in conversation",
  },
];

export default function LifeAt() {
  return (
    <section className="bg-brand py-20 text-white lg:py-28">
      <div className="site-container">
        <Reveal>
          <h2 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            More than a workplace. It&apos;s where you grow, make an impact,
            and build your future.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-[#ecdfe0] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5">
                <div className="overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    width={300}
                    height={500}
                    className="h-72 w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-brand">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-black/65">
                    {pillar.copy}
                  </p>

                  <Link
                    href="#apply"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-medium tracking-wide text-white transition-colors duration-300 hover:bg-black"
                  >
                    Join us
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
