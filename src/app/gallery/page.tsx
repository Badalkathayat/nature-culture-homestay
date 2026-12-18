import { BookingSection } from "@/components/BookingSection";
import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import {
  buildBreadcrumbJsonLd,
  buildGalleryImageObjectsJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "Photo Gallery | Homestay, Rooms & Surroundings";
const PAGE_DESCRIPTION =
  "Browse authentic photographs of Nature and Culture Homestay, Deluxe and Premium rooms, wooden dining hall interiors, and Madkharayat sunset surroundings in Pithoragarh.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/gallery",
  image: "/images/about-homestay-exterior.webp",
  keywords: [
    "Nature and Culture Homestay photos",
    "Homestay in Pithoragarh",
    "Madkharayat Pithoragarh",
  ],
});

export default function GalleryPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/gallery",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ]),
    ...buildGalleryImageObjectsJsonLd(),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="Visual Journal"
        title="Inside Nature and Culture Homestay."
        description="Explore authentic photographs of the homestay exterior, Deluxe and Premium rooms, dining hall interiors, and mountain surroundings."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <Gallery />
      <BookingSection />
    </>
  );
}
