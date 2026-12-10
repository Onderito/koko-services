// The "Private driver in <town>" pages (docs/plans/2026-12-10-town-pages-plan.md in the koko project): one page per
// town for the searches "private driver <town>", covering every service from that town (the airport transfer, a driver
// by the hour, tours, yacht pickups, events) with the prices of the price list (data/vehicles.tsx) and the places,
// times and events the site's other pages already state. Written in short, complete sentences, with links on the
// words that name another page ("[words](/path)" in the panels, story and pickup places). Rendered at
// /private-driver/<town> by the service page template; the French twins are in data/fr/towns.ts.

import { startingPrices, vehicles } from "./vehicles";
import type { ServicePageConfig } from "./service-pages";

const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
const car = (id: string) => vehicles.find(v => v.id === id)!;
const E_CLASS = car("mercedes-e");
const V_CLASS = car("mercedes-v");
const S_CLASS = car("mercedes-s");
const MAYBACH = car("mercedes-maybach");
const HOURLY = startingPrices.hourly;
const FULL_DAY = startingPrices.fullDay;

export const townPages: Record<string, ServicePageConfig> = {
  monaco: {
    slug: "monaco",
    path: "/private-driver/monaco",
    metadata: {
      title: "Private Driver in Monaco | Kokolimo",
      description: `Private driver in Monaco from ${eur(E_CLASS.prices.monaco.transfer)} from Nice Airport or ${eur(HOURLY)} an hour: meet and greet, flight tracking, Monte-Carlo hotels, Port Hercule and the Grand Prix.`,
      keywords: [
        "private driver Monaco",
        "private chauffeur Monaco",
        "chauffeur service Monaco",
        "private driver Monte-Carlo",
        "Nice Airport to Monaco private driver",
      ],
    },
    serviceLabel: "Monaco",
    heroTitle: "Private Driver in Monaco",
    heroDescription:
      "We meet you at Nice Côte d'Azur Airport and drive you to Monaco in 30 to 40 minutes. Your driver takes you to your hotel, your yacht or the Casino Square. You can also keep the same driver by the hour.",
    heroImageSrc: "/assets/images/services/monaco.webp",
    heroImageAlt: "Private driver service in Monaco",
    introTitle: "What your driver does in Monaco",
    introDescription:
      "Monaco has no airport, so most trips start at Nice Côte d'Azur. We drive you from the airport, stay with you by the hour, take you on day tours and bring you to your yacht. We also work through the Grand Prix and the Yacht Show.",
    panels: [
      {
        title: "From Nice Airport to Monaco",
        text: `We track your flight and wait for you in arrivals with a name board. The drive takes 30 to 40 minutes on the motorway or the coast road. A [Nice Airport to Monaco transfer](/our-services/transfers/monaco-airport-transfer) starts at ${eur(E_CLASS.prices.monaco.transfer)} in a Mercedes E-Class, and the first hour of waiting is included.`,
        theme: "dark",
      },
      {
        title: "A driver by the hour in Monaco",
        text: `Book a [driver by the hour in Monaco](/our-services/hourly-chauffeur/monaco) from ${eur(HOURLY)} an hour, or ${eur(FULL_DAY)} for a full day. Your driver waits between your stops. You never have to look for parking in Monaco's tunnels.`,
        theme: "light",
      },
    ],
    story: {
      title: "Getting around Monaco with a private driver",
      paragraphs: [
        "Monaco is small, but it is built on several levels, with tunnels and ramps between them. Parking is hard to find. Your driver drops you at the door of the [Hôtel de Paris](/blog/hotel-de-paris-monte-carlo-transfer), the [Hermitage](/blog/hermitage-monte-carlo-transfer) or the [Monte-Carlo Bay](/blog/monte-carlo-bay-transfer). Then the driver waits nearby or comes back when you are ready.",
        "Many of our Monaco trips begin or end on the water. We pick up guests on the quay at [Port Hercule](/our-services/yacht-transfers/monaco) and at the Yacht Club. We also drive [yacht crews](/our-services/yacht-transfers/crew-transportation) to Nice Airport for crew changes. If you are in a hurry, the [helicopter from Nice Airport](/blog/nice-airport-to-monaco-heliport) takes about seven minutes, and your driver meets you at the heliport.",
        "The [Monaco Grand Prix](/our-services/events/monaco-grand-prix) in May and the [Monaco Yacht Show](/our-services/events/monaco-yacht-show) in September close roads and fill the hotels. We plan every pickup around the closures. On those days, it helps to keep the same driver from morning to night.",
        "We also pick you up in Cap-d'Ail and Beausoleil, just outside Monaco. A [private tour of Monaco and Èze](/our-services/private-tours/monaco) makes an easy day out, and we can drive you on to Nice, Cannes or Saint-Tropez.",
      ],
    },
    practicalTitle: "Where we pick you up in Monaco",
    practicalDescription: "These are the places our clients ask for most. Each one is 30 to 40 minutes from Nice Airport by road.",
    practicalDetails: [
      { title: "Monte-Carlo and the Casino Square", text: "We pick you up at the Hôtel de Paris, the Hermitage, the [Métropole](/blog/hotel-metropole-monte-carlo-transfer) or the Casino, all in the centre of Monte-Carlo." },
      { title: "Port Hercule and the Yacht Club", text: "We meet you on the quay when you arrive by sea. When you leave, we take you back to your yacht." },
      { title: "Monaco-Ville", text: "We drive you up to the Rock and the Prince's Palace, then down to the harbour for lunch." },
      { title: "Larvotto", text: "This is the beach side of Monaco, with the Monte-Carlo Bay hotel and its restaurants." },
      { title: "The Monaco heliport", text: "Your driver meets your helicopter from Nice Airport. The flight takes about seven minutes." },
      { title: "Cap-d'Ail and Beausoleil", text: "We pick you up at your villa or residence in Cap-d'Ail or Beausoleil, right next to Monaco." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver in Monaco",
    audienceDescription: "You get one driver for the airport, the hotel and the evening, with no taxi to find and no parking to look for.",
    audienceCards: [
      {
        title: "Business travellers",
        text: "You have meetings in Monte-Carlo. Your driver waits outside and takes you back to the airport at the end of the day.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Business travel icon",
      },
      {
        title: "Families and groups",
        text: `The V-Class seats up to ${V_CLASS.passengers} passengers with their luggage. It is the easy choice from Nice Airport to your hotel or residence.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Families and groups icon",
      },
      {
        title: "Yacht guests and events",
        text: "We meet you on the quay at Port Hercule, and we plan Grand Prix and Yacht Show days around the road closures.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Yacht and events icon",
      },
    ],
    localLinksTitle: "Our Monaco services",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/transfers/monaco-airport-transfer",
        label: "Nice Airport to Monaco transfer",
        description: `One way from ${eur(E_CLASS.prices.monaco.transfer)}. The drive takes 30 to 40 minutes, and we meet you in arrivals.`,
      },
      {
        href: "/our-services/hourly-chauffeur/monaco",
        label: "Hourly chauffeur in Monaco",
        description: `From ${eur(HOURLY)} an hour or ${eur(FULL_DAY)} a day, with the same driver all day.`,
      },
      {
        href: "/our-services/private-tours/monaco",
        label: "Private tour of Monaco and Èze",
        description: "Spend four hours in Monaco, or eight hours with Èze.",
      },
      {
        href: "/our-services/yacht-transfers/monaco",
        label: "Yacht transfer to Port Hercule",
        description: "We drive you from Nice Airport to your yacht's quay.",
      },
      {
        href: "/our-services/events/monaco-grand-prix",
        label: "Monaco Grand Prix chauffeur",
        description: "Every May, we plan your days around the circuit closures.",
      },
      {
        href: "/our-services/events/monaco-yacht-show",
        label: "Monaco Yacht Show chauffeur",
        description: "Every September, from Nice Airport to Port Hercule.",
      },
    ],
    relatedGuidesTitle: "Our drivers' guides to Monaco",
    relatedGuidesDescription: "Our drivers wrote these guides to the airport route, the heliport, the hotels and the streets of Monaco.",
    relatedGuides: [
      { href: "/blog/getting-around-monaco", label: "How to Get Around Monaco", description: "How the tunnels, lifts and parking work, and how to get from one district to the next." },
      { href: "/blog/nice-airport-to-monaco", label: "Nice Airport to Monaco Transfer Guide", description: "The times, routes and prices from the airport to Monaco." },
      { href: "/blog/nice-airport-to-monaco-heliport", label: "Nice Airport to Monaco: Car vs Helicopter", description: "When the helicopter saves time, and when the car is the better choice." },
      { href: "/blog/hotel-de-paris-monte-carlo-transfer", label: "Hôtel de Paris Monte-Carlo Transfer", description: "How you arrive at the hotel on the Casino Square from Nice Airport." },
    ],
    faq: [
      {
        question: "How much is a private driver from Nice Airport to Monaco?",
        answer: `It starts at ${eur(E_CLASS.prices.monaco.transfer)} one way in a Mercedes E-Class. A V-Class costs ${eur(V_CLASS.prices.monaco.transfer)}, an S-Class ${eur(S_CLASS.prices.monaco.transfer)} and a Maybach ${eur(MAYBACH.prices.monaco.transfer)}. The price includes one hour of waiting at arrivals, and we confirm it in writing before you book.`,
      },
      {
        question: "How long is the drive from Nice Airport to Monaco?",
        answer: "It takes about 30 to 40 minutes on the motorway or the coast road, depending on traffic. Allow more time during the Grand Prix and the Yacht Show. We plan the route around the road closures.",
      },
      {
        question: "Can I keep the driver by the hour in Monaco?",
        answer: `Yes. It costs ${eur(HOURLY)} an hour in a Mercedes E-Class, for four hours or more, or ${eur(FULL_DAY)} for a full day of eight hours. Your driver waits between your stops and follows your plans.`,
      },
      {
        question: "Where will my driver meet me at Nice Airport?",
        answer: "Your driver waits for you in the arrivals hall of Terminal 1 or 2, with your name on a board. We track your flight, so your driver is there even if you land late.",
      },
      {
        question: "Do you pick up from yachts and the heliport in Monaco?",
        answer: "Yes. We pick you up on the quay at Port Hercule or at the Yacht Club, and we meet helicopters at the Monaco heliport.",
      },
      {
        question: "Which car should I choose in Monaco?",
        answer: `The E-Class and the S-Class seat up to ${E_CLASS.passengers} passengers. The V-Class seats up to ${V_CLASS.passengers} with their luggage, and the Maybach is for special occasions. Each car comes with a professional driver.`,
      },
    ],
    cta: {
      title: "Book your private driver in Monaco",
      description: "Tell us your flight or pickup time and your address in Monaco. We confirm the car and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
};
