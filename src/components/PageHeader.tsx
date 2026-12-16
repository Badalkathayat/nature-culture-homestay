import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="pt-28 lg:pt-32 pb-section-sm bg-primary text-on-primary border-b border-accent/30">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-on-primary/75">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight className="w-4 h-4 text-accent/80" aria-hidden="true" />
              )}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-accent transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-accent font-label text-label-md">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <span className="font-label text-label-md text-accent uppercase tracking-widest">
          {eyebrow}
        </span>

        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance max-w-4xl">
          {title}
        </h1>

        <p className="font-body text-body-md lg:text-body-lg text-on-primary/85 max-w-prose text-pretty">
          {description}
        </p>
      </div>
    </section>
  );
}
