import Image from "next/image";
import Link from "next/link";
import { LEGAL_LINKS, NAV_LINKS, SITE_CONFIG } from "@/lib/site-data";
import { buildDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { GoogleIcon } from "./GoogleIcon";
import { SocialPlatformIcon } from "./SocialIcons";

export function Footer() {
  const defaultWaUrl = buildDefaultWhatsAppUrl();

  return (
    <footer className="bg-primary text-on-primary pt-section-sm pb-24 sm:pb-16 border-t border-accent/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl">
        {/* Brand Column */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-3">
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={64}
              height={64}
              className="h-14 w-14 lg:h-16 lg:w-16 rounded-full object-cover shrink-0"
            />
            <div>
              <p className="font-headline text-title-lg lg:text-headline-sm text-on-primary">
                {SITE_CONFIG.businessName}
              </p>
              <p className="font-body text-body-sm text-accent italic">
                {SITE_CONFIG.tagline}
              </p>
            </div>
          </div>
          <p className="font-body text-body-sm text-on-primary/80">
            {SITE_CONFIG.location.fullAddress}
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <span className="font-label text-label-sm text-accent uppercase tracking-wider">
              Follow Us
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  title={item.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-on-primary/25 bg-on-primary/5 text-on-primary/85 hover:border-accent hover:bg-accent hover:text-on-accent hover:-translate-y-0.5 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <SocialPlatformIcon id={item.id} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Navigation */}
        <nav
          aria-label="Footer Quick Links"
          className="md:col-span-4 lg:col-span-2 flex flex-col gap-gutter-sm"
        >
          <span className="font-label text-label-md text-accent uppercase tracking-wider">
            Quick Links
          </span>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.routeHref}
              href={item.routeHref}
              className="font-body text-body-sm text-on-primary/85 hover:text-accent transition-colors w-fit"
            >
              {item.label === "About"
                ? "About Us"
                : item.label === "Explore"
                  ? "Explore Pithoragarh"
                  : item.label === "Contact"
                    ? "Contact & Booking"
                    : item.label}
            </Link>
          ))}
        </nav>

        {/* Legal Links */}
        <nav
          aria-label="Legal Links"
          className="md:col-span-4 lg:col-span-2 flex flex-col gap-gutter-sm"
        >
          <span className="font-label text-label-md text-accent uppercase tracking-wider">
            LEGAL
          </span>
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-body-sm text-on-primary/85 hover:text-accent transition-colors w-fit"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Host & Booking */}
        <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-accent uppercase tracking-wider">
            Host &amp; Booking
          </span>
          <p className="font-body text-body-sm text-on-primary/85 flex flex-col gap-1">
            <span>
              Call / WhatsApp:{" "}
              <a
                href={SITE_CONFIG.contact.phonePrimaryHref}
                className="hover:text-accent underline-offset-2 hover:underline"
              >
                +91 90123 21223
              </a>
            </span>
            <span>
              Alternate:{" "}
              <a
                href={SITE_CONFIG.contact.phoneAltHref}
                className="hover:text-accent underline-offset-2 hover:underline"
              >
                +91 75792 92593
              </a>
            </span>
          </p>
          <p className="font-body text-body-sm text-on-primary/85">
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="hover:text-accent underline-offset-2 hover:underline"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[42px] px-6 py-2.5 rounded-md bg-accent border border-[#D9B370]/60 text-on-accent font-label text-label-md font-bold tracking-[0.02em] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.45)] hover:bg-[#D4AA63] hover:border-[#E2BE80] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              WhatsApp Booking
            </a>
            <a
              href={SITE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-on-primary/85 hover:text-accent underline-offset-2 hover:underline"
            >
              Google Maps Directions
            </a>
            <a
              href={SITE_CONFIG.location.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-primary/85 hover:text-accent underline-offset-2 hover:underline"
            >
              <GoogleIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Google Reviews</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal, Developer Branding & Tally Website Enquiry Row */}
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-on-primary/15 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-body-sm text-on-primary/75 sm:pr-20">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span>
            © 2026 {SITE_CONFIG.businessName}. All rights reserved.
          </span>
          <span className="text-xs text-on-primary/60">
            {SITE_CONFIG.developerCredit.prefix}
            <a
              href={SITE_CONFIG.developerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-on-primary underline-offset-2 hover:underline transition-colors duration-state-change"
            >
              {SITE_CONFIG.developerCredit.name}
            </a>
          </span>
          <a
            href={SITE_CONFIG.developerCredit.enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-1 rounded border border-accent/65 bg-accent/10 text-accent font-label text-xs hover:bg-accent hover:text-on-accent transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {SITE_CONFIG.developerCredit.enquiryLabel}
          </a>
        </div>

        <span className="font-mono text-xs sm:text-body-sm tabular-nums sm:whitespace-nowrap">
          Check-in: {SITE_CONFIG.timings.checkIn} · Check-out:{" "}
          {SITE_CONFIG.timings.checkOut}
        </span>
      </div>
    </footer>
  );
}
