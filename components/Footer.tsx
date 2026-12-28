"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";

// Brand icons as inline SVG -lucide-react no longer ships brand logos.
const ICON_PATHS = {
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
} as const;

function BrandIcon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

type FooterChild = { label: string; href: string };
type FooterItem = { label: string; href?: string; children?: FooterChild[] };

const NAV_ITEMS: FooterItem[] = [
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
      { label: "Gallery", href: "/gallery" },
      { label: "Awards", href: "/awards" },
      { label: "PMR Reports", href: "/pmr-reports" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
];

const SOCIALS: {
  label: string;
  href: string;
  icon: keyof typeof ICON_PATHS;
}[] = [
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/company/tharwaniinfrastructures",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/tharwani.infra/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/tharwaniinfrastructures/",
    icon: "facebook",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCJXxQ3eDWwsZMeCIArAIVlg",
    icon: "youtube",
  },
];

const linkClass = (active: boolean) =>
  [
    "text-sm tracking-wide transition-colors duration-200",
    active ? "text-brand" : "text-black/70 hover:text-brand",
  ].join(" ");

export default function Footer({ year }: { year: number }) {
  const pathname = usePathname();
  const isActive = (href?: string) =>
    !!href && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <footer className="mt-auto border-t border-black/10 bg-white">
      <div className="site-container py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex flex-col leading-none"
              aria-label="Tharwani Infrastructures -Home"
            >
              <Image
                src="/tharwani-logo.png"
                alt="Tharwani Infrastructures"
                width={120}
                height={40}
              />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-black/60">
              Building landmark residential and commercial spaces with a
              commitment to quality, transparency and on-time delivery.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black/60 transition-colors duration-200 hover:border-brand hover:text-brand"
                >
                  <BrandIcon name={icon} />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className=" text-sm tracking-[0.2em] text-black">
              GET IN TOUCH
            </h2>
            <address className="mt-5 flex flex-col gap-4 not-italic text-sm text-black/60">
              <span className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  Tharwani Infrastructures,
                  <br />
                  Near Sanjeevni Eye Clinic, Kalyan - Ambernath Road,
                  <br />
                  Ulhasnagar - 421003.
                </span>
              </span>
              <Link
                href="tel:+919766637979"
                className="flex items-center gap-3 transition-colors duration-200 hover:text-brand"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                +91 97666 37979
              </Link>
              <Link
                href="mailto:sales@tharwaniinfrastructures.com"
                className="flex items-start gap-3 break-all transition-colors duration-200 hover:text-brand"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                sales@tharwaniinfrastructures.com
              </Link>
            </address>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className=" text-sm tracking-[0.2em] text-black">
              QUICK LINKS
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_ITEMS.filter((item) => item.href).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href!}
                    className={linkClass(isActive(item.href))}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Projects & Explore */}
          <div>
            <h2 className=" text-sm tracking-[0.2em] text-black">
              PROJECTS
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_ITEMS.filter((item) => item.children)
                .flatMap((item) => item.children!)
                .map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      className={linkClass(isActive(child.href))}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm text-black/60">
            Have a project in mind? Let&apos;s build something great together.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex shrink-0 items-center rounded-full bg-brand px-6 py-3 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-black"
          >
            Make an Enquiry
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/10">
        <div className="site-container flex flex-col items-center justify-between gap-2 py-5 text-xs tracking-wide text-black/45 sm:flex-row">
          <p>
            © {year} Tharwani Infrastructures. All rights
            reserved.
          </p>
          <p>Managed by Savoire Media</p>
        </div>
      </div>
    </footer>
  );
}
