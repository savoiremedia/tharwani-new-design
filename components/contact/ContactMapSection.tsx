import { ArrowRight, MapPin, Phone } from "lucide-react";

export function ContactMapSection() {
  return (
    <section aria-label="Office location" className="relative border-b border-black/10 bg-[#f3f2f0]">
      <div className="relative h-[380px] w-full sm:h-[460px]">
        <iframe
          title="Tharwani Infrastructures office location map"
          src="https://www.google.com/maps?q=Kalyan%20Ambernath%20Road%2C%20Ulhasnagar%20421003&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[0.4]"
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-2 sm:p-4">
          <div className="pointer-events-auto w-full max-w-sm rounded-2xl border border-black/10 bg-white p-5 shadow-2xl shadow-black/15">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
              <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-base font-semibold text-black">
              Tharwani Office
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-black/55">
              Near Sanjeevni Eye Clinic, Kalyan - Ambernath Road, Ulhasnagar -
              421003.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Kalyan+Ambernath+Road+Ulhasnagar+421003"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-black transition-colors hover:text-brand"
            >
              Get Directions
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Floating call pill */}
        <a
          href="tel:+919766637979"
          className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm text-black shadow-xl shadow-black/10 transition-colors hover:text-brand"
        >
          <Phone className="h-4 w-4 text-brand" strokeWidth={1.5} aria-hidden="true" />
          +91 97666 37979
        </a>
      </div>
    </section>
  );
}
