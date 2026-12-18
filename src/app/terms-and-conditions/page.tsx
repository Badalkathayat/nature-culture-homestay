import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-data";

const PAGE_TITLE = "Terms & Conditions";
const PAGE_DESCRIPTION =
  "Read the Terms & Conditions for accommodation enquiries, room tariffs, check-in/check-out timings, booking confirmation, and guest responsibilities at Nature and Culture Homestay in Madkharayat, Pithoragarh.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/terms-and-conditions",
  keywords: [
    "Nature and Culture Homestay Terms and Conditions",
    "Pithoragarh homestay booking terms",
  ],
});

export default function TermsAndConditionsPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/terms-and-conditions",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms-and-conditions" },
    ]),
  ];

  return (
    <LegalPageShell
      eyebrow="Legal Information"
      title="Terms & Conditions"
      description={`Stay enquiry guidelines and property terms for ${SITE_CONFIG.businessName}, ${SITE_CONFIG.location.fullAddress}.`}
      breadcrumbLabel="Terms & Conditions"
      currentPath="/terms-and-conditions"
      schemas={schemas}
    >
      <section className="flex flex-col gap-2">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          1. Website Purpose &amp; Accommodation Enquiries
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          This website provides verified information about{" "}
          <strong className="text-on-surface font-bold">
            {SITE_CONFIG.businessName}
          </strong>
          , hosted by {SITE_CONFIG.founder.name} in{" "}
          {SITE_CONFIG.location.fullAddress}, and allows guests to submit
          accommodation enquiries. Submitting the enquiry form on this website
          does not create an instant reservation or process online payments.
        </p>
      </section>

      <section className="flex flex-col gap-3 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          2. Room Categories &amp; Tariffs
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          The homestay offers two room categories, each equipped with Wi-Fi,
          television, a geyser for hot water, an indoor tea/coffee maker with
          tea, coffee, and sugar sachets, on-site parking access, and an
          attached bathroom:
        </p>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1.5">
          <li>
            <strong className="text-on-surface">Deluxe Room:</strong> ₹2,000
            per day
          </li>
          <li>
            <strong className="text-on-surface">Premium Room:</strong> ₹3,000
            per day
          </li>
        </ul>
        <p className="font-body text-body-sm text-on-surface-muted">
          Specific room capacity, bed configuration, and availability for your
          requested dates are confirmed directly at the time of enquiry.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          3. Check-in &amp; Check-out Timings
        </h2>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1.5">
          <li>
            <strong className="text-on-surface">Check-in:</strong>{" "}
            {SITE_CONFIG.timings.checkIn}
          </li>
          <li>
            <strong className="text-on-surface">Check-out:</strong>{" "}
            {SITE_CONFIG.timings.checkOut}
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          4. Enquiry &amp; Direct Booking Confirmation
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Guests may submit booking enquiries through WhatsApp (
          <a
            href={SITE_CONFIG.contact.phonePrimaryHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            +91 90123 21223
          </a>
          ), by phone (
          <a
            href={SITE_CONFIG.contact.phonePrimaryHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            {SITE_CONFIG.contact.phonePrimary}
          </a>{" "}
          or{" "}
          <a
            href={SITE_CONFIG.contact.phoneAltHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            {SITE_CONFIG.contact.phoneAlt}
          </a>
          ), or by email (
          <a
            href={SITE_CONFIG.contact.emailHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            {SITE_CONFIG.contact.email}
          </a>
          ). All bookings are subject to room availability and direct
          confirmation by {SITE_CONFIG.businessName}.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          5. Guest Responsibilities &amp; Respectful Property Use
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Guests are expected to maintain courteous conduct and use the rooms,
          woodwork, furnishings, facilities, and common areas respectfully during
          their stay, keeping in mind the peaceful family-friendly environment
          of the homestay and the surrounding Madkharayat community.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          6. Property Damage Responsibilities
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Guests are responsible for taking reasonable care of the homestay
          property, rooms, equipment, and fittings during their stay. In the
          event of any damage to property or belongings caused by a guest or
          their party, applicable repair or replacement responsibilities will be
          assessed and settled directly with the homestay.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          7. Cancellations &amp; Contact
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Confirmed cancellation and refund terms are set out in our{" "}
          <Link
            href="/cancellation-refund-policy"
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            Cancellation &amp; Refund Policy
          </Link>
          . For any clarification before booking, please reach out directly to{" "}
          {SITE_CONFIG.contact.person} at{" "}
          <a
            href={SITE_CONFIG.contact.emailHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            {SITE_CONFIG.contact.email}
          </a>{" "}
          or{" "}
          <a
            href={SITE_CONFIG.contact.phonePrimaryHref}
            className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
          >
            {SITE_CONFIG.contact.phonePrimary}
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
