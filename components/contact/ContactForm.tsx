"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const SALES_EMAIL = "sales@tharwaniinfrastructures.com";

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
  if (!fields.message.trim()) errors.message = "Tell us a little about your requirement.";
  return errors;
}

const inputClass = (error?: string) =>
  [
    "w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-black placeholder:text-black/35",
    "transition-colors duration-200 outline-none",
    "focus:border-brand focus:ring-2 focus:ring-brand/15",
    error ? "border-brand/70" : "border-black/15",
  ].join(" ");

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (key: keyof Fields) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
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
      fields.message,
    ].join("\n");

    const mailto = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(
      `Website enquiry -${fields.name}`,
    )}&body=${encodeURIComponent(body)}`;

    // No backend/email service in this project: hand the composed
    // message to the visitor's mail client, then confirm on this page.
    window.location.href = mailto;
    window.setTimeout(() => setStatus("sent"), 600);
  };

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-black/10 bg-white p-10 shadow-xl shadow-black/5">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-black">
          Your message is ready to send
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-black/60">
          We&apos;ve opened your mail app with the details filled in -just hit
          send and our team will reply within one business day. You can also
          reach us directly at{" "}
          <a
            href={`mailto:${SALES_EMAIL}`}
            className="text-brand underline-offset-4 hover:underline"
          >
            {SALES_EMAIL}
          </a>{" "}
          or +91 97666 37979.
        </p>
        <button
          type="button"
          onClick={() => {
            setFields(EMPTY);
            setStatus("idle");
          }}
          className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-black/60 transition-colors hover:text-brand"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-black/10 bg-white p-7 shadow-xl shadow-black/5 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Full Name *
          </label>
          <input
            id="name"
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
            htmlFor="phone"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={fields.phone}
            onChange={set("phone")}
            className={inputClass(errors.phone)}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-brand">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={set("email")}
            className={inputClass(errors.email)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-1.5 text-xs text-brand">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="interest"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            I&apos;m interested in
          </label>
          <select
            id="interest"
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
            htmlFor="message"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-black/50"
          >
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell us about your requirement -location, budget, timeline…"
            value={fields.message}
            onChange={set("message")}
            className={`${inputClass(errors.message)} resize-none`}
            aria-invalid={!!errors.message}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-brand">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xs text-xs leading-relaxed text-black/45">
          By submitting, you agree to be contacted about your enquiry.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm tracking-wide text-white transition-all duration-200 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
      </div>
    </form>
  );
}
