import type { Metadata } from "next";
import { pageMetadata } from "@/app/data/page-metadata";
import { siteUrl } from "@/app/data/site-config";
import CarPageTemplate from "@/app/cars/car-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";
import { vehicles } from "@/app/data/vehicles";

// The description gives the car's starting prices from the price list.
const car = vehicles.find((v) => v.id === "mercedes-s")!;

export const metadata: Metadata = pageMetadata({
  title: "Mercedes S-Class Private Driver in Nice & Monaco | Kokolimo",
  description: `Mercedes S-Class with a private driver for up to ${car.passengers} passengers: Nice Airport transfers from €${car.prices.nice.transfer}, by the hour from €${car.prices.nice.hourly}, in Nice, Cannes and Monaco.`,
  path: "/cars/class-s",
  image: "/assets/images/cars/class-s/class-s.webp",
  imageAlt: "A black Mercedes S-Class on a road lined with plane trees",
  allowPortrait: true,
});

const classSContent = {
  titlePrefix: "The Mercedes S-Class ",
  titleHighlight: "Experience",
  heroDescription:
    "Your driver opens the door, and you sit back in a quiet car with soft leather seats. The S-Class takes up to 3 passengers.",
  bookLabel: "Book this vehicle",
  heroImageSrc: "/assets/images/cars/class-s/class-s.webp",
  heroImageAlt: "Mercedes Class S",
  discoverTitle: "What a ride in the S-Class is like",
  discoverParagraphs: [
    "The S-Class is very quiet, even on the motorway. You have a lot of room for your legs, so you can rest after your flight or make a call before a meeting.",
    `Many clients choose it for their arrival in Monaco. Our [luxury transfer from Nice Airport to Monaco](/our-services/transfers/luxury-monaco-transfer) starts from €${car.prices.monaco.transfer} in an S-Class, and your driver meets you in arrivals.`,
    `You can also keep the car and [your driver by the hour](/our-services/hourly-chauffeur) from €${car.prices.nice.hourly} an hour. If you are more than ${car.passengers} people, take the [V-Class](/cars/class-v).`,
  ],
  gallery: [
    {
      src: "/assets/images/cars/class-s/class-s-first.webp",
      alt: "Class S Interior",
    },
    {
      src: "/assets/images/cars/class-s/class-s-second.webp",
      alt: "Class S Exterior",
    },
    {
      src: "/assets/images/cars/class-s/class-s-third.webp",
      alt: "Class S Details",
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
      name: "Safety Features",
      description:
        "Equipped with top-tier safety systems to ensure peace of mind on every journey.",
      icon: "/assets/icons/features/safety.svg",
    },
    {
      name: "Advanced Tech",
      description:
        "Cutting-edge infotainment, connectivity, and climate control for a modern travel experience.",
      icon: "/assets/icons/features/mobile.svg",
    },
    {
      name: "3 Passengers",
      description:
        "Room for up to 3 passengers, for business trips, couples and special evenings.",
      icon: "/assets/icons/features/users.svg",
    },
  ],
  ctaDescription:
    "Tell us your date and your addresses. We confirm your S-Class and the fixed price before you book.",
  ctaButtonLabel: "Book this vehicle",
};

export default function ClassSPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Our Fleet", url: `${siteUrl}/cars` },
          { name: "Mercedes S-Class", url: `${siteUrl}/cars/class-s` },
        ]}
      />
      <CarPageTemplate {...classSContent} />
    </>
  );
}
