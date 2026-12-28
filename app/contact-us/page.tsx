import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactMapSection } from "@/components/contact/ContactMapSection";
import { StatsStrip } from "@/components/contact/StatsStrip";
import { ValueSection } from "@/components/contact/ValueSection";
import { EnquirySection } from "@/components/contact/EnquirySection";
import { ContactCta } from "@/components/contact/ContactCta";

export const metadata: Metadata = {
  title: "Contact Us - Tharwani Infrastructures",
  description:
    "Get in touch with Tharwani Infrastructures, Ulhasnagar. Visit our office, call us or send an enquiry - we respond within one business day.",
};

export default function ContactPage() {
  return (
    <div className="bg-white text-black">
      <ContactHero />
      <ContactMapSection />
      <StatsStrip />
      <ValueSection />
      <EnquirySection />
      <ContactCta />
    </div>
  );
}
