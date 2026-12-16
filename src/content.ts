export const business = {
  name: "LIPRI SAFARIS",
  phone: "+254 708 842 533",
  telephone: "tel:+254708842533",
  whatsapp: "https://wa.me/254708842533",
  street: "Olenguruone Avenue",
  city: "Nairobi",
  country: "Kenya",
  hours: "Open 24 hours",
  rating: "4.9",
  reviews: 599,
  maps: "https://www.google.com/maps/search/?api=1&query=LIPRI+SAFARIS+Olenguruone+Avenue+Nairobi+Kenya",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=LIPRI+SAFARIS+Olenguruone+Avenue+Nairobi+Kenya",
};

export const categories = ["Economy", "Sedans", "SUVs", "Executive", "4x4 & Adventure"] as const;
export type Category = (typeof categories)[number];

export type Vehicle = {
  slug: string;
  name: string;
  category: Category;
  description: string;
  images: { file: string; alt: string }[];
  passengers?: string;
  transmission?: string;
  fuel?: string;
  rate?: string;
  illustrative: boolean;
};

// These entries illustrate catalogue presentation, not confirmed inventory.
export const vehicles: Vehicle[] = [
  {
    slug: "mazda-cx-5",
    name: "Mazda CX-5",
    category: "SUVs",
    description:
      "An example of a refined crossover for city travel or a weekend away. Customers have mentioned Mazda vehicles in their feedback; ask us which models are currently available.",
    images: [
      {
        file: "mazda-cx-5.webp",
        alt: "Illustrative front three-quarter view of a graphite Mazda CX-5",
      },
      {
        file: "mazda-cx-5-rear.webp",
        alt: "Illustrative rear three-quarter view of a graphite Mazda CX-5",
      },
    ],
    illustrative: true,
  },
  {
    slug: "nissan-x-trail",
    name: "Nissan X-Trail",
    category: "SUVs",
    description:
      "The Nissan X-Trail has been mentioned in customer feedback. If a crossover suits your trip, share your travel dates and ask us about current options and specifications.",
    images: [
      {
        file: "nissan-x-trail.webp",
        alt: "Illustrative front three-quarter view of a white Nissan X-Trail",
      },
      {
        file: "nissan-x-trail-rear.webp",
        alt: "Illustrative rear three-quarter view of a white Nissan X-Trail",
      },
    ],
    illustrative: true,
  },
  {
    slug: "toyota-land-cruiser",
    name: "Toyota Land Cruiser",
    category: "4x4 & Adventure",
    description:
      "The Toyota Land Cruiser has been mentioned in customer rental feedback. Tell us where you plan to travel so we can discuss an appropriate vehicle and confirm current availability.",
    images: [
      {
        file: "toyota-land-cruiser.webp",
        alt: "Illustrative front three-quarter view of a graphite Toyota Land Cruiser on a gravel road",
      },
      {
        file: "toyota-land-cruiser-rear.webp",
        alt: "Illustrative rear three-quarter view of a graphite Toyota Land Cruiser",
      },
    ],
    illustrative: true,
  },
];

export const pageMetadata = {
  "/": {
    title: "Car Hire in Nairobi, Kenya | LIPRI SAFARIS",
    description:
      "Explore vehicle hire options in Nairobi with LIPRI SAFARIS. Request a rate or check availability directly by WhatsApp or phone, 24 hours a day.",
  },
  "/fleet": {
    title: "Explore Vehicle Hire Options in Nairobi | LIPRI SAFARIS",
    description:
      "Explore illustrative SUV, sedan and 4x4 car hire categories and ask LIPRI SAFARIS about available vehicles and rental rates for your dates.",
  },
  "/booking": {
    title: "Request a Car Rental in Nairobi | LIPRI SAFARIS",
    description:
      "Share your travel dates, pickup location and vehicle preference to prepare a Nairobi car hire enquiry and send it to LIPRI SAFARIS on WhatsApp.",
  },
  "/about": {
    title: "About Our Nairobi Car Hire Service | LIPRI SAFARIS",
    description:
      "Get to know LIPRI SAFARIS, a Nairobi car rental business focused on well-maintained vehicles, helpful service and convenient enquiries.",
  },
  "/contact": {
    title: "Contact Us in Nairobi | LIPRI SAFARIS",
    description:
      "Call or WhatsApp LIPRI SAFARIS on +254 708 842 533. Find directions to Olenguruone Avenue, Nairobi, and enquire 24 hours a day.",
  },
  ...Object.fromEntries(
    vehicles.map((vehicle) => [
      `/fleet/${vehicle.slug}`,
      {
        title: `${vehicle.name} Hire Enquiries in Nairobi | LIPRI SAFARIS`,
        description: `Explore an illustrative ${vehicle.name} and enquire about current options, specifications and rates with LIPRI SAFARIS in Nairobi.`,
      },
    ]),
  ),
} as Record<string, { title: string; description: string }>;
