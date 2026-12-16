import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { LEGAL_LINKS } from "@/lib/site-data";

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  currentPath: string;
  schemas: Record<string, unknown>[];
  children: ReactNode;
}

export function LegalPageShell({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  currentPath,
  schemas,
  children,
}: LegalPageShellProps) {
  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: breadcrumbLabel }]}
      />

      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <article className="bg-surface-low border border-outline-variant rounded-md p-gutter-md sm:p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            {children}
          </article>

          <nav
            aria-label="Legal navigation"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline-variant"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-primary border border-primary text-on-primary font-label text-label-md shadow-sm hover:bg-secondary hover:border-secondary transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {LEGAL_LINKS.filter((item) => item.href !== currentPath).map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-label text-label-md text-secondary hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </nav>
        </div>
      </section>
    </>
  );
}
