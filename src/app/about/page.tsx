import { About } from "@/components/About";
import { BookingSection } from "@/components/BookingSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

const PAGE_TITLE = "About Us & Founder Bhuwan Bhatt";
const PAGE_DESCRIPTION =
  "Learn about Nature and Culture Homestay in Madkharayat, Pithoragarh, Uttarakhand, and meet founder Bhuwan Bhatt welcoming guests with warm Kumaoni hospitality.";

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/about",
  image: "/images/about-homestay-exterior.webp",
  keywords: [
    "Bhuwan Bhatt",
    "Nature and Culture Homestay",
    "Homestay in Madkharayat",
    "Kumaoni Homestay in Uttarakhand",
  ],
});

export default function AboutPage() {
  const schemas = [
    buildWebPageJsonLd({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: "/about",
    }),
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <PageHeader
        eyebrow="About Nature & Culture Homestay"
        title="Authentic Kumaoni Hospitality in Madkharayat."
        description="A peaceful mountain homestay in Pithoragarh, Uttarakhand founded and hosted by Bhuwan Bhatt."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <About />
      <WhyChooseUs />
      <BookingSection />
    </>
  );
}
