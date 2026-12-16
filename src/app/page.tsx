import { About } from "@/components/About";
import { BookingSection } from "@/components/BookingSection";
import { Destinations } from "@/components/Destinations";
import { Experiences } from "@/components/Experiences";
import { FaqSection } from "@/components/FaqSection";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Location } from "@/components/Location";
import { Rooms } from "@/components/Rooms";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import {
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE =
  "Nature and Culture Homestay | Homestay in Pithoragarh, Uttarakhand";
const PAGE_DESCRIPTION =
  "Experience authentic Kumaoni hospitality at Nature and Culture Homestay in Madkharayat, Pithoragarh, Uttarakhand. Explore comfortable rooms, peaceful surroundings, and warm local hospitality.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/",
  image: "/images/about-homestay-exterior.webp",
  absoluteTitle: true,
  keywords: [
    "Homestay in Pithoragarh",
    "Best Homestay in Pithoragarh",
    "Homestay in Madkharayat",
    "Homestay in Uttarakhand",
    "Kumaoni Homestay in Pithoragarh",
    "Accommodation in Pithoragarh",
    "Places to Stay in Pithoragarh",
    "Homestay near Chandak Pithoragarh",
    "Nature and Culture Homestay",
  ],
});

export default function HomePage() {
  const pageSchemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/",
    }),
    buildFaqJsonLd(),
  ];

  return (
    <>
      <JsonLd data={pageSchemas} />
      <Hero />
      <About />
      <Rooms />
      <WhyChooseUs />
      <Experiences />
      <Destinations />
      <Gallery />
      <FaqSection />
      <Location />
      <BookingSection />
    </>
  );
}
