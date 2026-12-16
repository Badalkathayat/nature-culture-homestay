import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Landmark,
  Mountain,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/site-data";

const ICON_MAP = {
  landscape: Mountain,
  bed: BedDouble,
  hospitality: HeartHandshake,
  amenities: CheckCircle2,
  explore: Compass,
  culture: Landmark,
};

export function WhyChooseUs() {
  return (
    <section className="py-section-sm lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-xs lg:gap-gutter-md">
          <span className="font-label text-label-md text-accent uppercase tracking-wider lg:tracking-widest">
            Why Stay With Us
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-primary text-balance">
            Quiet Comfort Rooted in Kumaoni Warmth.
          </h2>
          <p className="font-body text-body-md text-on-primary/85 max-w-prose text-pretty">
            Everything you need for a peaceful stay in Madkharayat—without the
            rush of a commercial hotel.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-accent hover:text-on-primary transition-colors underline-offset-4 hover:underline"
            >
              <span>View Rooms &amp; Tariffs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/explore-pithoragarh"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-accent hover:text-on-primary transition-colors underline-offset-4 hover:underline"
            >
              <span>Explore Nearby Places</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.id}
                className="p-gutter-md lg:p-gutter-lg rounded lg:rounded-md bg-on-primary/5 border border-on-primary/15 flex items-start gap-3 lg:gap-gutter-md"
              >
                <Icon
                  className="w-6 h-6 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-headline-sm text-on-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-primary/80 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
