"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

type NavChild = { label: string; href: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Our Projects",
    children: [
      { label: "All Projects", href: "/our-projects" },
      { label: "Completed Projects", href: "/completed-projects" },
      { label: "Ongoing Projects", href: "/ongoing-projects" },
    ],
  },
  {
    label: "Explore",
    children: [
      { label: "Blogs", href: "/blogs" },
      { label: "Gallery", href: "/gallery" },
      { label: "Awards", href: "/awards" },
      { label: "PMR Reports", href: "/pmr-reports" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={`h-3 w-3 ${className}`}
      strokeWidth={1.75}
    />
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  // Close the mobile panel whenever the route changes (render-phase
  // state adjustment, per React docs -avoids an effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setOpenAccordion(null);
  }

  const isActive = (href?: string) =>
    !!href && (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const isGroupActive = (item: NavItem) =>
    !!item.children?.some((child) => isActive(child.href));

  const linkClass = (active: boolean) =>
    [
      "block rounded-full px-4 py-2 text-sm tracking-wide transition-colors duration-200",
      active
        ? "text-brand"
        : "text-black/75 hover:text-brand",
    ].join(" ");

  const dropdownLinkClass = (active: boolean) =>
    [
      "block rounded-xl px-4 py-2.5 text-sm tracking-wide transition-colors duration-200",
      active
        ? "bg-black/5 text-brand"
        : "text-black/75 hover:bg-black/5 hover:text-brand",
    ].join(" ");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="site-container flex h-16 items-center justify-between gap-6 lg:h-20">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 flex-col leading-none "
          aria-label="Tharwani Infrastructures -Home"
        >
        <Image
          src="/tharwani-logo.png"
          alt="Tharwani Infrastructures"
          width={120}
          height={40}
        />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-4 lg:flex">
          <nav aria-label="Main">
            <ul className="flex items-center">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <li key={item.label} className="group  relative">
                    <button
                      type="button"
                      aria-haspopup="menu"
                      className={`flex items-center gap-1.5 ${linkClass(
                        isGroupActive(item),
                      )}`}
                    >
                      {item.label}
                      <Chevron className="transition-transform duration-300 group-hover:rotate-180" />
                    </button>
                    <div className="invisible absolute left-0 top-full z-50 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="min-w-60 rounded-2xl border border-black/10 bg-white p-2 shadow-2xl shadow-black/15">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={dropdownLinkClass(isActive(child.href))}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href!}
                      className={linkClass(isActive(item.href))}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <Link
            href="/contact-us"
            className="ml-2 inline-flex items-center rounded-full bg-brand px-6 py-2.5 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-black"
          >
            Make an Enquiry
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-black lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" strokeWidth={1.5} />
          ) : (
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-black/10 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="site-container py-4">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <li key={item.label} className="border-b border-black/10">
                  <button
                    type="button"
                    aria-expanded={openAccordion === item.label}
                    className="flex w-full items-center justify-between py-3.5 text-left text-base tracking-wide text-black"
                    onClick={() =>
                      setOpenAccordion((open) =>
                        open === item.label ? null : item.label,
                      )
                    }
                  >
                    {item.label}
                    <Chevron
                      className={`transition-transform duration-300 ${
                        openAccordion === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === item.label && (
                    <ul className="mb-2 ml-3 border-l border-black/15 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`block py-2.5 text-sm tracking-wide ${
                              isActive(child.href)
                                ? "text-brand"
                                : "text-black/70"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.label} className="border-b border-black/10">
                  <Link
                    href={item.href!}
                    className={`block py-3.5 text-base tracking-wide ${
                      isActive(item.href)
                        ? "text-brand"
                        : "text-black/85"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <Link
            href="/contact-us"
            className="mt-6 mb-2 flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-black"
          >
            Make an Enquiry
          </Link>
        </nav>
      </div>
    </header>
  );
}
