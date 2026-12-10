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
  titlePrefix: "Mercedes S-Class  ",
  titleHighlight: "Excellence Defined",
  heroDescription:
    "The pinnacle of luxury with handcrafted interior, advanced technology, and unparalleled comfort for discerning clients.",
  bookLabel: "Book this vehicle",
  heroImageSrc: "/assets/images/cars/class-s/class-s.webp",
  heroImageAlt: "Mercedes Class S",
  discoverTitle: "Discover the Mercedes Class-S",
  discoverTitleMobile: (
    <>
      Discover the Mercedes <br /> Class- S
    </>
  ),
  discoverParagraphs: [
    "The Mercedes Class-S represents the pinnacle of luxury sedans, combining elegant design with cutting-edge technology. Its premium leather seats, spacious interior, and advanced safety features ensure an exceptionally smooth and comfortable ride.",
    "Perfect for business trips, airport transfers, or touring the French Riviera, the Class-S offers a sophisticated environment with customizable seating, ambient lighting, and advanced climate control for every passenger.",
    "Equipped with top-tier safety features and modern amenities, the Mercedes Class-S provides a first-class travel experience. Enjoy ample legroom, high-quality materials, and refined details that make every journey truly unforgettable.",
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
      name: "4 Passengers",
      description:
        "Spacious seating for up to 4 passengers, ideal for business or personal travel.",
      icon: "/assets/icons/features/users.svg",
    },
  ],
  ctaDescription:
    "Book your Mercedes Class-S today and enjoy the ultimate in comfort, style, and sophistication for your next journey.",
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
