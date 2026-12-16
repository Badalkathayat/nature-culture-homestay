import { BookingSection } from "@/components/BookingSection";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { Location } from "@/components/Location";
import { PageHeader } from "@/components/PageHeader";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "Contact & Booking Enquiry | Bhuwan Bhatt";
const PAGE_DESCRIPTION =
  "Contact Bhuwan Bhatt at Nature and Culture Homestay in Madkharayat, Pithoragarh via WhatsApp (+91 9012321223), phone, email (Natureandculture315@gmail.com), or Google Maps directions.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/contact",
  image: "/images/about-homestay-exterior.webp",
  keywords: [
    "Contact Nature and Culture Homestay",
    "Book Homestay in Pithoragarh",
    "Madkharayat Pithoragarh contact",
  ],
});

export default function ContactPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/contact",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="Reservations & Directions"
        title="Connect With Nature and Culture Homestay."
        description="Send a WhatsApp booking enquiry, call Bhuwan Bhatt directly, or get directions to Madkharayat, Pithoragarh."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <BookingSection />
      <Location />
      <FaqSection />
    </>
  );
}
