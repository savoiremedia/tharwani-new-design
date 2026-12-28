"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import EnquiryDialog from "@/components/EnquiryDialog";

const SALES_PHONE = "+919766637979";
const SALES_PHONE_PRETTY = "+91 97666 37979";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      {/* Floating cluster: call button + enquire pill */}
      <div
        className="fixed left-4 z-40 flex flex-col items-start gap-2.5 sm:left-6 sm:gap-3"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        <Link
          href={`tel:${SALES_PHONE}`}
          aria-label={`Call us at ${SALES_PHONE_PRETTY}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-brand shadow-lg shadow-black/15 transition-all duration-200 hover:border-brand hover:bg-brand hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:h-13 sm:w-13"
        >
          <Phone className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </Link>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="group inline-flex items-center gap-2.5 rounded-full bg-brand py-3 pr-2.5 pl-5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-brand/30 transition-all duration-200 hover:bg-black active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Enquire Now
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </div>

      {/* Popup enquiry dialog */}
      <EnquiryDialog
        open={open}
        onClose={() => setOpen(false)}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
