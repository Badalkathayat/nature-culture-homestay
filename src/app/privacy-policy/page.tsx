import { LegalPageShell } from "@/components/LegalPageShell";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-data";

const PAGE_TITLE = "Privacy Policy";
const PAGE_DESCRIPTION =
  "Learn how Nature and Culture Homestay handles booking enquiry information shared via WhatsApp, phone, or email, along with third-party map links and your privacy contact options.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/privacy-policy",
  keywords: [
    "Nature and Culture Homestay Privacy Policy",
    "WhatsApp booking enquiry privacy",
  ],
});

export default function PrivacyPolicyPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/privacy-policy",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ]),
  ];

  return (
    <LegalPageShell
      eyebrow="Legal Information"
      title="Privacy Policy"
      description={`How ${SITE_CONFIG.businessName} handles enquiry details submitted through our website, WhatsApp, phone, or email.`}
      breadcrumbLabel="Privacy Policy"
      currentPath="/privacy-policy"
      schemas={schemas}
    >
      <section className="flex flex-col gap-2">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          1. Information Collected Through the Enquiry Form
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          When you use the booking enquiry form on this website, you are asked
          to enter the following details:
        </p>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1">
          <li>Guest name</li>
          <li>Phone number</li>
          <li>Preferred check-in date and check-out date</li>
          <li>Room preference (Regular Room or Deluxe Room)</li>
          <li>Number of guests</li>
          <li>Optional additional message</li>
        </ul>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          If you choose to contact us directly by email, your email address and
          the contents of your email are also received.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          2. Why This Information Is Collected
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          These details are used solely to review room availability for your
          requested dates, provide accurate tariff and stay information,
          coordinate check-in timing, and communicate directly regarding your
          homestay enquiry.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          3. How Enquiry Details Are Shared via WhatsApp
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          This website does not store your booking form entries in an online
          database or guest account system. Instead, when you submit the enquiry
          form, your browser formats your entered details into a pre-filled text
          message and opens WhatsApp directly to {SITE_CONFIG.contact.person}{" "}
          ({SITE_CONFIG.contact.phonePrimary}) via{" "}
          <span className="font-mono text-sm text-on-surface">
            https://wa.me/919012321223
          </span>
          . Nothing is transmitted to WhatsApp until you choose to send that
          message inside the WhatsApp application or web interface.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          4. Sharing With Third Parties
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          {SITE_CONFIG.businessName} does not sell, rent, or trade visitor
          personal information to third parties. However, external links and
          embedded tools on the website interact with third-party platforms when
          used or loaded:
        </p>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1.5">
          <li>
            <strong className="text-on-surface">WhatsApp:</strong> Sending an
            enquiry through WhatsApp is subject to WhatsApp&apos;s own privacy
            policy and terms.
          </li>
          <li>
            <strong className="text-on-surface">Google Maps &amp; Reviews:</strong>{" "}
            The embedded map in the Location section and external links to Google
            Maps Directions or Google Reviews are provided by Google and are
            subject to Google&apos;s privacy policy.
          </li>
          <li>
            <strong className="text-on-surface">
              Website Developer Enquiry (Tally):
            </strong>{" "}
            The separate footer link for website development enquiries opens an
            external Tally form operated independently from homestay guest
            enquiries.
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          5. Data Handling &amp; Retention Practices
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          Form inputs remain temporarily in your current browser session until
          submitted or refreshed. Messages you choose to send through WhatsApp,
          phone, or email are retained only within those direct communication
          channels for as long as needed to respond to your booking enquiry,
          coordinate your stay, or comply with applicable local hospitality
          obligations.
        </p>
      </section>

      <section className="flex flex-col gap-2 pt-gutter-md border-t border-outline-variant/70">
        <h2 className="font-headline text-headline-sm lg:text-headline-md text-primary">
          6. Your Privacy Rights &amp; Contact Information
        </h2>
        <p className="font-body text-body-md text-on-surface-muted leading-relaxed">
          You may request access to, correction of, or deletion of personal
          details you have previously shared with us during an enquiry or
          booking conversation by contacting {SITE_CONFIG.contact.person}{" "}
          directly:
        </p>
        <ul className="list-disc pl-5 font-body text-body-md text-on-surface-muted flex flex-col gap-1">
          <li>
            <strong className="text-on-surface">Email:</strong>{" "}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-primary font-medium underline underline-offset-2 hover:text-secondary"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </li>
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
            <strong className="text-on-surface">Address:</strong>{" "}
            {SITE_CONFIG.location.fullAddress}
          </li>
        </ul>
      </section>
    </LegalPageShell>
  );
}
