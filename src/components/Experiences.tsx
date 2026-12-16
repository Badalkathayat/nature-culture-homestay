import Image from "next/image";
import { EXPERIENCES } from "@/lib/site-data";

export function Experiences() {
  return (
    <section
      id="experiences"
      className="py-section-sm lg:py-section-lg bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-sm lg:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider lg:tracking-widest">
              Life in Madkharayat
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface text-balance">
              Local Experiences &amp; Mountain Rhythm
            </h2>
          </div>

          <p className="font-body text-body-sm text-on-surface-muted max-w-sm text-pretty">
            Note: Experiences reflect the surrounding lifestyle; meals, guided
            tours, or transport are not included unless confirmed on enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-xl">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="grid grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-center bg-surface-low border border-outline-variant rounded-md overflow-hidden p-3 lg:p-gutter-md"
            >
              <div className="col-span-4 sm:col-span-5 aspect-square sm:aspect-[4/3] relative rounded overflow-hidden bg-surface-high">
                <Image
                  src={exp.image}
                  alt={exp.imageAlt}
                  fill
                  sizes="(max-width: 768px) 33vw, 22vw"
                  className="object-cover"
                />
              </div>

              <div className="col-span-8 sm:col-span-7 flex flex-col gap-gutter-xs pr-gutter-xs lg:pr-gutter-sm">
                <span className="font-label text-label-sm text-secondary uppercase">
                  {exp.category}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {exp.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
