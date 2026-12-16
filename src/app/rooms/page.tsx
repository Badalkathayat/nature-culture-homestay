import { BookingSection } from "@/components/BookingSection";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Rooms } from "@/components/Rooms";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "Rooms & Pricing | Regular & Deluxe Rooms";
const PAGE_DESCRIPTION =
  "Explore Regular Rooms (₹1,500/day) and Deluxe Rooms (₹2,000/day) at Nature and Culture Homestay in Madkharayat, Pithoragarh with Wi-Fi, TV, geyser, parking, and attached bathrooms.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/rooms",
  image: "/images/gallery-deluxe-room.webp",
  keywords: [
    "Accommodation in Pithoragarh",
    "Homestay in Pithoragarh",
    "Homestay rooms Madkharayat",
    "Pithoragarh homestay tariff",
  ],
});

export default function RoomsPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/rooms",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Rooms & Pricing", path: "/rooms" },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="Accommodation in Pithoragarh"
        title="Comfortable Mountain Rooms & Transparent Tariffs."
        description="Choose between Regular and Deluxe rooms, each with an attached bathroom, Wi-Fi, television, geyser, and on-site parking."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Rooms & Pricing" },
        ]}
      />
      <Rooms bookingHrefBase="/rooms" />
      <FaqSection />
      <BookingSection />
    </>
  );
}
