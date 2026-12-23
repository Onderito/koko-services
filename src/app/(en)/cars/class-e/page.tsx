// The E-Class page, on the same template as the S-Class, V-Class and Maybach pages. Its facts are the ones stated
// elsewhere on the site: up to 3 passengers (data/vehicles), flight tracking, meet and greet, a fixed price confirmed
// before the ride, and no luggage figure. Its photos are generated in the style of the other cars' photos.

import type { Metadata } from "next";
import { pageMetadata } from "@/app/data/page-metadata";
import { siteUrl } from "@/app/data/site-config";
import CarPageTemplate from "@/app/cars/car-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";
import { vehicles } from "@/app/data/vehicles";

// The description gives the car's starting prices from the price list.
const car = vehicles.find((v) => v.id === "mercedes-e")!;

export const metadata: Metadata = pageMetadata({
  title: "Mercedes E-Class Private Driver in Nice & Monaco | Kokolimo",
  description: `Mercedes E-Class with a private driver for up to ${car.passengers} passengers: Nice Airport transfers from €${car.prices.nice.transfer}, by the hour from €${car.prices.nice.hourly}, in Nice, Cannes and Monaco.`,
  path: "/cars/class-e",
  image: "/assets/images/cars/class-e/class-e.webp",
  imageAlt: "A black Mercedes E-Class on a road lined with plane trees above the Riviera hills",
  allowPortrait: true,
});

const classEContent = {
  titlePrefix: "The Mercedes E-Class ",
  titleHighlight: "Experience",
  heroDescription:
    "A quiet and comfortable car for the airport, your meetings and your evenings. The E-Class takes up to 3 passengers.",
  bookLabel: "Book this vehicle",
  heroImageSrc: "/assets/images/cars/class-e/class-e.webp",
  heroImageAlt: "Mercedes Class E",
  discoverTitle: "What a ride in the E-Class is like",
  discoverParagraphs: [
    "Your driver follows your flight and waits in arrivals with your name on a sign. Your bags go in the car, and you sit in a cool, quiet cabin.",
    `The E-Class is also our best price. A transfer from Nice Airport starts from €${car.prices.nice.transfer} to [Nice](/our-services/transfers/nice-airport-transfer), and from €${car.prices.monaco.transfer} to [Monaco](/our-services/transfers/monaco-airport-transfer) or [Cannes](/our-services/transfers/cannes-airport-transfer). We confirm the price before the ride, and it does not change.`,
    `Do you have several stops? Keep the car and [your driver by the hour](/our-services/hourly-chauffeur) from €${car.prices.nice.hourly} an hour.`,
  ],
  gallery: [
    {
      src: "/assets/images/cars/class-e/class-e-first.webp",
      alt: "Class E Interior",
    },
    {
      src: "/assets/images/cars/class-e/class-e-second.webp",
      alt: "Class E Cabin",
    },
    {
      src: "/assets/images/cars/class-e/class-e-third.webp",
      alt: "Class E Exterior",
    },
  ],
  features: [
    {
      name: "Business Comfort",
      description:
        "Comfortable seats and a quiet cabin, to work or rest between appointments.",
      icon: "/assets/icons/features/star.svg",
    },
    {
      name: "Safety Features",
      description:
        "Modern safety and driver-assistance systems for peace of mind on every journey.",
      icon: "/assets/icons/features/safety.svg",
    },
    {
      name: "Advanced Tech",
      description:
        "Connectivity and climate control for a comfortable, modern ride.",
      icon: "/assets/icons/features/mobile.svg",
    },
    {
      name: "3 Passengers",
      description:
        "Room for up to 3 passengers, ideal for business travellers and couples.",
      icon: "/assets/icons/features/users.svg",
    },
  ],
  ctaDescription:
    "Tell us your date and your addresses. We confirm your E-Class and the fixed price before you book.",
  ctaButtonLabel: "Book this vehicle",
};

export default function ClassEPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Our Fleet", url: `${siteUrl}/cars` },
          { name: "Mercedes E-Class", url: `${siteUrl}/cars/class-e` },
        ]}
      />
      <CarPageTemplate {...classEContent} />
    </>
  );
}
