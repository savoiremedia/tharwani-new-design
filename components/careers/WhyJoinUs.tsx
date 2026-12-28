import {
  Award,
  Building2,
  GraduationCap,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const benefits = [
  {
    icon: TrendingUp,
    title: "Grow With Purpose",
    copy: "Build meaningful skills through real projects, continuous learning and new challenges.",
  },
  {
    icon: Building2,
    title: "Make an Impact",
    copy: "Bring your ideas to the table and contribute to work that creates real value.",
  },
  {
    icon: Users,
    title: "People First",
    copy: "Work with supportive teammates who value collaboration and different perspectives.",
  },
  {
    icon: GraduationCap,
    title: "Room to Grow",
    copy: "Take ownership, explore new opportunities and shape your career along the way.",
  },
  {
    icon: Wallet,
    title: "Competitive Compensation",
    copy: "Performance bonuses, festival benefits and insurance that recognise your effort.",
  },
  {
    icon: Award,
    title: "Work That Matters",
    copy: "See how your contribution moves the company forward -and lands on the skyline.",
  },
];

export default function WhyJoinUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="site-container">
        <div className="text-center">
          <Reveal>
         
            <h2 className="text-3xl leading-tight font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
              Why Work With Us?
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid border-t border-l border-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 70}>
              <article className="h-full border-r border-b border-black/10 px-8 py-10 text-center transition-colors duration-300 hover:bg-black/[0.02]">
                <span className="inline-flex h-11 w-11 items-center justify-center text-black">
                  <benefit.icon size={26} strokeWidth={1.4} />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-black">
                  {benefit.title}
                </h3>
                <p className="mx-auto mt-2.5 max-w-56 text-sm leading-relaxed text-black/55">
                  {benefit.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
