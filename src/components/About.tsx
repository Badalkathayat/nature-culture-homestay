import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-data";
import { Founder } from "./Founder";

export function About() {
  return (
    <section id="about" className="py-section-sm lg:py-section-lg bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              EXPERIENCE THE SOUL OF KUMAON
            </span>

            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Your Peaceful Escape in the Heart of Pithoragarh.
            </h2>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-muted max-w-prose text-pretty">
              Nestled in the serene surroundings of Madkharayat, Nature and
              Culture Homestay offers a perfect blend of comfort, nature, and
              authentic Kumaoni hospitality.
            </p>

            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Enjoy peaceful mountain surroundings, comfortable rooms, and the
              warmth of a home away from home.
            </p>

            <div className="grid grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Your Host
                </span>
                <span className="font-headline text-headline-sm text-on-surface">
                  {SITE_CONFIG.founder.name}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Location
                </span>
                <span className="font-headline text-headline-sm text-on-surface">
                  {SITE_CONFIG.location.shortAddress}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded-md overflow-hidden border border-outline-variant bg-surface-low">
              <Image
                src="/images/about-homestay-exterior.webp"
                alt="Exterior view of Nature and Culture Homestay building and nameboard in Madkharayat, Pithoragarh, Uttarakhand"
                width={1024}
                height={771}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full aspect-[4/3] object-cover object-center transition-transform duration-image-reveal ease-image-reveal hover:scale-[1.02]"
              />
            </figure>
          </div>
        </div>

        {/* Dedicated Founder Profile within About section */}
        <Founder />
      </div>
    </section>
  );
}
