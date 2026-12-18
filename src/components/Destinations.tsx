import Image from "next/image";
import { MapPin } from "lucide-react";
import { DESTINATIONS } from "@/lib/site-data";

export function Destinations() {
  return (
    <section
      id="explore"
      className="py-section-sm lg:py-section-lg bg-surface-container border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
            Nearby Places
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
            Explore Pithoragarh
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Notable trails, temples, and ridge viewpoints across the Pithoragarh
            valley.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.id}
              className="bg-surface-low border border-outline-variant rounded-md overflow-hidden flex flex-col h-full"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-high relative">
                <Image
                  src={dest.image}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${
                    dest.id === "asurchula-trek"
                      ? "object-[50%_65%]"
                      : dest.id === "chandika-dhura-mandir"
                        ? "object-[50%_25%]"
                        : dest.id === "chandak"
                          ? "object-[50%_45%]"
                          : "object-center"
                  } transition-transform duration-image-reveal ease-image-reveal hover:scale-[1.03]`}
                />
              </div>
              <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-xs lg:gap-gutter-sm flex-1">
                <header>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {dest.name}
                  </h3>
                  <p className="font-label text-label-md text-secondary mt-1">
                    {dest.subtitle}
                  </p>
                </header>
                <p className="font-body text-body-sm lg:text-body-md text-on-surface-muted text-pretty">
                  {dest.description}
                </p>
                {dest.distanceLabel && (
                  <p className="mt-auto pt-2 inline-flex items-center gap-1.5 font-mono text-xs text-primary tabular-nums">
                    <MapPin
                      className="w-3.5 h-3.5 text-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>{dest.distanceLabel}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
