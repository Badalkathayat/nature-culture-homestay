import type { Metadata } from "next";
import { DESTINATIONS, FAQS, GALLERY_ITEMS, ROOMS, SITE_CONFIG } from "./site-data";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, "");
  }
  return "https://natureandculturehomestay.com";
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/about-homestay-exterior.webp",
  keywords,
  absoluteTitle = false,
}: PageMetaOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const ogImageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_CONFIG.businessName,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 800,
          alt: `${SITE_CONFIG.businessName} in Madkharayat, Pithoragarh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildLodgingBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteUrl}/#lodging`,
    name: SITE_CONFIG.businessName,
    description:
      "A peaceful Himalayan homestay in Madkharayat, Pithoragarh, Uttarakhand offering authentic Kumaoni hospitality, Deluxe and Premium rooms with attached bathrooms, and proximity to local attractions.",
    slogan: SITE_CONFIG.tagline,
    url: siteUrl,
    telephone: SITE_CONFIG.contact.phonePrimary,
    email: SITE_CONFIG.contact.email,
    priceRange: "₹2,000 - ₹3,000",
    checkinTime: "12:00",
    checkoutTime: "11:00",
    logo: `${siteUrl}${SITE_CONFIG.logo.src}`,
    image: GALLERY_ITEMS.map((item) => `${siteUrl}${item.src}`),
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
      jobTitle: SITE_CONFIG.founder.designation,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.location.locality,
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.state,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.location.latitude,
      longitude: SITE_CONFIG.location.longitude,
    },
    hasMap: SITE_CONFIG.location.googleMapsUrl,
    sameAs: [
      SITE_CONFIG.location.googleReviewsUrl,
      ...SITE_CONFIG.social.map((item) => item.href),
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Television", value: true },
      { "@type": "LocationFeatureSpecification", name: "Geyser", value: true },
      {
        "@type": "LocationFeatureSpecification",
        name: "Indoor Tea/Coffee Maker",
        value: true,
      },
      { "@type": "LocationFeatureSpecification", name: "Tea Sachets", value: true },
      { "@type": "LocationFeatureSpecification", name: "Coffee Sachets", value: true },
      { "@type": "LocationFeatureSpecification", name: "Sugar Sachets", value: true },
      { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
      {
        "@type": "LocationFeatureSpecification",
        name: "Attached Bathroom",
        value: true,
      },
    ],
    makesOffer: ROOMS.map((room) => ({
      "@type": "Offer",
      name: room.name,
      description: room.description,
      price: room.pricePerDay,
      priceCurrency: "INR",
      url: `${siteUrl}/rooms`,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: SITE_CONFIG.contact.phonePrimary,
        email: SITE_CONFIG.contact.email,
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: SITE_CONFIG.contact.phoneAlt,
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };
}

export function buildOrganizationAndWebsiteJsonLd() {
  const siteUrl = getSiteUrl();
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_CONFIG.businessName,
      url: siteUrl,
      logo: `${siteUrl}${SITE_CONFIG.logo.src}`,
      founder: {
        "@type": "Person",
        name: SITE_CONFIG.founder.name,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.contact.phonePrimary,
        email: SITE_CONFIG.contact.email,
        contactType: "customer service",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_CONFIG.businessName,
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ];
}

export function buildWebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === "/" ? "" : path;
  const pageUrl = `${siteUrl}${normalizedPath}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#lodging` },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGalleryImageObjectsJsonLd() {
  const siteUrl = getSiteUrl();
  return GALLERY_ITEMS.map((item) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `${siteUrl}${item.src}`,
    name: item.caption,
    description: item.alt,
    creditText: SITE_CONFIG.businessName,
  }));
}

export function buildAttractionsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Nearby Attractions in Pithoragarh",
    itemListElement: DESTINATIONS.map((dest, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: dest.name,
        description: dest.description,
      },
    })),
  };
}
