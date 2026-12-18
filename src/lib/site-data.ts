export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface RoomItem {
  id: "deluxe" | "premium";
  name: string;
  optionValue: string;
  pricePerDay: number;
  formattedPrice: string;
  description: string;
  note: string;
  image: string;
  imageAlt: string;
  facilities: string[];
}

export interface ExperienceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  distanceLabel?: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | "all"
  | "homestay"
  | "rooms"
  | "interiors"
  | "nature"
  | "experiences";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  businessName: "Nature and Culture Homestay",
  shortName: "Nature & Culture",
  tagline: "Experience the Soul of Kumaon.",
  founder: {
    name: "Bhuwan Bhatt",
    designation: "Founder, Nature and Culture Homestay",
    intro:
      "At Nature and Culture Homestay, Bhuwan Bhatt welcomes guests to experience the warmth of Kumaoni hospitality and the peaceful charm of the Himalayan surroundings.",
    /**
     * Replaceable founder portrait asset path.
     * To update the portrait, replace `public/images/founder-bhuwan-bhatt.jpeg`
     * or update this path while keeping a vertical portrait aspect ratio (3:4 / 4:5).
     */
    portraitSrc: "/images/founder-bhuvan-bhatt-portrait.webp",
    portraitAlt:
      "Portrait of Bhuwan Bhatt, Host and Founder of Nature and Culture Homestay in Madkharayat, Pithoragarh",
  },
  logo: {
    src: "/images/nature-culture-homestay-official-logo.jpeg",
    alt: "Nature and Culture Homestay Logo — Experience the Soul of Kumaon",
  },
  location: {
    locality: "Madkharayat",
    city: "Pithoragarh",
    state: "Uttarakhand",
    country: "India",
    fullAddress: "Madkharayat, Pithoragarh, Uttarakhand, India",
    shortAddress: "Madkharayat, Pithoragarh, Uttarakhand",
    latitude: 29.6110317,
    longitude: 80.2145067,
    coordinatesLabel: "29.6110317, 80.2145067",
    googleMapsUrl: "https://maps.google.com/?q=29.6110317,80.2145067",
    googleReviewsUrl: "https://maps.app.goo.gl/yJQGDSEzPtRaPGHJ6",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d56089.50984461698!2d80.1897016!3d29.5904795!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a12584d8842fc7%3A0x1d189d6b28232b55!2sNature%20and%20culture!5e1!3m2!1sen!2sin!4v1797075496690!5m2!1sen!2sin",
    airportDistance: {
      heading: "Distance from Naini Saini Airport",
      startingPoint: "Naini Saini Airport, Pithoragarh",
      destination: "Nature and Culture Homestay, Madkharayat, Pithoragarh",
      distance: "6.2 km",
      travelTime: "17 minutes by car",
      route: "Via Mad, Siloli",
      description:
        "Nature and Culture Homestay is conveniently located approximately 6.2 km from Naini Saini Airport, Pithoragarh, with an estimated driving time of around 17 minutes.",
    },
  },
  contact: {
    person: "Bhuwan Bhatt",
    phonePrimary: "+91 9012321223",
    phonePrimaryHref: "tel:+919012321223",
    phoneAlt: "+91 7579292593",
    phoneAltHref: "tel:+917579292593",
    whatsappNumber: "919012321223",
    whatsappBaseUrl: "https://wa.me/919012321223",
    whatsappDefaultMessage:
      "Hello Nature and Culture Homestay, I would like to enquire about a booking at Madkharayat, Pithoragarh. Please share availability and booking details.",
    email: "Natureandculture315@gmail.com",
    emailHref: "mailto:Natureandculture315@gmail.com",
  },
  timings: {
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
  },
  developerCredit: {
    prefix: "Website by ",
    name: "HackerFromHills Web Solutions",
    url: "https://linktr.ee/hackerfromhills",
    enquiryLabel: "Website Enquiry / Get in Touch",
    enquiryUrl: "https://tally.so/r/RWKW0p",
  },
  social: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/natureandculture_homestay",
      ariaLabel: "Follow Nature and Culture Homestay on Instagram",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/bhuwan.bhatt.792",
      ariaLabel: "Visit Bhuwan Bhatt on Facebook",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://youtube.com/@himalayanhashtags",
      ariaLabel: "Watch Nature and Culture Homestay on YouTube",
    },
  ] as const,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "experience-pithoragarh",
    image: "/images/hero-slide-1-experience-pithoragarh.webp",
    alt: "Experience Pithoragarh — Pithoragarh city viewpoint, Indian national flag, and sunset view",
    eyebrow: "Madkharayat, Pithoragarh, Uttarakhand",
    title: "Experience Pithoragarh",
    subtitle:
      "A peaceful stay in the hills, where local culture, mountain views, and Kumaoni hospitality come together.",
  },
  {
    id: "where-culture-meets-himalayas",
    image: "/images/hero-slide-2-culture-himalayas.webp",
    alt: "Where Culture Meets the Himalayas — Traditional Hill Jatra cultural performance in Pithoragarh",
    eyebrow: "Kumaoni Heritage & Living Traditions",
    title: "Where Culture Meets the Himalayas",
    subtitle:
      "From the vibrant traditions of Hill Jatra to the spiritual beauty of Om Parvat, Pithoragarh is a land where ancient heritage, nature, and Kumaoni traditions come alive.",
  },
  {
    id: "stay-amidst-himalayas",
    image: "/images/hero-slide-3-amidst-himalayas.webp",
    alt: "Stay Amidst the Himalayas — Snow-covered Himalayan peaks and horses grazing in mountain meadows",
    eyebrow: "Madkharayat, Pithoragarh, Uttarakhand",
    title: "Stay Amidst the Himalayas",
    subtitle:
      "Experience authentic Kumaoni hospitality in the heart of Pithoragarh, where stunning mountain views, fresh air, and peaceful surroundings make for a perfect stay.",
  },
];

