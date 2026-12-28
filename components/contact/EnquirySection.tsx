import { ArrowRight, HeartHandshake, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";

export function EnquirySection() {
  return (
    <section id="enquiry" aria-label="Send an enquiry" className="scroll-mt-24 border-b border-black/10 bg-white">
      <div className="site-container grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-4">
        
          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-black sm:text-4xl">
            Tell us what you&apos;re looking for
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-black/55">
            Share a few details and our sales team will get back to you with
            the right options, pricing and site-visit slots.
          </p>

          <ul className="mt-9 space-y-4 border-t border-black/10 pt-8 text-sm text-black/55">
            <li className="flex items-start gap-3">
              <HeartHandshake
                className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              No spam, no pressure — one real conversation.
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Free site visits on request, Mon – Sat.
            </li>
            <li className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Prefer to talk? Call +91 97666 37979.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
