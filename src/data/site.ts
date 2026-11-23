/**
 * Central brand + business configuration.
 * Replace these values with the real business details before going live.
 * Everything downstream reads from here, so there is a single source of truth.
 */

export const site = {
  name: "Travelbees",
  legalName: "Travelbees Travels",
  tagline: "Travel. Explore. Create Stories.",
  description:
    "Travelbees designs curated holidays, fixed-departure group tours and tailor-made adventures for travellers across India.",
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  addressLine: "1181/m, 12th Main Rd, Srinagar, Banashankari 1st Stage, Bengaluru, Karnataka 560050",
  addressNote: "",
  phone: "+91 7975765633",
  phoneHref: "tel:+917975765633",
  whatsapp: "+91 7975765633",
  whatsappHref: "https://wa.me/917975765633",
  email: "info@travelbeesholidays.com",
  emailHref: "mailto:info@travelbeesholidays.com",
  hours: "Mon – Sat · 9:30 AM – 7:00 PM IST",
  facebookHref: "https://www.facebook.com/61596146575499",
  instagramHandle: "@travel_bees_holidays",
  instagramHref: "https://instagram.com/travel_bees_holidays",
  googleReviewsHref: "https://www.google.com/maps/",
  url: "https://travelbeesholidays.com/",
} as const;

export const nav = [
  { label: "Group Tours", href: "/group-departures" },
  { label: "International", href: "/inspiration#International" },
  { label: "Domestic", href: "/inspiration#Domestic" },
  { label: "Custom Trips", href: "/custom-trip" },
  // { label: "About Us", href: "/about" },
  // { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faqs" },
] as const;

export const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "Group Tours", href: "/group-departures" },
      { label: "Custom Trips", href: "/custom-trip" },
      { label: "About Us", href: "/about" },
      // { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Visa Assistance", href: "/custom-trip" },
      { label: "Flights", href: "/custom-trip" },
      { label: "Domestic Packages", href: "/inspiration#Domestic" },
      { label: "International Packages", href: "/inspiration#International" },
      { label: "Honeymoon Packages", href: "/custom-trip" },
      // { label: "Corporate Travel", href: "/custom-trip" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/final-cta" },
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms & Conditions", href: "/legal/terms" },
  { label: "Cancellation Policy", href: "/legal/cancellation" },
  { label: "Refund Policy", href: "/legal/refund" },
  { label: "Cookie Policy", href: "/legal/cookies" },
] as const;
