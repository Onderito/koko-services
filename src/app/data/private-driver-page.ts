// The page /private-driver: how to book a private driver, in numbered steps, with the prices, the cars and a link to
// each town page. Rendered by the service page template (app/(en)/private-driver/page.tsx).

import { startingPrices, vehicles } from "./vehicles";
import { townPages } from "./town-pages";
import type { ServicePageConfig } from "./service-pages";

const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
const car = (id: string) => vehicles.find(v => v.id === id)!;
const E_CLASS = car("mercedes-e");
const V_CLASS = car("mercedes-v");
const S_CLASS = car("mercedes-s");
const MAYBACH = car("mercedes-maybach");

// One short line per town, for the cards.
const TOWN_LINES: Record<string, string> = {
  monaco: "Go to Monte-Carlo, Port Hercule or the Grand Prix.",
  cannes: "Go to the Croisette, the port or the Film Festival.",
  "saint-tropez": "Go to your villa, the beach clubs or the old port.",
  "saint-jean-cap-ferrat": "Go to your villa or your hotel on the cape.",
  nice: "Start from the airport, your hotel or the old town.",
  chamonix: "Go to your chalet, the ski lifts or Megève.",
};

export const privateDriverPage: ServicePageConfig = {
  slug: "private-driver",
  path: "/private-driver",
  metadata: {
    title: "How to Book a Private Driver in Nice & Monaco | Kokolimo",
    description: `Book a private driver on the French Riviera in three steps. From ${eur(startingPrices.hourly)} an hour or ${eur(startingPrices.transfer("nice"))} from Nice Airport. Mercedes cars, fixed price, 24/7.`,
    keywords: ["book a private driver French Riviera", "private driver Nice", "private driver Monaco", "private driver Cannes", "private driver Saint-Tropez"],
  },
  serviceLabel: "Private driver",
  heroTitle: "Book a Private Driver on the French Riviera: How It Works",
  heroDescription: "Tell us where you want to go. We send you a fixed price, and your driver comes to your door.",
  heroImageSrc: "/assets/images/articles/art-private-driver.jpg",
  heroImageAlt: "A private driver opens the door of a black Mercedes S-Class for a passenger at dusk",
  heroAction: { label: "Get my quote", href: "/#book" },
  ctaPhoto: "/assets/images/banners/svc-hourly.jpg",
  introTitle: "What a private driver does for you",
  introDescription: "You get a car and a driver for one trip, a few hours or a full day. You choose the times and the stops.",
  panels: [
    {
      title: "For one trip",
      text: `We drive you from Nice Airport to [Nice](/our-services/transfers/nice-airport-transfer) from ${eur(E_CLASS.prices.nice.transfer)}, and to [Cannes](/our-services/transfers/cannes-airport-transfer) or [Monaco](/our-services/transfers/monaco-airport-transfer) from ${eur(E_CLASS.prices.monaco.transfer)}. The first hour of waiting at the airport is included.`,
      theme: "dark",
    },
    {
      title: "By the hour",
      text: `Your [driver stays with you](/our-services/hourly-chauffeur) from ${eur(startingPrices.hourly)} an hour, for four hours or more. A full day of eight hours starts from ${eur(startingPrices.fullDay)}.`,
      theme: "light",
    },
  ],
  itinerariesTitle: "How it works",
  itinerariesDescription: "Booking takes a few minutes, and we answer day and night.",
  itineraries: [
    {
      duration: "Before your trip",
      title: "Book your driver",
      description: "Have your date, your pickup address and the number of people ready.",
      stops: [
        "Tell us where you start, where you go and when.",
        "We send you a fixed price for the car you want.",
        "You say yes, and we confirm your booking in writing.",
      ],
    },
    {
      duration: "On the day",
      title: "Meet your driver",
      description: "Your driver comes to your hotel, your villa, your yacht or the airport.",
      stops: [
        "At the airport, your driver waits in arrivals with your name on a sign.",
        "We put your bags in the car and drive you to your door.",
        "If you booked by the hour, your driver waits at each stop.",
      ],
    },
  ],
  practicalTitle: "Choose your car",
  practicalDescription: "Each car comes with a professional driver. The prices are for one hour.",
  practicalDetails: [
    { title: `E-Class, from ${eur(E_CLASS.prices.nice.hourly)}`, text: `The [E-Class](/cars/class-e) takes up to ${E_CLASS.passengers} people. It is a good choice for the airport and for meetings.` },
    { title: `V-Class, from ${eur(V_CLASS.prices.nice.hourly)}`, text: `The [V-Class](/cars/class-v) takes up to ${V_CLASS.passengers} people with their bags. Families and groups choose it.` },
    { title: `S-Class, from ${eur(S_CLASS.prices.nice.hourly)}`, text: `The [S-Class](/cars/class-s) is very quiet, with a lot of room for your legs. You can also book it for a [luxury transfer to Monaco](/our-services/transfers/luxury-monaco-transfer).` },
    { title: `Maybach, from ${eur(MAYBACH.prices.nice.hourly)}`, text: "The [Maybach](/cars/maybach) is our most special car. Clients book it for weddings and big evenings." },
  ],
  bookingReasons: true,
  audienceTitle: "Who books",
  audienceAccent: "a private driver",
  audienceDescription: "Our clients want an easy trip, without a rental car or a search for parking.",
  audienceCards: [
    { title: "Visitors who land in Nice", text: "Your driver follows your flight and waits for you if it is late.", icon: "/assets/icons/services/plane.webp", iconAlt: "Airport arrival icon" },
    { title: "Business travellers", text: "You go from one meeting to the next, and your driver waits outside.", icon: "/assets/icons/services/suit-case.webp", iconAlt: "Business travel icon" },
    { title: "Families and groups", text: "Everybody rides in the same car, with all the bags.", icon: "/assets/icons/services/multiple-suit-case.webp", iconAlt: "Families and groups icon" },
  ],
  localLinksTitle: "Choose your town",
  localLinksDescription: "Each page gives the prices, the pickup places and the answers for that town.",
  localLinks: Object.values(townPages).map(page => ({
    href: page.path,
    label: `Private driver in ${page.serviceLabel}`,
    description: TOWN_LINES[page.slug] ?? "See the prices and the pickup places.",
  })),
  faq: [
    {
      question: "How much does a private driver cost on the French Riviera?",
      answer: `A private driver starts from ${eur(startingPrices.hourly)} an hour in a Mercedes E-Class. A transfer from Nice Airport starts from ${eur(E_CLASS.prices.nice.transfer)} to Nice and ${eur(E_CLASS.prices.monaco.transfer)} to Monaco or Cannes. We confirm your price in writing before you book.`,
    },
    { question: "How early should I book?", answer: "Book as soon as you know your dates. For the Monaco Grand Prix, the Cannes Film Festival and the summer, book several weeks ahead." },
    { question: "Which languages do your drivers speak?", answer: "Our drivers speak English, French, Russian and Turkish. Tell us which language you want when you book." },
    { question: "Can I change my plans during the day?", answer: "Yes, if you book by the hour. Tell your driver where you want to go next." },
    { question: "Can I cancel?", answer: "Yes. You can cancel at no cost until five days before your pickup. If you cancel later than that, the full price is charged." },
  ],
  cta: {
    title: "Book your private driver",
    description: "Tell us your date and your addresses. We send you a fixed price.",
    buttonText: "Get my quote",
    buttonHref: "/#book",
  },
};
