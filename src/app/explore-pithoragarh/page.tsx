import { BookingSection } from "@/components/BookingSection";
import { Destinations } from "@/components/Destinations";
import { JsonLd } from "@/components/JsonLd";
import { Location } from "@/components/Location";
import { PageHeader } from "@/components/PageHeader";
import {
  buildAttractionsJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "Explore Pithoragarh | Nearby Treks, Temples & Viewpoints";
const PAGE_DESCRIPTION =
  "Discover nearby attractions around Nature and Culture Homestay in Madkharayat, Pithoragarh, including Asurchula Trek, Chandika Dhura Mandir, and Chandak.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/explore-pithoragarh",
  image: "/images/explore-chandak-viewpoint.webp",
  keywords: [
    "Homestay near Chandak Pithoragarh",
    "Asurchula Trek",
    "Chandika Dhura Mandir Pithoragarh",
    "Explore Pithoragarh",
  ],
});

export default function ExplorePithoragarhPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/explore-pithoragarh",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Explore Pithoragarh", path: "/explore-pithoragarh" },
    ]),
    buildAttractionsJsonLd(),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="Nearby Attractions"
        title="Explore Pithoragarh & Himalayan Ridges."
        description="A calm base in Madkharayat for visiting Asurchula Trek, Chandika Dhura Mandir, and Chandak."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Explore Pithoragarh" },
        ]}
      />
      <Destinations />
      <Location />
      <BookingSection />
    </>
  );
}
