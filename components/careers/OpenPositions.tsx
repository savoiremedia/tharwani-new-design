"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, MapPin, Timer } from "lucide-react";
import Reveal from "@/components/Reveal";
import Link from "next/link";

type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  qualifications?: string;
  applyNote?: string;
};

const jobs: Job[] = [
  {
    id: "interior-supervisors-engineers",
    title: "Interior Supervisors / Engineers",
    department: "Site & Projects",
    location: "Ulhasnagar (Head Office)",
    type: "Full-time",
    summary:
      "All types of interior & exterior execution -brick work, plaster, PCC, IPS waterproofing, carpentry, dry wall, POP, paint, wallpaper, flooring & cladding and facade work.",
    responsibilities: [
      "Execute interior/exterior finishing: tiles, marble, granite, Kota, Kadapa flooring & cladding",
      "Supervise civil works -brick work, plaster, PCC, IPS waterproofing",
      "Project planning & management of commercial and residential buildings",
      "Deliver luxury apartments, villas, corporate offices, clubhouses and landscape finishes",
    ],
    applyNote:
      "Walk-in interviews at Tharwani Infrastructures -1st floor, near Sanjeevani Eye Clinic, next to Krunk Hotel, Shanti Nagar, Ulhasnagar 421003 (nearby station: Vithalwadi). Between 12:30 noon to 5 pm. Meet the HR Manager. Or send your resume to 8550998503 / hr@tharwaniinfrastructures.com",
  },
  {
    id: "admin-executive",
    title: "Admin Executive",
    department: "Admin & Operations",
    location: "Kalyan",
    type: "Full-time",
    summary:
      "Manage office administration end to end -supplies, safety, budgets, vendor contracts and workspace maintenance.",
    responsibilities: [
      "Manage office supplies, equipment and workspace maintenance",
      "Oversee repairs, safety measures and regulatory compliance",
      "Manage administrative budgets; reconcile payments with invoices",
      "Negotiate service contracts and coordinate vendors for procurement",
      "Plan meetings, events and travel; maintain records and filing systems",
      "Monitor payment schedules and daily attendance records for manpower services",
    ],
  },
  {
    id: "sales-coordinator-hr-assistant",
    title: "Sales Coordinator & Assistant to HR",
    department: "Admin & Operations",
    location: "Kalyan",
    type: "Full-time",
    summary:
      "Front-desk and sales-office operations -call handling, client visits, documentation and HR assistance.",
    responsibilities: [
      "Manage incoming/outgoing calls and direct them to the right person",
      "Greet clients and visitors; maintain the visitors' log",
      "Handle bookings for meetings and conference rooms",
      "Update monthly call-log reports and enter data in the SFDC system",
      "Arrange site visits and manage email correspondence",
      "Supervise housekeeping of the reception area and support HR tasks",
    ],
  },
  {
    id: "civil-engineer",
    title: "Civil Engineer",
    department: "Site & Projects",
    location: "Kalyan",
    type: "Full-time",
    summary:
      "Skilled Civil Engineer with strong knowledge of construction practices, site execution and structural design for real estate projects.",
    responsibilities: [
      "Oversee and monitor day-to-day site operations",
      "Coordinate with contractors, architects and vendors",
      "Ensure quality control, safety standards and project timelines",
      "Prepare project reports, estimates and technical documentation",
    ],
  },
  {
    id: "crm-team-leader",
    title: "CRM Team Leader / Head of Department",
    department: "Sales & CRM",
    location: "Ulhasnagar (Head Office)",
    type: "Full-time",
    summary:
      "Lead our CRM functions -daily cheque clearance, payment entries, collections and exceptional customer service.",
    responsibilities: [
      "Oversee cheque clearance and payment entries (NEFT/RTGS/Cheque)",
      "Call customers for payment collections and handle related queries",
      "Generate and dispatch payment receipts; send daily collection reports",
      "Manage possession activities and important customer communications",
      "Coordinate with legal, accounts, administration and banks",
    ],
    qualifications:
      "Bachelor's degree in Business Administration, Finance or related field · 6–8 years in CRM or customer service roles · Proficiency in CRM software (SFDC) and Microsoft Office",
  },
  {
    id: "closing-manager",
    title: "Closing Manager",
    department: "Admin & Operations",
    location: "Kalyan, Badlapur & Titwala",
    type: "Full-time",
    summary:
      "Results-driven Closing Manager to lead the entire closing process for our residential projects, from booking to possession.",
    responsibilities: [
      "Manage the booking-to-possession process efficiently and on schedule",
      "Ensure legal and policy compliance across all closing activities",
      "Collaborate with sales, legal and finance teams to resolve issues",
      "Keep clients updated and address concerns promptly",
      "Documentation, reporting and proactive issue resolution",
    ],
    qualifications:
      "Bachelor's in Business, Real Estate, Finance or related field · 3–5 years in a Closing Manager position · Strong leadership, communication and problem-solving skills",
  },
  {
    id: "site-supervisor",
    title: "Site Supervisor",
    department: "Site & Projects",
    location: "Kalyan, Badlapur & Titwala",
    type: "Full-time",
    summary:
      "Oversee construction activity at project sites -RCC and finishing -ensuring quality, safety and timely completion.",
    responsibilities: [
      "RCC: supervise concreting, plastering, plumbing and electrical work; report defects",
      "Maintain records of labor, materials and daily progress reports",
      "Ensure safety protocols and control material wastage",
      "Finishing: supervise interior works for quality finishing as per standards",
      "Manage finishing manpower, inventory and submit monthly MIS reports",
    ],
    qualifications:
      "Minimum 2–3 years proven experience as a Site Supervisor · Diploma or any graduation · Knowledge of construction methods, safety protocols; interior design knowledge is a plus",
  },
  {
    id: "purchase-manager",
    title: "Purchase Manager",
    department: "Admin & Operations",
    location: "Kalyan, Badlapur & Titwala",
    type: "Full-time",
    summary:
      "Own our purchasing functions -vendor compliance, quality assurance and cost-effective purchasing strategies.",
    responsibilities: [
      "Vendor identification, benchmarking, onboarding and price discovery",
      "Negotiate advantageous terms with external vendors and manufacturers",
      "Bill processing and liaison with the accounts team for payments",
      "Evaluate vendors on KRAs and KPIs with the QA team",
      "Ensure compliance with legal requirements and purchasing guidelines",
    ],
    qualifications:
      "Minimum 3–5 years as a Purchase Manager in the real estate industry · Strong negotiation and vendor management skills",
  },
  {
    id: "pre-sales-team-lead",
    title: "Pre Sales – Team Lead",
    department: "Sales & CRM",
    location: "Ulhasnagar (Head Office)",
    type: "Full-time",
    summary:
      "Manage and coordinate pre-sales activities -lead generation, coordination, relationship management and reporting.",
    responsibilities: [
      "Respond to online customer queries and divert them to the toll-free number",
      "Transfer every lead accurately to the respective sales manager",
      "Schedule client site visits in coordination with the sales manager",
      "Attend property exhibitions and trade fairs as required",
      "Prepare weekly MIS reports and generate CRM reports",
    ],
    qualifications:
      "Minimum 3 years of experience in pre-sales or a related field · Proficiency in CRM software and Microsoft Office",
  },
];

