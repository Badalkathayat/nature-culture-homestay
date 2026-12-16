import { LegalPageShell } from "@/components/LegalPageShell";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-data";

const PAGE_TITLE = "Cancellation & Refund Policy";
const PAGE_DESCRIPTION =
  "Review the confirmed Cancellation & Refund Policy for Nature and Culture Homestay in Madkharayat, Pithoragarh, including our 30% deduction / 70% refund rule and how to request a cancellation.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/cancellation-refund-policy",
  keywords: [
    "Nature and Culture Homestay Cancellation Policy",
    "Pithoragarh homestay refund policy",
  ],
});

export default function CancellationRefundPolicyPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/cancellation-refund-policy",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      {
        name: "Cancellation & Refund Policy",
        path: "/cancellation-refund-policy",
      },
    ]),
  ];

  return (
    <LegalPageShell
      eyebrow="Legal Information"
      title="Cancellation & Refund Policy"
      description={`Confirmed booking cancellation and refund terms for ${SITE_CONFIG.businessName}, ${SITE_CONFIG.location.fullAddress}.`}
      breadcrumbLabel="Cancellation & Refund Policy"
      currentPath="/cancellation-refund-policy"
      schemas={schemas}
    >
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          1. Guest-Initiated Cancellation &amp; Refund Rule
        </h2>
        <div className="rounded-md border border-accent/50 bg-surface p-gutter-md flex flex-col gap-1.5">
          <p className="font-body text-body-md text-on-surface font-bold">
            Confirmed Cancellation Calculation:
          </p>
          <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1">
            <li>
              When a guest cancels a booking,{" "}
              <strong className="text-on-surface">
                30% of the booking amount will be deducted
              </strong>
              .
            </li>
            <li>
              The{" "}
              <strong className="text-on-surface">
                remaining 70% will be refunded
              </strong>{" "}
              to the guest.
            </li>
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          2. How to Request a Cancellation
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Guests must contact {SITE_CONFIG.businessName} directly by phone or
          WhatsApp to request a booking cancellation:
        </p>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1">
          <li>
            <strong className="text-on-surface">Phone / WhatsApp:</strong>{" "}
            <a
              href={SITE_CONFIG.contact.phonePrimaryHref}
              className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
            >
              {SITE_CONFIG.contact.phonePrimary}
            </a>
          </li>
          <li>
            <strong className="text-on-surface">Alternative Phone:</strong>{" "}
            <a
              href={SITE_CONFIG.contact.phoneAltHref}
              className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
            >
              {SITE_CONFIG.contact.phoneAlt}
            </a>
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          3. Refund Method &amp; Processing Time
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Approved refunds will be processed through the original payment method
          wherever possible. Please note that the time taken for the refunded
          amount to reflect in your account may depend on your bank or payment
          provider.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          4. Cancellations by the Homestay
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          If {SITE_CONFIG.businessName} cancels a confirmed booking, the guest
          will receive a full refund of the booking amount paid.
        </p>
      </section>
    </LegalPageShell>
  );
}
