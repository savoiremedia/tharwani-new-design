"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Check, ChevronDown, Home, MapPin, Search } from "lucide-react";
import { PROJECTS } from "@/components/projects/data";

/** Every option is derived from the project data we already ship */
const LOCALITIES = [...new Set(PROJECTS.map((p) => p.locality))];
const TYPES = [...new Set(PROJECTS.map((p) => p.type))];
const STATUSES = [...new Set(PROJECTS.map((p) => p.status))];

const SEGMENTS = [
  {
    key: "locality",
    label: "Location",
    icon: MapPin,
    all: "All Locations",
    options: LOCALITIES,
  },
  {
    key: "type",
    label: "Property Type",
    icon: Home,
    all: "All Types",
    options: TYPES,
  },
  {
    key: "status",
    label: "Status",
    icon: Building2,
    all: "Any Status",
    options: STATUSES,
  },
] as const;

type SegmentKey = (typeof SEGMENTS)[number]["key"];

export default function HeroSearch() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState<SegmentKey | null>(null);
  const [values, setValues] = useState<Record<SegmentKey, string>>({
    locality: "All Locations",
    type: "All Types",
    status: "Any Status",
  });

  // Close the open dropdown on outside press or Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setOpen(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (key: SegmentKey, option: string) => {
    setValues((current) => ({ ...current, [key]: option }));
    setOpen(null);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (values.locality !== "All Locations") {
      params.set("locality", values.locality);
    }
    if (values.type !== "All Types") params.set("type", values.type);
    if (values.status !== "Any Status") params.set("status", values.status);
    const query = params.toString();
    router.push(query ? `/our-projects?${query}` : "/our-projects");
  };

  const renderSegment = (index: 0 | 1 | 2): ReactNode => {
    const segment = SEGMENTS[index];
    const Icon = segment.icon;
    const isOpen = open === segment.key;
    const value = values[segment.key];
    const isLast = index === SEGMENTS.length - 1;

    return (
      <div key={segment.key} className="relative min-w-0 sm:flex-1">
        <button
          type="button"
          onClick={() => setOpen(isOpen ? null : segment.key)}
          aria-expanded={isOpen}
          className={`flex w-full cursor-pointer flex-col items-start gap-0.5 rounded-2xl px-4 py-2.5 text-left transition-colors duration-150 hover:bg-black/[0.04] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none sm:rounded-full sm:py-2.5 sm:pl-5 sm:pr-10 ${
            isOpen ? "bg-black/[0.05]" : ""
          } ${
            // Dividers: after Location/Type on sm+, before Status on mobile
            segment.key === "locality" || segment.key === "type"
              ? "sm:border-r sm:border-black/10"
              : "border-l border-black/10 sm:border-l-0"
          }`}
        >
          <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-black/45 uppercase">
            <Icon className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            {segment.label}
          </span>
          <span className="w-full truncate text-sm font-semibold text-black">
            {value}
          </span>
          <ChevronDown
            className={`absolute top-1/2 right-3.5 hidden h-4 w-4 -translate-y-1/2 text-black/40 transition-transform duration-200 sm:block ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key={segment.key}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              style={{
                transformOrigin: isLast ? "bottom right" : "bottom left",
              }}
              className={`absolute bottom-[calc(100%+12px)] z-50 min-w-[240px] max-w-[calc(100vw-2rem)] rounded-2xl border border-black/10 bg-white p-1.5 shadow-2xl ${
                isLast ? "right-0" : "left-0"
              }`}
            >
            {[segment.all, ...segment.options].map((option) => {
              const selected = value === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => select(segment.key, option)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 hover:bg-cream focus-visible:bg-cream focus-visible:outline-none ${
                    selected ? "bg-cream/60 text-espresso" : "text-black/75"
                  }`}
                >
                  <span className="truncate">{option}</span>
                  {selected && (
                    <Check
                      className="h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <motion.form
      ref={formRef}
      onSubmit={onSubmit}
      role="search"
      aria-label="Find a Tharwani project"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.35 }}
      className="mx-auto w-full max-w-4xl rounded-3xl bg-white p-2 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.28)] ring-1 ring-black/10 sm:flex sm:items-center sm:gap-1 sm:rounded-full"
    >
      {/* Location — its own full-width row on mobile */}
      {renderSegment(0)}

      {/* Type + Status share a row on mobile, become equal pill segments on sm+ */}
      <div className="mt-1 grid grid-cols-2 gap-1 sm:mt-0 sm:contents">
        {renderSegment(1)}
        {renderSegment(2)}
      </div>

      <button
        type="submit"
        aria-label="Search projects"
        className="mt-1.5 flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-6 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-espresso focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:mt-0 sm:ml-1 sm:h-12 sm:w-12 sm:rounded-full sm:px-0"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
        <span className="sm:hidden" aria-hidden="true">
          Search projects
        </span>
      </button>
    </motion.form>
  );
}
