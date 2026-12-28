import type { Metadata } from "next";
import Hero from "@/components/careers/Hero";
import WhyJoinUs from "@/components/careers/WhyJoinUs";
import LifeAt from "@/components/careers/LifeAt";
import OpenPositions from "@/components/careers/OpenPositions";
import CtaBanner from "@/components/careers/CtaBanner";
import ApplyForm from "@/components/careers/ApplyForm";

export const metadata: Metadata = {
  title: "Careers | Tharwani Infrastructures",
  description:
    "Build your career at Tharwani Infrastructures -explore open roles in site, sales, CRM and operations across Mumbai.",
};

export default function CareersPage() {
  return (
    <>
      <Hero />
      <WhyJoinUs />
      <LifeAt />
      <OpenPositions />
      <CtaBanner />
      <ApplyForm />
    </>
  );
}
