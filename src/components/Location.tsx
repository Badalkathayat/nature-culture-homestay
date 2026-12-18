import { Car, Clock, MapPin, Navigation, Plane, Route } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";
import { GoogleIcon } from "./GoogleIcon";

export function Location() {
  return (
    <section
      id="location"
      className="py-section-sm lg:py-section-lg bg-surface-container border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: Location Information */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              OUR LOCATION
            </span>
          </div>

          <div className="flex flex-col gap-3.5">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Find Your Way to the Heart of Kumaon.
            </h2>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Visit Nature and Culture Homestay in the peaceful surroundings of
              Madkharayat, Pithoragarh, Uttarakhand.
            </p>
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-low p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(24,61,50,0.12)] flex items-start gap-3.5">
            <span
              className="w-10 h-10 rounded-full bg-primary/10 border border-accent/40 text-primary flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <MapPin className="w-[18px] h-[18px]" />
            </span>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                Address
              </span>
              <p className="font-body text-body-md font-semibold text-on-surface leading-snug text-pretty">
                {SITE_CONFIG.location.fullAddress}
              </p>
            </div>
          </div>

          <div className="rounded-md border border-outline-variant bg-surface-low p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(24,61,50,0.12)] flex flex-col gap-3">
            <div className="flex items-start gap-3.5">
              <span
                className="w-10 h-10 rounded-full bg-primary/10 border border-accent/40 text-primary flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                <Plane className="w-[18px] h-[18px]" />
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-headline text-title-lg text-on-surface leading-snug">
                  {SITE_CONFIG.location.airportDistance.heading}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted leading-snug text-pretty">
                  {SITE_CONFIG.location.airportDistance.startingPoint} to{" "}
                  {SITE_CONFIG.location.airportDistance.destination}
                </p>
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface-muted leading-relaxed text-pretty">
              {SITE_CONFIG.location.airportDistance.description}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-mono text-xs sm:text-sm text-primary tabular-nums">
                <Route
                  className="w-3.5 h-3.5 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.location.airportDistance.distance}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-mono text-xs sm:text-sm text-primary tabular-nums">
                <Clock
                  className="w-3.5 h-3.5 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.location.airportDistance.travelTime}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-xs text-on-surface-muted">
                <Car
                  className="w-3.5 h-3.5 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.location.airportDistance.route}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <a
              href={SITE_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded bg-primary border border-primary text-on-primary font-label text-label-lg whitespace-nowrap shadow-sm transition-all duration-state-change ease-state-change hover:bg-secondary hover:border-secondary hover:-translate-y-0.5"
            >
              <Navigation
                className="w-[18px] h-[18px] shrink-0"
                aria-hidden="true"
              />
              <span>Get Directions</span>
            </a>

            <a
              href={SITE_CONFIG.location.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded border border-primary/40 bg-surface-low text-primary font-label text-label-lg whitespace-nowrap shadow-sm transition-all duration-state-change ease-state-change hover:border-primary hover:bg-primary hover:text-on-primary hover:-translate-y-0.5"
            >
              <GoogleIcon className="w-[18px] h-[18px] shrink-0" />
              <span>Read Our Google Reviews</span>
            </a>
          </div>
        </div>

        {/* Right Side: Google Maps Embed */}
        <div className="lg:col-span-7">
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-low shadow-[0_16px_40px_-16px_rgba(24,61,50,0.18)] h-[320px] sm:h-[380px] lg:h-[440px]">
            <iframe
              title="Nature and Culture Homestay Location Map"
              src={SITE_CONFIG.location.googleMapsEmbedUrl}
              className="w-full h-full border-0 block"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
