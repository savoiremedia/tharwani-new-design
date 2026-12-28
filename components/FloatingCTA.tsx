"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, Phone, Send, X } from "lucide-react";
import Link from "next/link";

const SALES_EMAIL = "sales@tharwaniinfrastructures.com";
const SALES_PHONE = "+919766637979";
const SALES_PHONE_PRETTY = "+91 97666 37979";

type Fields = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  interest: "",
  message: "",
};

const INTERESTS = [
  "Residential Project",
  "Commercial Project",
  "Site Visit",
  "Partnership / Dealership",
  "Careers",
  "Other",
];

/** Same rules as ContactForm, except message is optional in the quick popup. */
function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Please enter your name.";
  const phone = fields.phone.replace(/[^\d+]/g, "");
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (phone.replace(/\D/g, "").length < 10)
    errors.phone = "Enter a valid 10-digit number.";
  if (!fields.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = "Enter a valid email address.";
  return errors;
}

const inputClass = (error?: string) =>
  [
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-black placeholder:text-black/35",
    "transition-colors duration-200 outline-none",
    "focus:border-brand focus:ring-2 focus:ring-brand/15",
    error ? "border-brand/70" : "border-black/15",
  ].join(" ");

const FOCUSABLE =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function EnquiryForm({ onDone }: { onDone: () => void }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set =
    (key: keyof Fields) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setFields((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");

    const body = [
      `Name: ${fields.name}`,
      `Phone: ${fields.phone}`,
      `Email: ${fields.email}`,
      `Interested In: ${fields.interest || "Not specified"}`,
      "",
      fields.message || "(no message)",
    ].join("\n");

    const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(
      `Website enquiry - ${fields.name}`,
    )}&body=${encodeURIComponent(body)}`;

    // No backend in this project: hand the composed message to the
    // visitor's mail client, then confirm inside the dialog.
    window.location.href = mailto;
    window.setTimeout(() => setStatus("sent"), 600);
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start pb-2">
      
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-black">
          Your message is ready to send
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/60">
          We&apos;ve opened your mail app with the details filled in - hit send
          and our team will reply within one business day. Prefer to talk? Call
          us at{" "}
          <Link
            href={`tel:${SALES_PHONE}`}
            className="font-medium text-brand underline-offset-4 hover:underline"
          >
            {SALES_PHONE_PRETTY}
          </Link>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onDone}
            className="cursor-pointer rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
          >
            Done
          </button>
          <button
            type="button"
            onClick={() => {
              setFields(EMPTY);
              setStatus("idle");
            }}
            className="cursor-pointer rounded-full border border-black/15 px-6 py-2.5 text-sm font-medium text-black/60 transition-colors duration-200 hover:border-black/40 hover:text-black"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="pb-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fab-name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Full Name *
          </label>
          <input
            id="fab-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={fields.name}
            onChange={set("name")}
            className={inputClass(errors.name)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-1.5 text-xs text-brand">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="fab-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Phone *
          </label>
          <input
            id="fab-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={fields.phone}
            onChange={set("phone")}
            className={inputClass(errors.phone)}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-brand">{errors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="fab-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Email *
          </label>
          <input
            id="fab-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={set("email")}
            className={inputClass(errors.email)}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-brand">{errors.email}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="fab-interest"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            I&apos;m interested in
          </label>
          <select
            id="fab-interest"
            value={fields.interest}
            onChange={set("interest")}
            className={`${inputClass()} pr-10`}
          >
            <option value="">Select an option</option>
            {INTERESTS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="fab-message"
            className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Message
          </label>
          <textarea
            id="fab-message"
            rows={3}
            placeholder="Location, budget, timeline… (optional)"
            value={fields.message}
            onChange={set("message")}
            className={`${inputClass()} resize-none`}
          />
        </div>
      </div>

      
        <button
          type="submit"
          disabled={status === "sending"}
          className="cursor-pointer inline-flex mt-5 w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing…
            </>
          ) : (
            <>
              Send Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
    </form>
  );
}

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  // Lock page scroll while the dialog is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Move focus to the first form field once the dialog mounts
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      const panel = panelRef.current;
      const target =
        panel?.querySelector<HTMLElement>("input, select, textarea") ??
        panel?.querySelector<HTMLElement>(FOCUSABLE);
      target?.focus();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Escape closes; Tab is trapped inside the panel
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(FOCUSABLE),
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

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
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fab-dialog-title"
          onKeyDown={handleDialogKeyDown}
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={close}
            className="fade-in absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          {/* Panel - bottom sheet on mobile, centred card on sm+ */}
          <div
            ref={panelRef}
            className="modal-in relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl shadow-black/25 sm:max-h-[86dvh] sm:rounded-3xl"
          >
            <header className="relative shrink-0 bg-espresso px-6 pt-6 pb-5 pr-16 text-white sm:px-8 sm:pt-7 sm:pb-6 sm:pr-16">
              <button
                type="button"
                onClick={close}
                aria-label="Close enquiry form"
                className="cursor-pointer absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
          
              <h2
                id="fab-dialog-title"
                className="mt-2 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl"
              >
                Book a Site Visit
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                Share your details and our team will get back to you within one
                business day.
              </p>
            </header>

            <div className="grow overflow-y-auto px-6 pt-5 pb-6 sm:px-8 sm:pb-7">
              <EnquiryForm onDone={close} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