export const NAV_LINKS = [
  { label: "Home", homeHref: "#home", routeHref: "/" },
  { label: "About", homeHref: "#about", routeHref: "/about" },
  { label: "Rooms & Pricing", homeHref: "#rooms", routeHref: "/rooms" },
  { label: "Experiences", homeHref: "#experiences", routeHref: "/experiences" },
  { label: "Gallery", homeHref: "#gallery", routeHref: "/gallery" },
  { label: "Explore", homeHref: "#explore", routeHref: "/explore-pithoragarh" },
  { label: "Contact", homeHref: "#booking", routeHref: "/contact" },
] as const;

export const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  {
    label: "Cancellation & Refund Policy",
    href: "/cancellation-refund-policy",
  },
] as const;

export const CONFIRMED_FACILITIES = [
  { id: "wifi", label: "Wi-Fi", shortLabel: "Wi-Fi" },
  { id: "tv", label: "Television", shortLabel: "Television" },
  { id: "geyser", label: "Geyser", shortLabel: "Geyser" },
  {
    id: "tea-coffee-maker",
    label: "Indoor Tea/Coffee Maker",
    shortLabel: "Tea/Coffee Maker",
  },
  { id: "tea-sachets", label: "Tea Sachets", shortLabel: "Tea Sachets" },
  { id: "coffee-sachets", label: "Coffee Sachets", shortLabel: "Coffee Sachets" },
  { id: "sugar-sachets", label: "Sugar Sachets", shortLabel: "Sugar Sachets" },
  { id: "parking", label: "Parking", shortLabel: "Parking" },
  {
    id: "bathroom",
    label: "Attached Bathroom in Every Room",
    shortLabel: "Attached Bathroom",
  },
] as const;

