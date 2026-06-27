import type { ReactNode } from "react";
import ContactForm from "./contact-form";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const PHONE_PRIMARY = "+91 72350 21112";
const PHONE_PRIMARY_TEL = "+917235021112";
const PHONE_SECONDARY = "+91 98366 64511";
const PHONE_SECONDARY_TEL = "+919836664511";
const EMAIL = "Karan.anugupta.gupta291@gmail.com";
const WHATSAPP = "https://wa.me/917235021112";
const ADDRESS_LINE1 = "553, Jessore Road, Opposite Sarajini Naidu College";
const ADDRESS_LINE2 = "Kolkata – 700028, West Bengal";
const MAPS_QUERY =
  "553 Jessore Road, Opposite Sarojini Naidu College, Kolkata 700028";

type Service = {
  title: string;
  blurb: string;
  icon: ReactNode;
};

const services: Service[] = [
  {
    title: "Banking Services",
    blurb:
      "Account opening, banking assistance and end-to-end financial liaison.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 9 12 4l9 5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 9.5v8.5M9 9.5v8.5M15 9.5v8.5M20 9.5v8.5M3 21h18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Loan Services",
    blurb:
      "Home, business, personal & mortgage loans arranged with the best rates.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 17c2.5 1.5 5 1.5 7.5.5 1.5-.6 3-.6 4.5 0M5 14c4-1 6 .5 9-.5l5-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="8"
          r="3.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M12 6.5v3M11 7.6h1.6a.7.7 0 0 1 0 1.4H11"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Builders",
    blurb:
      "Construction & real-estate development handled with trusted execution.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 21V8l6-3v4l5-3v5l7-3v13H3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M7 12v0M7 16v0M12 12v0M12 16v0M17 13v0M17 17v0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Company Registration",
    blurb:
      "Pvt Ltd, LLP, partnership & proprietorship registration, start to finish.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 3h8l4 4v14H6V3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M14 3v4h4M9 12h6M9 16h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Travel Services",
    blurb: "Flight, visa & holiday bookings for business and personal travel.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M21 16.5 3 11l2-2 6 1.2 5-5.2c.7-.7 2-.6 2.4.4.3.8 0 1.5-.6 2.1l-4 4 1 6-1.3 1.3-2-3.4-2.5 2.5.2 2-1.3.6-1.4-3.3-3.3-1.4.6-1.3 2 .2 2.5-2.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "CA Services",
    blurb:
      "Chartered Accountant support: audits, accounting & compliance advisory.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M14.5 9.2a2.6 2.6 0 1 0 0 5.6M8.5 8v8M8.5 8h1.8a2.2 2.2 0 0 1 0 4.4H8.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Income Tax Return (ITR)",
    blurb:
      "Accurate ITR filing for individuals & businesses, maximising refunds.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="3"
          width="14"
          height="18"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 2.5h6v2H9zM8.5 9h7M8.5 13h7M8.5 17h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "IT Enabled Services",
    blurb:
      "Digital solutions, online filings & technology-driven business support.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M8 20h8M12 16v4M8.5 8l2 2-2 2M13 12h2.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "GST Services",
    blurb:
      "GST registration, monthly returns & reconciliation handled hassle-free.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 3h12v18l-2-1.3-2 1.3-2-1.3L10 21l-2-1.3L6 21V3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 9h6M9 13h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Digital Signature",
    blurb:
      "Class-3 DSC issuance for tendering, filings & secure online authentication.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="9"
          y="3"
          width="6"
          height="11"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M11 6h2M12 14v3M9 17h6l1.5 4h-9L9 17Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

const stats = [
  { value: "360+", label: "Services in Finance & Taxation" },
  { value: "10+", label: "Specialised Verticals" },
  { value: "100%", label: "Compliance-First Approach" },
  { value: "1-on-1", label: "Personalised Advisory" },
];

const reasons = [
  {
    title: "One desk, every service",
    body: "From a loan to a company registration to your annual ITR — handle 360+ finance & taxation needs without running between offices.",
  },
  {
    title: "Compliance you can trust",
    body: "Returns, registrations and certificates are filed accurately and on time, keeping you fully compliant with current regulations.",
  },
  {
    title: "Local presence, real support",
    body: "Based on Jessore Road, Kolkata — reachable on call or WhatsApp with straight answers and genuine follow-through.",
  },
  {
    title: "Transparent & professional",
    body: "Clear scope, honest guidance and confidential handling of your financial and business documents at every step.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Monogram({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 font-display font-bold text-navy-950 ${className}`}
    >
      <span className="leading-none tracking-tight">BG</span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
        <span className="h-px w-6 bg-gold-500" />
        {eyebrow}
        <span className="h-px w-6 bg-gold-500" />
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold sm:text-4xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-7 ${
            light ? "text-cream/70" : "text-ink-soft"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* ---------------- Header ---------------- */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <Monogram className="h-10 w-10 text-lg" />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-wide text-cream">
                BHOLA GUPTA
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-gold-400">
                Financial &amp; Tax Consultant
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-cream/75 transition hover:text-gold-400"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${PHONE_PRIMARY_TEL}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 text-sm font-semibold text-navy-950 shadow-soft transition hover:from-gold-400 hover:to-gold-300"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current"
              aria-hidden="true"
            >
              <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z" />
            </svg>
            <span className="hidden sm:inline">Call Now</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <main id="top" className="flex flex-1 flex-col">
        {/* ---------------- Hero ---------------- */}
        <section className="relative overflow-hidden bg-navy-950 text-cream">
          {/* decorative glows + skyline */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-navy-700/40 blur-3xl" />
          </div>

          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
            <div className="animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                Maa Vidyalaxmi Nandini Enterprise
              </span>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
                Bhola Gupta
                <span className="mt-2 block bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
                  Builders, Financial &amp; Tax Consultant
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">
                Banking, Loans, GST, ITR, CA Services, Company Registration,
                Builders, Travel &amp; IT-enabled solutions — all under one
                trusted roof in Kolkata.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-3.5 font-semibold text-navy-950 shadow-card transition hover:from-gold-400 hover:to-gold-300"
                >
                  Get a Free Consultation
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-7 py-3.5 font-semibold text-cream transition hover:border-gold-400 hover:text-gold-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.14 6.44 2.14 11.9c0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm5.78 13.73c-.21.58-1.2 1.11-1.68 1.18-.43.06-.97.09-1.56-.1-.36-.11-.82-.26-1.41-.52-2.48-1.07-4.11-3.57-4.23-3.74-.12-.16-1.01-1.34-1.01-2.56 0-1.22.63-1.82.86-2.07.23-.25.49-.31.66-.31h.48c.15.01.36-.05.56.43.21.5.71 1.73.77 1.85.06.12.1.26.02.43-.08.16-.12.27-.25.41-.12.14-.26.32-.37.43-.12.12-.25.25-.11.5.15.25.64 1.06 1.38 1.72.94.84 1.74 1.11 1.99 1.23.25.12.4.1.54-.06.15-.17.63-.72.79-.97.17-.25.33-.21.56-.13.22.09 1.44.69 1.69.81.25.12.41.18.47.28.07.11.07.6-.14 1.18Z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream/60">
                <a
                  href={`tel:${PHONE_PRIMARY_TEL}`}
                  className="flex items-center gap-2 transition hover:text-gold-300"
                >
                  <span className="text-gold-400">●</span> {PHONE_PRIMARY}
                </a>
                <span className="flex items-center gap-2">
                  <span className="text-gold-400">●</span> Jessore Road, Kolkata
                </span>
              </div>
            </div>

            {/* Brand emblem card */}
            <div className="animate-rise [animation-delay:120ms]">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-900 to-navy-950 p-8 shadow-card">
                <div className="flex flex-col items-center text-center">
                  <Monogram className="h-24 w-24 text-4xl shadow-card" />
                  <h3 className="mt-6 font-display text-2xl font-bold text-cream">
                    Bhola Gupta
                  </h3>
                  <p className="mt-1 text-sm uppercase tracking-[0.16em] text-gold-400">
                    Builders • Financial • Tax
                  </p>

                  <div className="mt-7 w-full rounded-2xl border border-gold-500/20 bg-navy-950/60 p-5">
                    <div className="font-display text-4xl font-extrabold text-gold-400">
                      360<span className="text-gold-300">+</span>
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-[0.15em] text-cream/60">
                      Services related to
                      <br /> Finance &amp; Taxation
                    </div>
                  </div>
                </div>

                {/* skyline */}
                <svg
                  viewBox="0 0 320 60"
                  className="mt-6 w-full text-gold-500/25"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="0" y="34" width="22" height="26" />
                  <rect x="26" y="22" width="18" height="38" />
                  <rect x="48" y="40" width="16" height="20" />
                  <rect x="68" y="14" width="22" height="46" />
                  <rect x="94" y="30" width="16" height="30" />
                  <rect x="114" y="24" width="24" height="36" />
                  <rect x="142" y="8" width="18" height="52" />
                  <rect x="164" y="34" width="18" height="26" />
                  <rect x="186" y="20" width="24" height="40" />
                  <rect x="214" y="38" width="16" height="22" />
                  <rect x="234" y="16" width="22" height="44" />
                  <rect x="260" y="30" width="18" height="30" />
                  <rect x="282" y="24" width="20" height="36" />
                  <rect x="306" y="36" width="14" height="24" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Stats strip ---------------- */}
        <section className="border-y border-gold-500/20 bg-cream-deep">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-5 py-10 sm:px-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-bold text-navy-800 sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-soft sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- About ---------------- */}
        <section
          id="about"
          className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
                <span className="h-px w-6 bg-gold-500" /> About Us
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl">
                Maa Vidyalaxmi Nandini Enterprise
              </h2>
              <p className="mt-5 text-base leading-7 text-ink-soft">
                Led by <strong className="text-ink">Bhola Gupta</strong>, Maa
                Vidyalaxmi Nandini Enterprise is a Kolkata-based consultancy
                bringing together builders, financial and tax expertise under a
                single, dependable roof.
              </p>
              <p className="mt-4 text-base leading-7 text-ink-soft">
                Whether you are an individual filing your annual return, a
                business managing GST and compliance, or an entrepreneur
                registering a new company, you get personal, end-to-end guidance
                backed by <strong className="text-ink">360+ services</strong>{" "}
                across finance and taxation.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Builder & Company Registration",
                  "Banking & Loan Assistance",
                  "GST, ITR & CA Services",
                  "Travel & IT-Enabled Solutions",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-0.5 h-5 w-5 flex-none text-gold-600"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <path
                        d="m8 12 2.5 2.5L16 9"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-navy-800/10 bg-white p-8 shadow-card">
                <h3 className="font-display text-xl font-bold text-ink">
                  A single point of contact for your finances
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">
                  No more juggling multiple agents and offices. From your first
                  enquiry to filing and follow-up, one trusted consultant
                  manages it for you.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    { k: "Transparent", v: "Clear scope & honest advice" },
                    { k: "Confidential", v: "Your documents stay private" },
                    { k: "On-time", v: "Filings before the deadline" },
                    { k: "Reachable", v: "Call or WhatsApp anytime" },
                  ].map((c) => (
                    <div key={c.k} className="rounded-2xl bg-cream p-4">
                      <div className="font-semibold text-navy-800">{c.k}</div>
                      <div className="mt-1 text-xs text-ink-soft">{c.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section id="services" className="bg-cream-deep py-20 lg:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Our Services"
              title="Everything your finances need"
              subtitle="Ten specialised verticals, one trusted team — choose a service to get started."
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="group flex flex-col rounded-2xl border border-navy-800/10 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-card"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition group-hover:bg-gradient-to-br group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
                    {s.icon}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {s.blurb}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 font-semibold text-cream transition hover:bg-navy-800"
              >
                Enquire about a service
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- Why choose us ---------------- */}
        <section id="why" className="bg-navy-950 py-20 text-cream lg:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Trusted, transparent, and always reachable"
              subtitle="The reasons clients across Kolkata rely on Bhola Gupta for their financial and taxation needs."
              light
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <div
                  key={r.title}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-gold-500/40"
                >
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gold-500/40 font-display font-bold text-gold-400">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-cream">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-cream/70">
                      {r.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section
          id="contact"
          className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24"
        >
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's talk about your requirement"
            subtitle="Reach out by call, WhatsApp or the form below — we usually respond the same day."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* contact info */}
            <div className="flex flex-col gap-5">
              <div className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg font-bold text-ink">
                  Contact details
                </h3>
                <ul className="mt-5 flex flex-col gap-5 text-sm">
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-navy-950 text-gold-400">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z" />
                      </svg>
                    </span>
                    <div>
                      <div className="font-medium text-ink-soft">Phone</div>
                      <a
                        href={`tel:${PHONE_PRIMARY_TEL}`}
                        className="block font-semibold text-ink hover:text-gold-600"
                      >
                        {PHONE_PRIMARY}
                      </a>
                      <a
                        href={`tel:${PHONE_SECONDARY_TEL}`}
                        className="block font-semibold text-ink hover:text-gold-600"
                      >
                        {PHONE_SECONDARY}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-navy-950 text-gold-400">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="5"
                          width="18"
                          height="14"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                        <path
                          d="m4 7 8 6 8-6"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <div className="font-medium text-ink-soft">Email</div>
                      <a
                        href={`mailto:${EMAIL}`}
                        className="block break-all font-semibold text-ink hover:text-gold-600"
                      >
                        {EMAIL}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-navy-950 text-gold-400">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="10"
                          r="2.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </span>
                    <div>
                      <div className="font-medium text-ink-soft">Office</div>
                      <p className="font-semibold text-ink">{ADDRESS_LINE1}</p>
                      <p className="font-semibold text-ink">{ADDRESS_LINE2}</p>
                    </div>
                  </li>
                </ul>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-600 hover:text-gold-500"
                >
                  Open in Google Maps
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="overflow-hidden rounded-2xl border border-navy-800/10 shadow-soft">
                <iframe
                  title="Office location map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`}
                  className="h-56 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* form */}
            <div className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">
                Send an enquiry
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                Fill in the details and we'll continue the conversation on
                WhatsApp.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-navy-950 text-cream">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <Monogram className="h-11 w-11 text-lg" />
                <div className="leading-tight">
                  <div className="font-display text-base font-bold text-cream">
                    BHOLA GUPTA
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-gold-400">
                    Maa Vidyalaxmi Nandini Enterprise
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-7 text-cream/60">
                Builders, financial &amp; tax consultancy offering 360+ services
                in finance and taxation from Jessore Road, Kolkata.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-gold-400">
                Quick Links
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-cream/70">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition hover:text-gold-300">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-gold-400">
                Reach Us
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-cream/70">
                <li>
                  <a
                    href={`tel:${PHONE_PRIMARY_TEL}`}
                    className="transition hover:text-gold-300"
                  >
                    {PHONE_PRIMARY}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-gold-300"
                  >
                    WhatsApp
                  </a>
                </li>
                <li className="break-all">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="transition hover:text-gold-300"
                  >
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream/50 sm:flex-row">
            <p>
              © {2026} Maa Vidyalaxmi Nandini Enterprise. All rights reserved.
            </p>
            <p>
              Bhola Gupta — Builders, Financial &amp; Tax Consultant, Kolkata.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
