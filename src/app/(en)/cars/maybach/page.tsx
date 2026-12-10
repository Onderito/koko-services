import type { Metadata } from "next";
import { pageMetadata } from "@/app/data/page-metadata";
import { siteUrl } from "@/app/data/site-config";
import CarPageTemplate from "@/app/cars/car-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";
import { vehicles } from "@/app/data/vehicles";

// The description gives the car's starting prices from the price list.
const car = vehicles.find((v) => v.id === "mercedes-maybach")!;

export const metadata: Metadata = pageMetadata({
  title: "Mercedes Maybach Chauffeur | French Riviera | Kokolimo",
  description: `Mercedes Maybach with a private driver for up to ${car.passengers} passengers: Nice Airport transfers from €${car.prices.nice.transfer}, by the hour from €${car.prices.nice.hourly}, for VIPs, weddings and executives.`,
  path: "/cars/maybach",
  image: "/assets/images/cars/maybach/maybach.webp",
  imageAlt: "A black Mercedes-Maybach on a tree-lined road",
  allowPortrait: true,
});

const maybachContent = {
  titlePrefix: "Mercedes Maybach ",
  titleHighlight: "Prestige Perfected",
  heroDescription:
    "Experience unparalleled opulence with driver-driven excellence, handcrafted details, and royal-level comfort.",
  bookLabel: "Book this vehicle",
  heroImageSrc: "/assets/images/cars/maybach/maybach.webp",
  heroImageAlt: "Mercedes Maybach",
  discoverTitle: "Discover the Mercedes Maybach",
  discoverParagraphs: [
    "The Mercedes Maybach is the ultimate expression of luxury and elegance in automotive design. Featuring ultra-premium leather seats, spacious legroom, and sophisticated craftsmanship, every journey feels like first-class travel.",
    "Ideal for VIPs, business executives, or luxury travelers along the French Riviera, the Maybach offers a refined atmosphere with ambient lighting, advanced climate control, and customizable seating for optimal comfort.",
    "Equipped with cutting-edge technology, high-end entertainment systems, and top-tier safety features, the Mercedes Maybach ensures a seamless, safe, and luxurious travel experience.",
  ],
  gallery: [
    {
      src: "/assets/images/cars/maybach/maybach-first.webp",
      alt: "Maybach Interior",
    },
    {
      src: "/assets/images/cars/maybach/maybach-second.webp",
      alt: "Maybach Exterior",
    },
    {
      src: "/assets/images/cars/maybach/maybach-third.webp",
      alt: "Maybach Details",
    },
  ],
  features: [
    {
      name: "Luxury Seats",
      description:
        "Premium leather seating for maximum comfort on every journey.",
      icon: "/assets/icons/features/star.svg",
    },
    {
      name: "Safety & Privacy",
      description:
        "Top-tier safety features and privacy options ensure a secure and discreet ride.",
      icon: "/assets/icons/features/safety.svg",
    },
    {
      name: "Advanced Tech",
      description:
        "State-of-the-art infotainment, connectivity, and climate systems for a high-end experience.",
      icon: "/assets/icons/features/mobile.svg",
    },
    {
      name: "VIP Capacity",
      description:
        "Spacious seating for up to 4 passengers, ideal for VIP travel and executive journeys.",
      icon: "/assets/icons/features/users.svg",
    },
  ],
  ctaDescription:
    "Book your Mercedes Maybach today and enjoy the ultimate in comfort, style, and sophistication for your next journey.",
  ctaButtonLabel: "Book this vehicle",
};

export default function MaybachPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Our Fleet", url: `${siteUrl}/cars` },
          { name: "Mercedes-Maybach", url: `${siteUrl}/cars/maybach` },
        ]}
      />
      <CarPageTemplate {...maybachContent} />
    </>
  );
}
