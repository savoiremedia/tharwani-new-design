"use client";

import { useState, type FormEvent } from "react";
import { Check, Paperclip, Send } from "lucide-react";
import Reveal from "@/components/Reveal";

const roles = [
  "Interior Supervisors / Engineers",
  "Admin Executive",
  "Sales Coordinator & Assistant to HR",
  "Civil Engineer",
  "CRM Team Leader / Head of Department",
  "Closing Manager",
  "Site Supervisor",
  "Purchase Manager",
  "Pre Sales – Team Lead",
  "General Application",
];

const inputClass =
  "w-full rounded-2xl  border border-black/15 bg-white px-4 py-3.5 text-sm text-black placeholder:text-black/35 outline-none transition-all duration-300 focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function ApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="apply" className="bg-white py-12 sm:py-16 md:py-20 lg:py-28  sm:px-6">
      <div className="site-container grid gap-8 sm:gap-10 md:gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
          
            <h2 className="text-2xl leading-tight font-semibold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
              Your next chapter
              <span className="block text-brand">starts with one form.</span>
            </h2>
            <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base leading-relaxed text-black/60">
              Tell us where you'd thrive. Our HR team responds to every
              application within 5 working days.
            </p>
          
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="rounded-2xl sm:rounded-3xl border border-black/10 bg-white p-4 sm:p-6 shadow-md md:p-8 lg:p-9">
            {submitted ? (
              <div className="flex flex-col items-center py-8 sm:py-10 md:py-12 text-center">
                <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-brand text-white animate-[popIn_.5s_cubic-bezier(.16,1,.3,1)]">
                  <Check size={24} strokeWidth={2} className="sm:w-7 sm:h-7" />
                </span>
                <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-semibold text-black">
                  Application received
                </h3>
                <p className="mt-2 sm:mt-2.5 max-w-sm text-xs sm:text-sm leading-relaxed text-black/60 px-4">
                  Thank you - your details are with our HR team. We'll reach
                  out within 5 working days if there's a match.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 sm:mt-7 text-xs sm:text-sm font-medium text-brand transition-colors hover:text-black"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium tracking-wide text-black/65">
                      Full name *
                    </span>
                    <input
                      required
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium tracking-wide text-black/65">
                      Phone *
                    </span>
                    <input
                      required
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium tracking-wide text-black/65">
                    Email *
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium tracking-wide text-black/65">
                    Role of interest *
                  </span>
                  <select
                    required
                    name="role"
                    defaultValue=""
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled>
                      Select a role
                    </option>
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium tracking-wide text-black/65">
                    Why Tharwani?
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="A few lines about you and what you're looking for…"
                    className={`${inputClass} resize-none`}
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-dashed border-black/20 px-3 sm:px-4 py-3 sm:py-3.5 text-xs sm:text-sm text-black/50 transition-colors duration-300 hover:border-brand hover:text-black">
                  <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5 truncate">
                    <Paperclip size={14} strokeWidth={1.8} className="shrink-0 sm:w-[15px] sm:h-[15px]" />
                    <span className="truncate">
                      {fileName || "Attach your resume (PDF)"}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-black/5 px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-medium text-black/70">
                    Browse
                  </span>
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(event) =>
                      setFileName(event.target.files?.[0]?.name ?? "")
                    }
                  />
                </label>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-black"
                >
                  Submit Application
                  <Send size={14} strokeWidth={1.8} className="sm:w-[15px] sm:h-[15px]" />
                </button>
                <p className="text-center text-[10px] sm:text-[11px] text-black/40 px-2">
                  By applying you agree to be contacted about this opportunity.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
