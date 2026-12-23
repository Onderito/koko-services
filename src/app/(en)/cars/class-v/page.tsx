import type { Metadata } from "next";
import { pageMetadata } from "@/app/data/page-metadata";
import { siteUrl } from "@/app/data/site-config";
import CarPageTemplate from "@/app/cars/car-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";
import { vehicles } from "@/app/data/vehicles";

// The description gives the car's starting prices from the price list.
const car = vehicles.find((v) => v.id === "mercedes-v")!;

export const metadata: Metadata = pageMetadata({
  title: "Mercedes V-Class Private Driver in Nice & Monaco | Kokolimo",
  description: `Mercedes V-Class with a private driver for up to ${car.passengers} passengers, for families and groups: Nice Airport transfers from €${car.prices.nice.transfer}, by the hour from €${car.prices.nice.hourly}.`,
  path: "/cars/class-v",
  image: "/assets/images/cars/class-v/class-v-mercedes.webp",
  imageAlt: "A black Mercedes V-Class with its sliding door open on the quay of Port Hercule, Monaco, at dusk",
  allowPortrait: true,
});

const classVContent = {
  titlePrefix: "The Mercedes V-Class ",
  titleHighlight: "Experience",
  heroDescription:
    "Everybody rides together, with all the bags. The V-Class has leather seats and takes up to 7 passengers.",
  bookLabel: "Book this vehicle",
  heroImageSrc: "/assets/images/cars/class-v/class-v-mercedes.webp",
  heroImageAlt: "Mercedes Class V",
  discoverTitle: "What a ride in the V-Class is like",
  discoverParagraphs: [
    "The side door slides open, and the whole family gets in. There is room for your suitcases, a pushchair, golf bags or skis, so you don't need a second car.",
    `From Nice Airport, the V-Class costs from €${car.prices.cannes.transfer} to [Cannes](/our-services/transfers/cannes-airport-transfer) or [Monaco](/our-services/transfers/monaco-airport-transfer), and from €${car.prices["st-tropez"].transfer} to [Saint-Tropez](/our-services/transfers/saint-tropez-transfer). This is the price for the car, not for each person.`,
    `It is also a good car for a day out. You can book a [private tour](/our-services/private-tours) or keep [your driver by the hour](/our-services/hourly-chauffeur) from €${car.prices.nice.hourly} an hour.`,
  ],
  gallery: [
    {
      src: "/assets/images/cars/class-v/class-v-first.webp",
      alt: "Class V Interior",
    },
    {
      src: "/assets/images/cars/class-v/class-v-second.webp",
      alt: "Class V Exterior",
    },
    {
      src: "/assets/images/cars/class-v/class-v-third.webp",
      alt: "Class V Details",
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
      name: "Climate Control",
      description: "Multi-zone climate control for perfect comfort.",
      icon: "/assets/icons/features/snow.svg",
    },
    {
      name: "Large Luggage",
      description: "Ample space for suitcases, bags, and travel gear.",
      icon: "/assets/icons/features/suit-case.svg",
    },
    {
      name: "7 Passengers",
      description: "Spacious design ideal for group travel or family trips.",
      icon: "/assets/icons/features/users.svg",
    },
  ],
  ctaDescription:
    "Tell us your date, your addresses and how many people you are. We confirm your V-Class and the fixed price before you book.",
  ctaButtonLabel: "Book this vehicle",
};

export default function ClassVPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Our Fleet", url: `${siteUrl}/cars` },
          { name: "Mercedes V-Class", url: `${siteUrl}/cars/class-v` },
        ]}
      />
      <CarPageTemplate {...classVContent} />
    </>
  );
}
