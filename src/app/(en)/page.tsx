import HomeHero from "@/app/landing/home-hero";
import Services from "@/app/landing/services";
import Towns from "@/app/landing/towns";
import Performances from "@/app/landing/performances";
import Cars from "@/app/landing/cars";
import CtaCloser from "@/app/landing/cta-closer";
import Reviews from "@/app/landing/reviews";
import Pricing from "@/app/landing/pricing";
import Steps from "@/app/landing/steps";
import Vip from "@/app/landing/vip";
import Faq from "@/app/landing/faq";
import Blogs from "@/app/landing/blogs";
import Footer from "@/app/layout/footer";
import type { Metadata } from "next";
import { pageMetadata } from "@/app/data/page-metadata";
import { businessGeo } from "@/app/data/site-config";
import { startingPrices } from "@/app/data/vehicles";
import { AntiSection } from "@/app/ui/anti";
import BookingReasons from "@/app/ui/booking-reasons";
import HomePageJsonLd from "@/app/ui/schema/home-page-json-ld";

// Home title and description: the service people search and the region first, the brand last; the description names
// the towns and gives the starting prices of the price list (data/vehicles.tsx); the same text in the sharing tags,
// plus the business's map location. The title stays under 60 characters, the description under 155.
const homeTitle = "Private Driver & Chauffeur on the French Riviera | Kokolimo";
const homeDescription = `Private driver in Nice, Cannes, Antibes, Monaco and Saint-Tropez: Nice Airport transfers from €${startingPrices.transfer("nice")}, hourly chauffeur from €${startingPrices.hourly}. Mercedes, fixed prices, 24/7.`;

export const metadata: Metadata = {
  ...pageMetadata({ title: homeTitle, description: homeDescription, path: "" }),
  // Where the business is, for maps and directories that read these tags (Google reads the LocalBusiness data).
  other: {
    "geo.region": "FR-06",
    "geo.placename": "Nice",
    "geo.position": `${businessGeo.latitude};${businessGeo.longitude}`,
    ICBM: `${businessGeo.latitude}, ${businessGeo.longitude}`,
  },
};

// The home page's blocks, in order: services, the towns, performance, fleet, CTA banner, reviews, the four reasons
// travellers book (ratings, the company, languages, terms), pricing, process, what every ride includes, questions,
// articles gallery, then the footer's CTA banner and columns. Each section is a full-width band that sets its header tone.
export default function Home() {
  return (
    <>
      <HomePageJsonLd language="en" name={homeTitle} description={homeDescription} />
      <HomeHero />
      <Services />
      <Towns />
      <Performances />
      <Cars home />
      <CtaCloser />
      <Reviews />
      <AntiSection tone="white" labelledBy="service-reasons-title">
        <BookingReasons home />
      </AntiSection>
      <Pricing />
      <Steps />
      <Vip />
      <Faq />
      <Blogs />
      <Footer />
    </>
  );
}
