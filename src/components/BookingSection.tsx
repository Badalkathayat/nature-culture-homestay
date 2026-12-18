import { Mail, MessageCircle, Navigation, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { buildDefaultWhatsAppUrl } from "@/lib/whatsapp";
import { BookingForm } from "./BookingForm";
import { SocialPlatformIcon } from "./SocialIcons";

export function BookingSection() {
  const defaultWaUrl = buildDefaultWhatsAppUrl();

  return (
    <section
      id="booking"
      className="py-section-sm lg:py-section-lg bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        {/* Contact & Policies Column */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              Reservations &amp; Enquiries
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Plan Your Stay With Us
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Reach out directly to{" "}
              <strong className="text-on-surface font-bold">
                {SITE_CONFIG.contact.person}
              </strong>{" "}
              via WhatsApp, phone, or email to check room availability and
              confirm your dates.
            </p>
          </div>

          {/* Check-in & Check-out Card */}
          <div className="bg-surface-low border border-outline-variant rounded-md p-gutter-md lg:p-gutter-lg grid grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-secondary uppercase">
                Check-in
              </span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                {SITE_CONFIG.timings.checkIn}
              </span>
            </div>
            <div className="flex flex-col gap-1 border-l border-outline-variant pl-gutter-md">
              <span className="font-label text-label-sm text-secondary uppercase">
                Check-out
              </span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                {SITE_CONFIG.timings.checkOut}
              </span>
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-secondary uppercase">
                Contact Person
              </span>
              <span className="font-headline text-headline-sm text-on-surface">
                {SITE_CONFIG.contact.person}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-secondary uppercase">
                Phone &amp; WhatsApp
              </span>
              <div className="font-mono text-mono-md text-on-surface tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={SITE_CONFIG.contact.phonePrimaryHref}
                  className="hover:text-primary underline-offset-2 hover:underline"
                >
                  {SITE_CONFIG.contact.phonePrimary}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_CONFIG.contact.phoneAltHref}
                  className="hover:text-primary underline-offset-2 hover:underline"
                >
                  {SITE_CONFIG.contact.phoneAlt}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-secondary uppercase">
                Email
              </span>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="font-body text-body-md text-on-surface hover:text-primary underline-offset-2 hover:underline break-all"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded bg-primary border border-primary text-on-primary font-label text-label-md shadow-sm transition-all duration-state-change hover:bg-secondary hover:border-secondary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <MessageCircle
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={SITE_CONFIG.contact.phonePrimaryHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded border border-primary/40 bg-surface-low text-primary font-label text-label-md shadow-sm transition-all duration-state-change hover:border-primary hover:bg-primary hover:text-on-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Phone
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span>Call Now</span>
              </a>

              <a
                href={SITE_CONFIG.contact.emailHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded border border-primary/40 bg-surface-low text-primary font-label text-label-md shadow-sm transition-all duration-state-change hover:border-primary hover:bg-primary hover:text-on-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span>Email Us</span>
              </a>

              <a
                href={SITE_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded border border-primary/40 bg-surface-low text-primary font-label text-label-md shadow-sm transition-all duration-state-change hover:border-primary hover:bg-primary hover:text-on-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Navigation
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="pt-gutter-sm border-t border-outline-variant/80 flex flex-col gap-2">
              <span className="font-label text-label-sm text-secondary uppercase">
                Connect With Us
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {SITE_CONFIG.social.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded border border-primary/35 bg-surface-low text-primary font-label text-label-sm shadow-sm transition-all duration-state-change hover:border-primary hover:bg-primary hover:text-on-primary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <SocialPlatformIcon
                      id={item.id}
                      className="w-4 h-4 shrink-0"
                    />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Enquiry Form */}
        <BookingForm />
      </div>
    </section>
  );
}