export const ROOMS: RoomItem[] = [
  {
    id: "deluxe",
    name: "Deluxe Room",
    optionValue: "Deluxe Room",
    pricePerDay: 2000,
    formattedPrice: "₹2,000 / day",
    description:
      "Warm, well-kept mountain room offering quiet rest with Wi-Fi, television, geyser, indoor tea/coffee maker with sachets, parking access, and an attached bathroom.",
    note: "Room capacity, bed configuration & room count: confirmed on enquiry.",
    image: "/images/room-regular-actual.webp",
    imageAlt: "Deluxe Room at Nature and Culture Homestay in Pithoragarh",
    facilities: [
      "Wi-Fi",
      "TV",
      "Geyser",
      "Indoor Tea/Coffee Maker",
      "Tea Sachets",
      "Coffee Sachets",
      "Sugar Sachets",
      "Parking",
      "Attached Bathroom",
    ],
  },
  {
    id: "premium",
    name: "Premium Room",
    optionValue: "Premium Room",
    pricePerDay: 3000,
    formattedPrice: "₹3,000 / day",
    description:
      "Upgraded homestay accommodation featuring natural Kumaoni wood accents, Wi-Fi, television, geyser, indoor tea/coffee maker with sachets, parking access, and an attached bathroom.",
    note: "Room capacity, bed configuration & room count: confirmed on enquiry.",
    image: "/images/room-deluxe-actual.webp",
    imageAlt:
      "Premium Room at Nature and Culture Homestay with wooden wall paneling",
    facilities: [
      "Wi-Fi",
      "TV",
      "Geyser",
      "Indoor Tea/Coffee Maker",
      "Tea Sachets",
      "Coffee Sachets",
      "Sugar Sachets",
      "Parking",
      "Attached Bathroom",
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    id: "location",
    icon: "landscape",
    title: "Peaceful Himalayan Location",
    description:
      "Tucked away in Madkharayat, Pithoragarh, surrounded by calm hills and clean mountain air.",
    mobileShort: "Peaceful Himalayan location in Madkharayat",
  },
  {
    id: "rooms",
    icon: "bed",
    title: "Comfortable Rooms",
    description:
      "Choice of Deluxe and Premium rooms, each with an attached bathroom for your privacy.",
    mobileShort: "Comfortable rooms with attached bathrooms",
  },
  {
    id: "hospitality",
    icon: "hospitality",
    title: "Warm Local Hospitality",
    description:
      "Personal attention and genuine care hosted directly by Bhuwan Bhatt.",
    mobileShort: "Warm local hospitality by Bhuwan Bhatt",
  },
  {
    id: "amenities",
    icon: "amenities",
    title: "Essential Modern Amenities",
    description:
      "Wi-Fi, television, hot-water geyser, indoor tea/coffee maker with tea, coffee, and sugar sachets, and dedicated on-site parking.",
    mobileShort: "Essential modern amenities & easy attraction access",
  },
  {
    id: "attractions",
    icon: "explore",
    title: "Easy Access to Attractions",
    description:
      "Convenient base for visiting Asurchula Trek, Chandika Dhura Mandir, and Chandak.",
  },
  {
    id: "atmosphere",
    icon: "culture",
    title: "Welcoming Kumaoni Atmosphere",
    description:
      "A family-friendly environment rooted in Uttarakhand's mountain heritage.",
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kumaoni-culture",
    category: "Heritage",
    title: "Kumaoni Culture",
    description:
      "Connect with the rhythms, architecture, and warm traditions of Kumaon in a real mountain household.",
    image: "/images/experience-kumaoni-culture.jpg",
    imageAlt: "Traditional Kumaoni Aipan folk art and carved timber window",
  },
  {
    id: "mountain-surroundings",
    category: "Outdoors",
    title: "Nature & Mountain Surroundings",
    description:
      "Breathe in crisp pine-scented air and enjoy unhurried mornings overlooking the Himalayan hills.",
    image: "/images/experience-pine-forest.jpg",
    imageAlt: "Misty Himalayan pine and oak forest path in Pithoragarh",
  },
  {
    id: "local-exploration",
    category: "Discovery",
    title: "Local Exploration",
    description:
      "Set out at your own pace to explore Pithoragarh's ridge viewpoints, village paths, and hilltop shrines.",
    image: "/images/explore-chandak-ridge.jpg",
    imageAlt: "Mountain ridge vista in Pithoragarh for local exploration",
  },
  {
    id: "peaceful-stay",
    category: "Rest",
    title: "Peaceful Homestay Experience",
    description:
      "Slow down with quiet reading corners, family-friendly calm, and attentive hospitality.",
    image: "/images/experience-homestay-interior.jpg",
    imageAlt: "Peaceful timber and stone homestay interior",
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "asurchula-trek",
    name: "Asurchula Trek",
    subtitle: "Mountain Trail & Shrine",
    description:
      "A scenic Himalayan ridge trek loved for its peaceful forest paths and sweeping valley views, which is a moderate-level difficulty trek of 3 kilometres / one hour and starts from Nature and Culture Homestay.",
    distanceLabel: "3 km from the homestay",
    image: "/images/explore-asurchula-trek-ridge.webp",
    imageAlt: "Asurchula Trek ridge trail and shrine overlooking clouds and Pithoragarh valley",
  },
  {
    id: "chandika-dhura-mandir",
    name: "Chandika Dhura Mandir",
    subtitle: "Sacred Temple",
    description:
      "Discover the spiritual charm of Chandika Dhura Mandir, a revered temple nestled in the hills of Pithoragarh, Uttarakhand.",
    distanceLabel: "5.1 km from the homestay",
    image: "/images/explore-chandika-dhura-mandir.webp",
    imageAlt: "Chandika Dhura Mandir nestled in the hills of Pithoragarh, Uttarakhand",
  },
  {
    id: "chandak",
    name: "Chandak",
    subtitle: "Panoramic Viewpoint",
    description:
      "A breezy ridge overlooking the Pithoragarh bowl, popular for golden-hour walks and Himalayan vistas.",
    distanceLabel: "7 km from the homestay",
    image: "/images/explore-chandak-viewpoint.webp",
    imageAlt: "Chandak mountain viewpoint above the clouds at sunset in Pithoragarh",
  },
  {
    id: "manmahesh-swami-mandir",
    name: "Manmahesh Swami Mandir",
    subtitle: "Sacred Shiva Temple · Majirkanda",
    description:
      "Located in Majirkanda, this temple is dedicated to Lord Shiva. From here, visitors can enjoy breathtaking views of the Himalayas along with the beautiful landscapes of neighbouring Nepal.",
    distanceLabel: "24 km from the homestay",
    image: "/images/explore-manmahesh-swami-mandir.webp",
    imageAlt: "Manmahesh Swami Mandir dedicated to Lord Shiva in Majirkanda against Himalayan hills",
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "homestay", label: "Homestay" },
  { id: "rooms", label: "Rooms" },
  { id: "interiors", label: "Interiors" },
  { id: "nature", label: "Nature & Surroundings" },
  { id: "experiences", label: "Experiences" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-homestay-exterior",
    category: "homestay",
    src: "/images/about-homestay-exterior.webp",
    alt: "Nature and Culture Homestay building exterior and nameboard in Madkharayat, Pithoragarh",
    caption: "Homestay exterior, Madkharayat",
  },
  {
    id: "gal-nature-sunset",
    category: "nature",
    src: "/images/gallery-madkharayat-sunset.webp",
    alt: "Golden sunset sky over green terraced fields and hills in Madkharayat, Pithoragarh",
    caption: "Sunset views & terraced hills",
  },
  {
    id: "gal-homestay-side",
    category: "homestay",
    src: "/images/gallery-homestay-side-view.webp",
    alt: "Side exterior view of Nature and Culture Homestay with rooftop solar panels on the terraced hillside",
    caption: "Hillside exterior & solar roof",
    objectPosition: "object-[50%_42%]",
  },
  {
    id: "gal-room-regular",
    category: "rooms",
    src: "/images/room-regular-actual.webp",
    alt: "Deluxe Room with double bed, timber ceiling, and marble flooring at Nature and Culture Homestay",
    caption: "Deluxe Room",
  },
  {
    id: "gal-room-deluxe",
    category: "rooms",
    src: "/images/gallery-deluxe-room.webp",
    alt: "Premium wood-paneled bedroom with double bed and backlit ceiling at Nature and Culture Homestay",
    caption: "Premium Room",
  },
  {
    id: "gal-room-deluxe-views",
    category: "rooms",
    src: "/images/gallery-deluxe-room-views.webp",
    alt: "Interior views of the wood-paneled Premium Room showing double bed, blue curtains, and ceiling lighting",
    caption: "Wood-paneled Premium Room views",
    objectFit: "contain",
  },
  {
    id: "gal-interior-dining",
    category: "interiors",
    src: "/images/gallery-dining-hall.webp",
    alt: "Handcrafted wooden dining hall with timber tables, chairs, and wall panelling",
    caption: "Wooden dining hall",
  },
  {
    id: "gal-interior-dining-view",
    category: "interiors",
    src: "/images/gallery-dining-hall-view.webp",
    alt: "Wooden dining hall and entrance reception counter at Nature and Culture Homestay",
    caption: "Dining hall & reception counter",
  },
  {
    id: "gal-experience-hospitality",
    category: "experiences",
    src: "/images/gallery-host-welcome.webp",
    alt: "Host family inside the wood-paneled homestay lounge",
    caption: "Warm family hospitality",
    objectPosition: "object-[50%_25%]",
  },
  {
    id: "gal-experience-fireside",
    category: "experiences",
    src: "/images/gallery-evening-gathering.webp",
    alt: "Evening outdoor gathering at Nature and Culture Homestay",
    caption: "Evening fireside gathering",
    objectPosition: "object-[50%_45%]",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Where is Nature and Culture Homestay located?",
    answer:
      "Nature and Culture Homestay is located in Madkharayat, Pithoragarh, Uttarakhand, India (GPS coordinates: 29.6110317, 80.2145067).",
  },
  {
    question: "Who is the founder?",
    answer:
      "The homestay is founded and hosted by Bhuwan Bhatt, welcoming guests with authentic Kumaoni hospitality in Madkharayat, Pithoragarh.",
  },
  {
    question: "What types of rooms are available?",
    answer:
      "Two room categories are available: Deluxe Room and Premium Room. Each room includes an attached bathroom. Specific bed configurations, occupancy limits, and room availability are confirmed upon enquiry.",
  },
  {
    question: "What are the room prices?",
    answer:
      "The Deluxe Room is priced at ₹2,000 per day and the Premium Room is priced at ₹3,000 per day.",
  },
  {
    question: "What facilities are available?",
    answer:
      "Confirmed facilities at the homestay include Wi-Fi, television, geyser for hot water, indoor tea/coffee maker with tea sachets, coffee sachets, and sugar sachets, on-site parking, and attached bathrooms in all rooms.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Check-in is 12:00 PM and check-out is 11:00 AM.",
  },
  {
    question: "How can guests enquire about availability or contact the host?",
    answer:
      "Guests can enquire about room availability and contact host Bhuwan Bhatt directly by phone at +91 9012321223 or +91 7579292593, via WhatsApp enquiry at +91 9012321223, or by email at Natureandculture315@gmail.com.",
  },
  {
    question: "How can guests reach the property?",
    answer:
      "Nature and Culture Homestay is located in Madkharayat, Pithoragarh, Uttarakhand, India (GPS coordinates: 29.6110317, 80.2145067). Guests can open direct navigation via the website's Google Maps Get Directions link or call +91 9012321223 for route guidance.",
  },
  {
    question: "Which nearby attractions can visitors explore?",
    answer:
      "Guests staying at Nature and Culture Homestay can explore notable nearby attractions in Pithoragarh including Asurchula Trek, Chandika Dhura Mandir, and Chandak.",
  },
];
