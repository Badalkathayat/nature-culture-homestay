import { BookingSection } from "@/components/BookingSection";
import { Destinations } from "@/components/Destinations";
import { Experiences } from "@/components/Experiences";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "Kumaoni Experiences & Mountain Surroundings";
const PAGE_DESCRIPTION =
  "Discover Kumaoni culture, peaceful mountain surroundings, and unhurried local exploration during your stay at Nature and Culture Homestay in Madkharayat, Pithoragarh.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/experiences",
  image: "/images/experience-kumaoni-culture.jpg",
  keywords: [
    "Kumaoni Homestay in Uttarakhand",
    "Kumaoni culture Pithoragarh",
    "Homestay in Madkharayat",
  ],
});

export default function ExperiencesPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/experiences",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Experiences", path: "/experiences" },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="Life in Madkharayat"
        title="Kumaoni Culture, Pine Air & Peaceful Living."
        description="Slow down in the hills of Pithoragarh and experience warm local hospitality in an unhurried Himalayan setting."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experiences" }]}
      />
      <Experiences />
      <Destinations />
      <BookingSection />
    </>
  );
}
