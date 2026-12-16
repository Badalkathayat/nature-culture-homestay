import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export default function NotFound() {
  return (
    <section className="pt-36 pb-section-lg bg-surface min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-start gap-gutter-md">
        <span className="font-label text-label-md text-secondary uppercase tracking-widest">
          Page Not Found (404)
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
          We couldn&apos;t find that mountain trail.
        </h1>
        <p className="font-body text-body-md lg:text-body-lg text-on-surface-muted max-w-prose">
          The page you are looking for may have moved or does not exist. Return
          to {SITE_CONFIG.businessName} in Madkharayat, Pithoragarh to explore
          rooms or send a booking enquiry.
        </p>
        <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded bg-primary border border-primary text-on-primary font-label text-label-lg shadow-sm hover:bg-secondary hover:border-secondary transition-colors"
          >
            Back to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded border border-primary/40 bg-surface-low text-primary font-label text-label-lg shadow-sm hover:border-primary hover:bg-primary hover:text-on-primary transition-colors"
          >
            Contact &amp; Booking
          </Link>
        </div>
      </div>
    </section>
  );
}
