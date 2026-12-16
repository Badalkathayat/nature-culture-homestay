import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-data";

export function Founder() {
  return (
    <div
      id="founder"
      className="mt-gutter-xl lg:mt-section-sm rounded-md border border-outline-variant bg-surface-low overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Portrait Column */}
        <div className="lg:col-span-5 bg-primary p-gutter-lg lg:p-gutter-xl flex items-center justify-center">
          <figure className="relative w-full max-w-[380px] aspect-[4/5] rounded-md overflow-hidden border-2 border-accent/65 bg-surface-container shadow-sm">
            <Image
              src={SITE_CONFIG.founder.portraitSrc}
              alt={SITE_CONFIG.founder.portraitAlt}
              fill
              sizes="(max-width: 1024px) 380px, 400px"
              className="object-cover object-top"
            />
          </figure>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-center gap-gutter-md bg-surface-low">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
            ABOUT US
          </span>

          <div>
            <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Meet Your Host – Bhuwan Bhatt
            </h3>
            <p className="font-label text-label-lg text-primary mt-1">
              {SITE_CONFIG.founder.designation}.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
            <p>
              With over 20 years of experience in Uttarakhand&apos;s tourism
              industry, Bhuwan Bhatt brings deep knowledge of the Himalayas,
              local culture, mountain roads, and the region&apos;s most
              beautiful destinations.
            </p>
            <p>
              As a local guide and hill taxi service provider, he has explored
              countless routes across Uttarakhand. With approximately 50 Char
              Dham Yatra journeys, he brings valuable firsthand experience and
              local insights to every traveller&apos;s journey.
            </p>
            <p>
              His vision goes beyond providing accommodation. He wishes to share
              the authentic beauty, traditions, culture, and warmth of
              Uttarakhand with every guest, creating experiences that last a
              lifetime.
            </p>
          </div>

          {/* Our Philosophy Subsection */}
          <div className="mt-1 rounded-md border border-accent/45 bg-surface p-gutter-md lg:p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center justify-between gap-gutter-md">
              <h4 className="font-label text-label-md text-secondary uppercase tracking-wider">
                Our Philosophy
              </h4>
              {/* Subtle Traditional Kumaoni Aipan Diamond Motif */}
              <svg
                viewBox="0 0 64 16"
                fill="none"
                aria-hidden="true"
                className="w-14 h-4 text-accent shrink-0"
              >
                <line
                  x1="0"
                  y1="8"
                  x2="20"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />
                <path
                  d="M32 1L39 8L32 15L25 8L32 1Z"
                  stroke="#80583C"
                  strokeWidth="1.4"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <circle cx="32" cy="8" r="2" fill="#80583C" />
                <line
                  x1="44"
                  y1="8"
                  x2="64"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                />
              </svg>
            </div>

            <p className="font-headline text-headline-md text-primary tracking-wide">
              अतिथि देवो भवः
            </p>

            <p className="font-body text-body-sm lg:text-body-md text-on-surface-muted text-pretty">
              Every guest is welcomed with warmth, respect, and the authentic
              hospitality of the Kumaon hills.
            </p>
          </div>

          <div className="pt-gutter-sm border-t border-outline-variant flex flex-wrap gap-x-gutter-xl gap-y-2 text-body-sm text-on-surface-muted">
            <span>
              <strong className="text-on-surface font-bold">Location:</strong>{" "}
              {SITE_CONFIG.location.shortAddress}
            </span>
            <span>
              <strong className="text-on-surface font-bold">
                Direct Contact:
              </strong>{" "}
              <a
                href={SITE_CONFIG.contact.phonePrimaryHref}
                className="text-primary font-mono hover:text-secondary underline-offset-2 hover:underline"
              >
                {SITE_CONFIG.contact.phonePrimary}
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