const departments = ["All", "Site & Projects", "Sales & CRM", "Admin & Operations"];

export default function OpenPositions() {
  const [active, setActive] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      active === "All" ? jobs : jobs.filter((job) => job.department === active),
    [active],
  );

  return (
    <section id="open-roles" className="bg-white py-20 lg:py-28">
      <div className="site-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        
          <Reveal delay={100} className="lg:col-span-8">
            <h2 className="max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
              Bring your talent, build your future -and grow with a team that
              believes in you.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-wrap gap-2">
            {departments.map((department) => (
              <button
                key={department}
                type="button"
                onClick={() => setActive(department)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                  active === department
                    ? "bg-brand text-white"
                    : "text-black/55 hover:text-black"
                }`}
              >
                {department}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 border-t border-black/10">
          {filtered.map((job, index) => {
            const isOpen = openId === job.id;
            return (
              <Reveal key={job.id} delay={index * 50}>
                <div className="border-b border-black/10">
                  <div className="flex flex-col md:flex-row items-start justify-between gap-6 py-7">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : job.id)}
                      aria-expanded={isOpen}
                      className="group min-w-0 flex-1 text-left"
                    >
                      <h3 className="text-lg font-semibold tracking-tight text-black transition-colors group-hover:text-brand sm:text-xl">
                        {job.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-black/55">
                        {job.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-black/45">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} strokeWidth={1.8} />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Timer size={13} strokeWidth={1.8} />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-black/50 transition-colors group-hover:text-brand">
                          {isOpen ? "Hide details" : "Job details"}
                          <ChevronDown
                            size={13}
                            strokeWidth={1.8}
                            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </span>
                      </div>
                    </button>

                    <Link
                      href="#apply"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-xs font-medium tracking-wide text-white transition-colors duration-300 hover:bg-black"
                    >
                      Apply
                      <ArrowUpRight size={13} strokeWidth={1.8} />
                    </Link>
                  </div>

                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mb-7  rounded-2xl bg-black/[0.03] p-6">
                        <h4 className="text-xs font-semibold tracking-[0.15em] text-black/70 uppercase">
                          Key Responsibilities
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm text-black/60"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-black/40" />
                              {item}
                            </li>
                          ))}
                        </ul>

                        {job.qualifications && (
                          <>
                            <h4 className="mt-5 text-xs font-semibold tracking-[0.15em] text-black/70 uppercase">
                              Qualifications & Experience
                            </h4>
                            <p className="mt-2.5 text-sm leading-relaxed text-black/60">
                              {job.qualifications}
                            </p>
                          </>
                        )}

                        {job.applyNote && (
                          <div className="mt-5 rounded-2xl border border-black/10 bg-white p-4">
                            <p className="text-xs font-semibold tracking-[0.15em] text-black/70 uppercase">
                              How to Apply
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-black/65">
                              {job.applyNote}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 text-sm text-black/50">
            Don&apos;t see your role?{" "}
            <a
              href="#apply"
              className="font-medium text-black underline underline-offset-4 decoration-black/30 hover:decoration-black"
            >
              Send an open application
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
