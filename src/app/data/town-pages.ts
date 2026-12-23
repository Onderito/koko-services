// The "Private driver in <town>" pages (docs/plans/2026-12-10-town-pages-plan.md in the koko project): one page per
// town for the searches "private driver <town>", covering every service from that town (the airport transfer, a driver
// by the hour, tours, yacht pickups, events) with the prices of the price list (data/vehicles.tsx) and the places,
// times and events the site's other pages already state. Written in short, complete sentences, with links on the
// words that name another page ("[words](/path)" in the panels, story and pickup places). Rendered at
// /private-driver/<town> by the service page template; the French twins are in data/fr/towns.ts.

import { routeStartingPrices, startingPrices, vehicles } from "./vehicles";
import type { ServicePageConfig } from "./service-pages";

const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
const car = (id: string) => vehicles.find(v => v.id === id)!;
const E_CLASS = car("mercedes-e");
const V_CLASS = car("mercedes-v");
const S_CLASS = car("mercedes-s");
const MAYBACH = car("mercedes-maybach");
const HOURLY = startingPrices.hourly;
const FULL_DAY = startingPrices.fullDay;
// Cap-Ferrat has route prices for the E-Class and the V-Class only.
const capFerrat = (vehicleId: string) => routeStartingPrices["cap-ferrat"].prices.find(p => p.vehicleId === vehicleId)!.transfer;

export const townPages: Record<string, ServicePageConfig> = {
  monaco: {
    slug: "monaco",
    path: "/private-driver/monaco",
    metadata: {
      title: "Private Driver & Chauffeur Service in Monaco | Kokolimo",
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
    heroTitle: "Private Driver & Chauffeur Service in Monaco",
    heroDescription:
      "Your private chauffeur meets you at Nice Côte d'Azur Airport and drives you to Monaco in 30 to 40 minutes. Your driver takes you to your hotel, your yacht or the Casino Square. You can also keep the same driver by the hour.",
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
        "The [Monaco Grand Prix](/our-services/events/monaco-grand-prix) in June and the [Monaco Yacht Show](/our-services/events/monaco-yacht-show) in September close roads and fill the hotels. We plan every pickup around the closures. On those days, it helps to keep the same driver from morning to night.",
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
        description: "Every June, we plan your days around the circuit closures.",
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
  cannes: {
    slug: "cannes",
    path: "/private-driver/cannes",
    metadata: {
      title: "Private Driver & Chauffeur Service in Cannes | Kokolimo",
      description: `Private driver in Cannes. Nice Airport from ${eur(E_CLASS.prices.cannes.transfer)}, by the hour from ${eur(E_CLASS.prices.cannes.hourly)}. Croisette hotels, Port Canto, Film Festival. Mercedes, 24/7.`,
      keywords: [
        "private driver Cannes",
        "private chauffeur Cannes",
        "chauffeur service Cannes",
        "Nice Airport to Cannes private driver",
        "driver Cannes Film Festival",
      ],
    },
    serviceLabel: "Cannes",
    heroTitle: "Private Driver & Chauffeur Service in Cannes",
    heroDescription:
      "Cannes is about 30 minutes from Nice Côte d'Azur Airport, and your private chauffeur can stay with you all day. We meet you in arrivals and drive you to the Croisette, the Palais des Festivals or the quay where your yacht waits.",
    heroImageSrc: "/assets/images/services/cannes-transfer.webp",
    heroImageAlt: "Private driver service on the Croisette in Cannes",
    introTitle: "Your driver in Cannes, from the airport to the Croisette",
    introDescription:
      "Most of our guests land at Nice Côte d'Azur and stay on the Croisette or in the hills above Cannes. We drive the airport run, stay with you by the hour for meetings and dinners, take you on day tours and bring you to your yacht.",
    panels: [
      {
        title: "From Nice Airport to Cannes",
        text: `Your driver follows your flight and meets you in the arrivals hall, then takes the motorway west. You reach the Croisette in about 30 minutes when the roads are clear. In a Mercedes E-Class, a [Nice Airport to Cannes transfer](/our-services/transfers/cannes-airport-transfer) starts at ${eur(E_CLASS.prices.cannes.transfer)}, including the first hour of waiting.`,
        theme: "dark",
      },
      {
        title: "A driver by the hour in Cannes",
        text: `Book a [driver by the hour in Cannes](/our-services/hourly-chauffeur/cannes) from ${eur(E_CLASS.prices.cannes.hourly)} an hour, or ${eur(E_CLASS.prices.cannes.fullDay)} for a full day. It works well for congress days at the Palais, dinners in Le Suquet and shopping on the Croisette. Your car waits close by, so you never queue for a taxi.`,
        theme: "light",
      },
    ],
    story: {
      title: "How a day in Cannes works with a driver",
      paragraphs: [
        "Cannes runs along its bay, with the Vieux Port and the old town of Le Suquet at one end and Port Pierre Canto at the other. The Croisette links them, and it fills up fast in season. Your driver drops you at the door of the [Carlton](/blog/carlton-cannes-transfer), the [Martinez](/blog/hotel-martinez-cannes-transfer) or the Majestic, opposite the Palais des Festivals. When you are ready, one call brings the car back.",
        "Cannes is also a yachting town. We meet guests on the quay at the [Vieux Port](/blog/cannes-vieux-port-yacht-transfer) and at Port Pierre Canto, where larger yachts often berth. From Nice Airport, a [yacht transfer in Cannes](/our-services/yacht-transfers/cannes) takes about 30 minutes. Boats to the Lérins Islands leave from the old harbour, and we can wait for you when you come back.",
        "Big events fill the Cannes calendar. The [Cannes Film Festival](/our-services/events/cannes-film-festival) fills the Croisette for two weeks each May, and [Cannes Lions](/blog/cannes-lions-chauffeur) comes in June. The [Cannes Yachting Festival](/blog/cannes-yachting-festival-transfers) takes over the harbour in September. Roads close around the Palais on those dates, so we plan each pickup around the closures.",
        "Many guests stay outside the town centre. We pick you up in [Mougins](/blog/nice-airport-to-mougins), Le Cannet, Mandelieu or Théoule. A [private tour from Cannes](/our-services/private-tours/cannes) takes you to Antibes, Saint-Paul-de-Vence or the Cap d'Antibes for the day. We can also drive you on to Nice, Monaco or [Saint-Tropez](/our-services/transfers/saint-tropez-transfer).",
      ],
    },
    practicalTitle: "Where we pick you up in Cannes",
    practicalDescription: "Most of these places are on or near the Croisette, about 30 minutes from Nice Airport in clear traffic.",
    practicalDetails: [
      { title: "The Croisette hotels", text: "Your driver waits at the main entrance of the Carlton, the Martinez, the Majestic or any other hotel on the Croisette." },
      { title: "The Palais des Festivals", text: "We drop you as close to the Palais as the day's road closures allow, for a congress, a screening or the red carpet." },
      { title: "The Vieux Port and Le Suquet", text: "We meet you on the quay of the old harbour, just below the old town and its restaurants." },
      { title: "Port Pierre Canto", text: "Larger yachts berth here, at the far end of the Croisette. We meet you at the marina entrance with your luggage." },
      { title: "Cannes station", text: "We meet your train at Cannes station, in the town centre, a few minutes from the Croisette." },
      { title: "Mougins and the hills", text: "We pick you up at your villa or hotel in Mougins, Le Cannet or the hills above the bay." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver in Cannes",
    audienceDescription: "Festival weeks, congresses and summer stays all work better with one driver who knows the closures.",
    audienceCards: [
      {
        title: "Congress and festival guests",
        text: "You spend the day at the Palais, from MIPIM in March to Cannes Lions in June. Your driver waits nearby and takes you to dinner after the last session.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Congress and festival icon",
      },
      {
        title: "Families and groups",
        text: `The V-Class seats up to ${V_CLASS.passengers} passengers with their luggage. It takes the whole family from Nice Airport to a villa in the hills in one trip.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Families and groups icon",
      },
      {
        title: "Yacht owners and guests",
        text: "We drive you from the airport to the quay at the Vieux Port or Port Pierre Canto, and we carry the luggage to the gangway.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Yacht guests icon",
      },
    ],
    localLinksTitle: "Our Cannes services",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/transfers/cannes-airport-transfer",
        label: "Nice Airport to Cannes transfer",
        description: `One way from ${eur(E_CLASS.prices.cannes.transfer)}. The drive takes about 30 minutes, and we meet you in arrivals.`,
      },
      {
        href: "/our-services/hourly-chauffeur/cannes",
        label: "Hourly chauffeur in Cannes",
        description: `From ${eur(E_CLASS.prices.cannes.hourly)} an hour or ${eur(E_CLASS.prices.cannes.fullDay)} a day, with the same driver all day.`,
      },
      {
        href: "/our-services/private-tours/cannes",
        label: "Private tours from Cannes",
        description: "Day trips to Antibes, Saint-Paul-de-Vence and the Cap d'Antibes.",
      },
      {
        href: "/our-services/yacht-transfers/cannes",
        label: "Yacht transfer in Cannes",
        description: "From Nice Airport to the Vieux Port or Port Pierre Canto.",
      },
      {
        href: "/our-services/events/cannes-film-festival",
        label: "Cannes Film Festival chauffeur",
        description: "Every May, we plan your days around the Croisette closures.",
      },
    ],
    relatedGuidesTitle: "Our drivers' guides to Cannes",
    relatedGuidesDescription: "Our drivers wrote these guides to the airport route, the town and its summer evenings.",
    relatedGuides: [
      { href: "/blog/nice-airport-to-cannes", label: "Nice Airport to Cannes Transfer Guide", description: "The times, routes and prices from the airport to Cannes." },
      { href: "/blog/best-things-to-do-in-cannes", label: "Best Things to Do in Cannes", description: "The Croisette, Le Suquet, the Lérins Islands and the festivals." },
      { href: "/blog/private-chauffeur-cannes", label: "Private Chauffeur in Cannes: Rates and Tips", description: "What a chauffeur costs in Cannes and how to plan festival days." },
      { href: "/blog/cannes-fireworks-festival", label: "Cannes Fireworks Festival", description: "The summer fireworks over the bay of Cannes, and how to get there with a driver." },
    ],
    faq: [
      {
        question: "How much is a private driver from Nice Airport to Cannes?",
        answer: `It starts at ${eur(E_CLASS.prices.cannes.transfer)} one way in a Mercedes E-Class. A V-Class costs ${eur(V_CLASS.prices.cannes.transfer)}, an S-Class ${eur(S_CLASS.prices.cannes.transfer)} and a Maybach ${eur(MAYBACH.prices.cannes.transfer)}. One hour of waiting at arrivals is included, and we confirm the price in writing before you book.`,
      },
      {
        question: "How long does the drive from Nice Airport to Cannes take?",
        answer: "It takes about 30 minutes on the motorway when the roads are clear. In festival weeks and on summer evenings, allow more time. Your driver watches the traffic and picks the best route.",
      },
      {
        question: "Can I keep my driver for the whole day in Cannes?",
        answer: `Yes. It costs ${eur(E_CLASS.prices.cannes.hourly)} an hour in a Mercedes E-Class, for four hours or more, or ${eur(E_CLASS.prices.cannes.fullDay)} for a full day of eight hours. Your driver waits for you between meetings, lunches and dinners.`,
      },
      {
        question: "Do you drive during the Cannes Film Festival?",
        answer: "Yes. The festival runs for two weeks each May. We plan each pickup around the closures near the Palais, and many guests keep the same driver from morning to night.",
      },
      {
        question: "Can you meet my private jet at Cannes-Mandelieu airport?",
        answer: "Yes. Cannes-Mandelieu, just west of Cannes, handles business jets. We meet you when you land and give you the price when you book.",
      },
      {
        question: "Which car fits our group in Cannes?",
        answer: `The E-Class and the S-Class each take up to ${E_CLASS.passengers} passengers. The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage, so it suits families and festival teams. The Maybach is for special evenings.`,
      },
    ],
    cta: {
      title: "Book your private driver in Cannes",
      description: "Send us your flight or train and your address in Cannes. We confirm the car and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
  "saint-tropez": {
    slug: "saint-tropez",
    path: "/private-driver/saint-tropez",
    metadata: {
      title: "Private Driver in Saint-Tropez | Kokolimo",
      description: `Private driver in Saint-Tropez. Nice Airport from ${eur(E_CLASS.prices["st-tropez"].transfer)}, by the hour from ${eur(E_CLASS.prices["st-tropez"].hourly)}. The old port, Pampelonne, villas, Les Voiles. Mercedes, 24/7.`,
      keywords: [
        "private driver Saint-Tropez",
        "private chauffeur Saint-Tropez",
        "chauffeur service Saint-Tropez",
        "Nice Airport to Saint-Tropez private driver",
        "driver Pampelonne",
      ],
    },
    serviceLabel: "Saint-Tropez",
    heroTitle: "Private Driver in Saint-Tropez",
    heroDescription:
      "Saint-Tropez is about 110 kilometres from Nice Côte d'Azur Airport, at the end of its own peninsula. The drive takes an hour and a half to two hours. When summer traffic is heavy, we can take you to a boat at Sainte-Maxime instead. Once you arrive, you can keep the same driver by the hour.",
    heroImageSrc: "/assets/images/services/saint-tropez.webp",
    heroImageAlt: "Private driver service in Saint-Tropez",
    introTitle: "A private driver for your whole stay in Saint-Tropez",
    introDescription:
      "The trip from Nice Airport is long enough that the car and the driver matter. Once you are there, most days mix the old port, the beach clubs of Pampelonne and dinners in the hills. We plan every drive around the traffic, so you don't sit on the gulf road.",
    panels: [
      {
        title: "From Nice Airport to Saint-Tropez",
        text: `The drive covers about 110 kilometres and takes an hour and a half to two hours, more in July and August. Your driver meets you in arrivals and takes your luggage. In a Mercedes E-Class, a [Nice Airport to Saint-Tropez transfer](/our-services/transfers/saint-tropez-transfer) starts at ${eur(E_CLASS.prices["st-tropez"].transfer)}, including the first hour of waiting.`,
        theme: "dark",
      },
      {
        title: "A driver by the hour in Saint-Tropez",
        text: `In summer, booking a [driver by the hour in Saint-Tropez](/our-services/hourly-chauffeur/saint-tropez) is often easier than finding a taxi. It costs from ${eur(E_CLASS.prices["st-tropez"].hourly)} an hour, or ${eur(E_CLASS.prices["st-tropez"].fullDay)} for a full day. Your driver drops you at Club 55 or Nikki Beach and comes back when lunch is over.`,
        theme: "light",
      },
    ],
    story: {
      title: "Saint-Tropez with a driver, day and night",
      paragraphs: [
        "Saint-Tropez is small, and one road serves the whole peninsula. In high season, traffic on the gulf road can come to a standstill. Your driver knows when to leave and which way to go. When the traffic is at its worst, we drive you to Sainte-Maxime and arrange [a boat across the gulf](/blog/nice-to-saint-tropez-road-vs-boat) into the port.",
        "Most guests stay at a hotel or a villa outside the old town. Your driver collects you from the [Byblos](/blog/byblos-saint-tropez-transfer) near the Place des Lices, [La Réserve Ramatuelle](/blog/la-reserve-ramatuelle-transfer) or the [Château de la Messardière](/blog/chateau-messardiere-saint-tropez-transfer). From there, your driver takes you to the beach clubs of Pampelonne and back.",
        "Many guests arrive by sea or spend their days on a yacht. Your driver meets you on the quay of the old port. We also offer a [yacht transfer to Saint-Tropez](/our-services/yacht-transfers/saint-tropez) from Nice Airport. Each year in late September and early October, [Les Voiles de Saint-Tropez](/blog/les-voiles-de-saint-tropez) fills the gulf with classic and modern sailing yachts.",
        "A [private tour from Saint-Tropez](/our-services/private-tours/saint-tropez) takes you up to the villages of Ramatuelle and Gassin, or along the coast to Port Grimaud. At the end of your stay, we drive you back to Nice Airport, or on to Cannes or Monaco.",
      ],
    },
    practicalTitle: "Where we pick you up in Saint-Tropez",
    practicalDescription: "These are the places our clients ask for most, at the end of the peninsula, about 110 kilometres from Nice Airport.",
    practicalDetails: [
      { title: "The old port", text: "We meet you on the quay, in front of the yachts and the cafés of the harbour." },
      { title: "The Byblos and the Place des Lices", text: "We pick you up at the hotel, a short walk from the square in the heart of the village." },
      { title: "Pampelonne", text: "We drop you at the door of your beach club and collect you whenever you are ready." },
      { title: "Ramatuelle and Gassin", text: "We drive you up to the villages above the bay for lunch or a dinner at sunset." },
      { title: "Sainte-Maxime", text: "When the gulf road is jammed, we meet you at the boat landing in Sainte-Maxime." },
      { title: "La Môle airport", text: "We meet private flights at the Saint-Tropez La Môle airport and drive you to your villa." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver in Saint-Tropez",
    audienceDescription: "Summer days in Saint-Tropez run late and the roads are slow, so one driver for the whole stay saves you hours.",
    audienceCards: [
      {
        title: "Villa guests",
        text: "You stay in a villa above the bay. Your driver brings you to the old port, the beach and the restaurants, and takes you home after dinner.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Villa guests icon",
      },
      {
        title: "Families and groups",
        text: `The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage. On the long drive from Nice Airport, everyone travels in the same car.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Families and groups icon",
      },
      {
        title: "Yacht guests and regattas",
        text: "We meet you on the quay of the old port, and we plan the days of Les Voiles around the crowds.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Yacht and regatta icon",
      },
    ],
    localLinksTitle: "Our Saint-Tropez services",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/transfers/saint-tropez-transfer",
        label: "Nice Airport to Saint-Tropez transfer",
        description: `One way from ${eur(E_CLASS.prices["st-tropez"].transfer)}, by road or with a boat from Sainte-Maxime.`,
      },
      {
        href: "/our-services/hourly-chauffeur/saint-tropez",
        label: "Hourly chauffeur in Saint-Tropez",
        description: `From ${eur(E_CLASS.prices["st-tropez"].hourly)} an hour or ${eur(E_CLASS.prices["st-tropez"].fullDay)} a day, for villas, beach clubs and dinners.`,
      },
      {
        href: "/our-services/private-tours/saint-tropez",
        label: "Private tours from Saint-Tropez",
        description: "Ramatuelle, Gassin, Port Grimaud and the coast.",
      },
      {
        href: "/our-services/yacht-transfers/saint-tropez",
        label: "Yacht transfer to Saint-Tropez",
        description: "From Nice Airport to the quay of the old port.",
      },
    ],
    relatedGuidesTitle: "Our drivers' guides to Saint-Tropez",
    relatedGuidesDescription: "Our drivers wrote these guides to the long road from the airport, the boat option and the village.",
    relatedGuides: [
      { href: "/blog/nice-airport-to-saint-tropez", label: "Nice Airport to Saint-Tropez Transfer Guide", description: "The times, routes and prices from the airport to Saint-Tropez." },
      { href: "/blog/nice-to-saint-tropez-road-vs-boat", label: "Nice to Saint-Tropez: Road or Boat?", description: "When the boat beats the road in summer, and when it doesn't." },
      { href: "/blog/best-things-to-do-in-saint-tropez", label: "Best Things to Do in Saint-Tropez", description: "The old port, the Citadel, the Place des Lices and Pampelonne." },
      { href: "/blog/les-voiles-de-saint-tropez", label: "Les Voiles de Saint-Tropez", description: "The regatta in late September and early October, and how to watch it." },
    ],
    faq: [
      {
        question: "How much is a private driver from Nice Airport to Saint-Tropez?",
        answer: `It starts at ${eur(E_CLASS.prices["st-tropez"].transfer)} one way in a Mercedes E-Class. A V-Class costs ${eur(V_CLASS.prices["st-tropez"].transfer)}, an S-Class ${eur(S_CLASS.prices["st-tropez"].transfer)} and a Maybach ${eur(MAYBACH.prices["st-tropez"].transfer)}. One hour of waiting at arrivals is included, and we confirm the price in writing before you book.`,
      },
      {
        question: "How long is the drive from Nice Airport to Saint-Tropez?",
        answer: "It takes an hour and a half to two hours by road, over about 110 kilometres. In July and August, traffic around the gulf can make it much longer. We plan the time of departure to avoid the worst of it.",
      },
      {
        question: "Is there a faster way than the road in summer?",
        answer: "Yes. We can drive you to Sainte-Maxime and book you a boat across the gulf to the port. The crossing avoids the summer traffic.",
      },
      {
        question: "Can I keep the same driver all day in Saint-Tropez?",
        answer: `Yes. It costs ${eur(E_CLASS.prices["st-tropez"].hourly)} an hour in a Mercedes E-Class, for four hours or more, or ${eur(E_CLASS.prices["st-tropez"].fullDay)} for a full day of eight hours. Your driver takes you to the beach, the port and dinner, and waits for you in between.`,
      },
      {
        question: "Do you meet flights at La Môle airport?",
        answer: "Yes. We meet private flights at the Saint-Tropez La Môle airport and drive you to your hotel or villa. We give you the price when you book.",
      },
      {
        question: "Which car is best for the long drive from Nice?",
        answer: `The E-Class and the S-Class each take up to ${E_CLASS.passengers} passengers. The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage, so it suits families and groups. The Maybach is the most comfortable car for a long trip.`,
      },
    ],
    cta: {
      title: "Book your private driver in Saint-Tropez",
      description: "Send us your flight and your address in Saint-Tropez. We confirm the car, the route and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
  "saint-jean-cap-ferrat": {
    slug: "saint-jean-cap-ferrat",
    path: "/private-driver/saint-jean-cap-ferrat",
    metadata: {
      title: "Private Driver in Saint-Jean-Cap-Ferrat | Kokolimo",
      description: `Private driver in Saint-Jean-Cap-Ferrat. Nice Airport from ${eur(capFerrat("mercedes-e"))}, by the hour from ${eur(HOURLY)}. Villas, the Grand-Hôtel, the port of Saint-Jean. Mercedes, 24/7.`,
      keywords: [
        "private driver Saint-Jean-Cap-Ferrat",
        "private driver Cap Ferrat",
        "private chauffeur Cap Ferrat",
        "Nice Airport to Cap Ferrat private driver",
        "chauffeur service Cap Ferrat",
      ],
    },
    serviceLabel: "Cap-Ferrat",
    heroTitle: "Private Driver in Saint-Jean-Cap-Ferrat",
    heroDescription:
      "Saint-Jean-Cap-Ferrat is about 25 minutes east of Nice Côte d'Azur Airport, past Villefranche. The peninsula is quiet and residential, with gated villas, a few hotels and yachts at anchor in its bays. We drive you to the door and keep your arrival discreet.",
    heroImageSrc: "/assets/images/services/saint-jean-cap-ferrat-transfer.webp",
    heroImageAlt: "Private driver service on the Cap-Ferrat peninsula",
    introTitle: "A discreet driver on the Cap-Ferrat peninsula",
    introDescription:
      "Most of our Cap-Ferrat guests stay in a private villa or at one of the peninsula's hotels. We meet you at the airport and drive you along the coast. Then we stay with you by the hour for lunch in Beaulieu, dinner in Villefranche or a day in Monaco.",
    panels: [
      {
        title: "From Nice Airport to Cap-Ferrat",
        text: `The drive takes about 25 minutes along the coast, past Villefranche. Your driver meets you in arrivals and carries your luggage to the car. In a Mercedes E-Class, a [Nice Airport to Cap-Ferrat transfer](/our-services/transfers/saint-jean-cap-ferrat-transfer) starts at ${eur(capFerrat("mercedes-e"))}. A V-Class for up to ${V_CLASS.passengers} passengers costs ${eur(capFerrat("mercedes-v"))}.`,
        theme: "dark",
      },
      {
        title: "A driver by the hour from Cap-Ferrat",
        text: `Monaco, Èze and Nice are all close to the peninsula. A [chauffeur by the hour](/our-services/hourly-chauffeur) costs from ${eur(HOURLY)} an hour, or ${eur(FULL_DAY)} for a full day. Your driver waits while you have lunch, shop or visit, then takes you home.`,
        theme: "light",
      },
    ],
    story: {
      title: "Getting around Cap-Ferrat",
      paragraphs: [
        "The roads on the peninsula are narrow, and there is very little parking. Most villas sit behind gates, often at the end of a quiet lane. Your driver knows the way and pulls up at your gate, so you never wait at the roadside.",
        "We pick you up at the Grand-Hôtel du Cap-Ferrat, at La Voile d'Or above the little port of Saint-Jean, or at your villa. The Villa Ephrussi de Rothschild and its gardens are a few minutes away. Our [guide to the drive from Nice Airport to Cap-Ferrat](/blog/nice-airport-to-saint-jean-cap-ferrat) covers the route and the times.",
        "Many yachts anchor in the bays around the peninsula, or in the deep bay of Villefranche next door. We drive you to the quay where your tender waits. Our [yacht transfers](/our-services/yacht-transfers) cover every port of the Riviera, from Monaco to Saint-Tropez.",
        "Cap-Ferrat sits between Nice and Monaco. [Beaulieu-sur-Mer](/blog/beaulieu-sur-mer-guide) is next door, [Villefranche-sur-Mer](/our-services/transfers/villefranche-transfer) is on the other side of the bay, and [Èze](/our-services/transfers/eze-transfer) sits on the hill above. Monte-Carlo is a short drive east, and our [private driver in Monaco](/private-driver/monaco) can show you around for the day.",
      ],
    },
    practicalTitle: "Where we pick you up on Cap-Ferrat",
    practicalDescription: "The peninsula is small, and each of these places is about 25 minutes from Nice Airport.",
    practicalDetails: [
      { title: "The Grand-Hôtel du Cap-Ferrat", text: "We meet you at the hotel's entrance, above the sea." },
      { title: "La Voile d'Or and the port of Saint-Jean", text: "We pick you up at the hotel or on the quay of the little port of Saint-Jean." },
      { title: "Private villas", text: "We drive up to your gate and help with the luggage, wherever your villa is on the peninsula." },
      { title: "The Villa Ephrussi de Rothschild", text: "We drop you at the villa for a visit of the house and gardens, and collect you when you are done." },
      { title: "Paloma Beach", text: "We drop you close to the beach, a short walk from the port of Saint-Jean." },
      { title: "Beaulieu-sur-Mer and Villefranche", text: "We also pick you up in the two towns on either side of the peninsula." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver on Cap-Ferrat",
    audienceDescription: "Guests on Cap-Ferrat want a quiet arrival and a driver who knows the lanes.",
    audienceCards: [
      {
        title: "Villa owners and guests",
        text: "You arrive at a private villa. Your driver meets you at the airport, drives you to the gate and comes back for your departure.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Villa guests icon",
      },
      {
        title: "Families and groups",
        text: `The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage. From ${eur(capFerrat("mercedes-v"))}, it brings the whole family from Nice Airport in one car.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Families and groups icon",
      },
      {
        title: "Hotel and yacht guests",
        text: "We drive you to the Grand-Hôtel, to La Voile d'Or or to the quay where your tender waits.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Hotel and yacht guests icon",
      },
    ],
    localLinksTitle: "Our services around Cap-Ferrat",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/transfers/saint-jean-cap-ferrat-transfer",
        label: "Nice Airport to Cap-Ferrat transfer",
        description: `One way from ${eur(capFerrat("mercedes-e"))}. The drive takes about 25 minutes along the coast.`,
      },
      {
        href: "/our-services/transfers/villefranche-transfer",
        label: "Nice Airport to Villefranche transfer",
        description: "The town and its deep bay, next to the peninsula.",
      },
      {
        href: "/our-services/transfers/eze-transfer",
        label: "Nice Airport to Èze transfer",
        description: "The hilltop village above Cap-Ferrat.",
      },
      {
        href: "/our-services/hourly-chauffeur",
        label: "Hourly chauffeur",
        description: `From ${eur(HOURLY)} an hour or ${eur(FULL_DAY)} a day, with the same driver all day.`,
      },
      {
        href: "/our-services/private-tours/monaco",
        label: "Private tour of Monaco and Èze",
        description: "A day out a short drive east, with the same driver.",
      },
    ],
    relatedGuidesTitle: "Our drivers' guides to Cap-Ferrat and its neighbours",
    relatedGuidesDescription: "Our drivers wrote these guides to the airport route and the towns around the peninsula.",
    relatedGuides: [
      { href: "/blog/nice-airport-to-saint-jean-cap-ferrat", label: "Nice Airport to Saint-Jean-Cap-Ferrat Guide", description: "The times, the route and the hotels of the peninsula." },
      { href: "/blog/beaulieu-sur-mer-guide", label: "Beaulieu-sur-Mer Guide", description: "The town next to Cap-Ferrat, its villas and its seafront." },
      { href: "/blog/villefranche-sur-mer-cruise-port-guide", label: "Villefranche-sur-Mer Cruise Port Guide", description: "The bay where cruise ships anchor and passengers come ashore by tender." },
      { href: "/blog/villefranche-anchorage-yacht-transfer", label: "Villefranche Anchorage Yacht Transfer", description: "How we meet guests going out to a yacht in the bay." },
    ],
    faq: [
      {
        question: "How much is a private driver from Nice Airport to Cap-Ferrat?",
        answer: `It starts at ${eur(capFerrat("mercedes-e"))} one way in a Mercedes E-Class, or ${eur(capFerrat("mercedes-v"))} in a V-Class for up to ${V_CLASS.passengers} passengers. One hour of waiting at arrivals is included, and we confirm the price in writing before you book.`,
      },
      {
        question: "How long is the drive from Nice Airport to Cap-Ferrat?",
        answer: "It takes about 25 minutes along the coast, past Villefranche. In summer traffic, allow a little more time.",
      },
      {
        question: "Can you drive us right to our villa?",
        answer: "Yes. We drive up to your gate, wherever your villa is on the peninsula, and help with the luggage.",
      },
      {
        question: "Can I keep the driver for a whole day?",
        answer: `Yes. It costs ${eur(HOURLY)} an hour in a Mercedes E-Class, for four hours or more, or ${eur(FULL_DAY)} for a full day of eight hours. Many guests use it for a day in Monaco or Èze.`,
      },
      {
        question: "Do you take guests to yachts at anchor?",
        answer: "Yes. We drive you to the quay where your tender waits, on Cap-Ferrat or in Villefranche.",
      },
      {
        question: "Which car should we book for Cap-Ferrat?",
        answer: `The E-Class takes up to ${E_CLASS.passengers} passengers, and the V-Class up to ${V_CLASS.passengers} with their luggage. Ask us if you would like the S-Class or the Maybach.`,
      },
    ],
    cta: {
      title: "Book your private driver on Cap-Ferrat",
      description: "Send us your flight and the name of your villa or hotel. We confirm the car and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
  nice: {
    slug: "nice",
    path: "/private-driver/nice",
    metadata: {
      title: "Private Driver & Chauffeur Service in Nice | Kokolimo",
      description: `Private driver in Nice. Airport to the city from ${eur(E_CLASS.prices.nice.transfer)}, by the hour from ${eur(E_CLASS.prices.nice.hourly)}. Promenade des Anglais hotels, the old town, day trips. Mercedes, 24/7.`,
      keywords: [
        "private driver Nice",
        "private chauffeur Nice",
        "chauffeur service Nice",
        "Nice Airport private driver",
        "driver in Nice France",
      ],
    },
    serviceLabel: "Nice",
    heroTitle: "Private Driver & Chauffeur Service in Nice",
    heroDescription:
      "Our private drivers are based in Nice, and most trips start at the airport, about 7 kilometres west of the city centre. Your driver meets you in arrivals and drives you along the Promenade des Anglais to your hotel or apartment. From there, the same driver can take you anywhere on the Riviera.",
    heroImageSrc: "/assets/images/services/nice-transfer.jpeg",
    heroImageAlt: "Private driver service on the Promenade des Anglais in Nice",
    introTitle: "Your private driver in Nice, from the airport to the old town",
    introDescription:
      "Nice is the gateway to the Riviera, and most of our trips start here. We drive the short run from the airport, stay with you by the hour in town, take you on day trips along the coast and meet late flights.",
    panels: [
      {
        title: "From Nice Airport to your hotel",
        text: `The drive into Nice is about 7 kilometres along the seafront. Outside rush hour, it usually takes 15 to 20 minutes. Your driver tracks your flight and waits in the arrivals hall of Terminal 1 or 2. In a Mercedes E-Class, a [Nice Airport transfer](/our-services/transfers/nice-airport-transfer) to the city starts at ${eur(E_CLASS.prices.nice.transfer)}, including the first hour of waiting.`,
        theme: "dark",
      },
      {
        title: "A driver by the hour in Nice",
        text: `A [driver by the hour in Nice](/our-services/hourly-chauffeur/nice) costs from ${eur(E_CLASS.prices.nice.hourly)} an hour, or ${eur(E_CLASS.prices.nice.fullDay)} for a full day. It works well for meetings, shopping on the Avenue Jean Médecin and dinners in the old town. Your driver waits nearby between stops.`,
        theme: "light",
      },
    ],
    story: {
      title: "A day in Nice with a driver",
      paragraphs: [
        "Most of Nice's grand hotels line the Promenade des Anglais. We drop you at the door of the [Hôtel Negresco](/blog/hotel-negresco-nice-transfer), with its pink dome, or at any hotel on the seafront. Parking is hard to find in the centre, so your driver waits nearby or comes back when you call.",
        "The old town, Vieux-Nice, is a maze of narrow lanes, and most of it is closed to cars. We drop you at its edge, near the Cours Saleya and [its markets](/blog/french-riviera-markets), and pick you up there after lunch. Port Lympia, the harbour, is a short walk to the east.",
        "Nice has its own big dates. The [Nice Carnival](/blog/nice-carnival-guide) fills the city in February, and the [Nice Jazz Festival](/blog/nice-jazz-festival-guide) comes in July. We plan each pickup around the closed streets, and our guide to [getting around Nice](/blog/getting-around-nice) explains the trams and the traffic.",
        "Many guests use Nice as a base. A [private tour from Nice](/our-services/private-tours/nice) takes you to Èze and [Monaco](/private-driver/monaco), or to Saint-Paul-de-Vence, for the day. We also drive you to [Cannes](/private-driver/cannes) and along the whole coast. If you land late, read our guide to a [late-night arrival](/blog/nice-airport-late-night-arrival-transfer).",
      ],
    },
    practicalTitle: "Where we pick you up in Nice",
    practicalDescription: "Nice is compact, and each of these places is a short drive from the airport.",
    practicalDetails: [
      { title: "Nice Côte d'Azur Airport", text: "We meet you in the arrivals hall of Terminal 1 or 2, with your name on a sign. Our [terminals guide](/blog/nice-cote-dazur-airport-terminals-guide) explains both." },
      { title: "The Promenade des Anglais", text: "We pick you up at the Negresco or at any hotel along the seafront." },
      { title: "Vieux-Nice and the Cours Saleya", text: "We meet you at the edge of the old town, where cars can still stop." },
      { title: "Port Lympia", text: "We meet you at the harbour when you arrive by yacht or by ferry." },
      { title: "Nice-Ville station", text: "We meet your train at the main station, in the city centre." },
      { title: "The hills above Nice", text: "We pick you up at villas and residences on the hills around the city." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver in Nice",
    audienceDescription: "Most Riviera trips begin in Nice, and a driver makes the first hour of the stay easy.",
    audienceCards: [
      {
        title: "Late and early flights",
        text: "Your flight lands at midnight or leaves at dawn. Your driver is there, and we follow the flight if the time changes.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Late flights icon",
      },
      {
        title: "Families and groups",
        text: `The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage. From the airport to the city, it costs from ${eur(V_CLASS.prices.nice.transfer)}.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Families and groups icon",
      },
      {
        title: "Business visitors",
        text: "You have meetings in the city or at Sophia Antipolis. One driver takes you everywhere and back to the airport.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Business visitors icon",
      },
    ],
    localLinksTitle: "Our Nice services",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/transfers/nice-airport-transfer",
        label: "Nice Airport transfer",
        description: `To the city from ${eur(E_CLASS.prices.nice.transfer)}, with meet and greet in arrivals.`,
      },
      {
        href: "/our-services/hourly-chauffeur/nice",
        label: "Hourly chauffeur in Nice",
        description: `From ${eur(E_CLASS.prices.nice.hourly)} an hour or ${eur(E_CLASS.prices.nice.fullDay)} a day, with the same driver all day.`,
      },
      {
        href: "/our-services/private-tours/nice",
        label: "Private tours from Nice",
        description: "Èze and Monaco, Saint-Paul-de-Vence and the coast.",
      },
      {
        href: "/our-services/yacht-transfers/nice-airport",
        label: "Yacht transfers from Nice Airport",
        description: "From your flight to the quay of any Riviera port.",
      },
    ],
    relatedGuidesTitle: "Our drivers' guides to Nice",
    relatedGuidesDescription: "Our drivers wrote these guides to the airport, the city and the time between flights.",
    relatedGuides: [
      { href: "/blog/getting-around-nice", label: "How to Get Around Nice", description: "How the trams, the taxis and the traffic work in Nice." },
      { href: "/blog/best-things-to-do-in-nice", label: "Best Things to Do in Nice", description: "The Promenade des Anglais, the old town and the markets." },
      { href: "/blog/nice-airport-layover-guide", label: "Nice Airport Layover Guide", description: "What you can see in Nice between two flights." },
      { href: "/blog/airport-meet-and-greet-explained", label: "Airport Meet and Greet Explained", description: "How your driver meets you in arrivals." },
    ],
    faq: [
      {
        question: "How much is a private driver from Nice Airport to the city?",
        answer: `It starts at ${eur(E_CLASS.prices.nice.transfer)} one way in a Mercedes E-Class. A V-Class costs ${eur(V_CLASS.prices.nice.transfer)}, an S-Class ${eur(S_CLASS.prices.nice.transfer)} and a Maybach ${eur(MAYBACH.prices.nice.transfer)}. One hour of waiting at arrivals is included, and we confirm the price in writing before you book.`,
      },
      {
        question: "How long is the drive from the airport to the centre of Nice?",
        answer: "It is about 7 kilometres along the seafront. Outside rush hour, it usually takes 15 to 20 minutes.",
      },
      {
        question: "Can I book a driver for a whole day in Nice?",
        answer: `Yes. It costs ${eur(E_CLASS.prices.nice.hourly)} an hour in a Mercedes E-Class, for four hours or more, or ${eur(E_CLASS.prices.nice.fullDay)} for a full day of eight hours. Your driver waits for you between meetings, shops and restaurants.`,
      },
      {
        question: "Do you meet late-night flights?",
        answer: "Yes. We follow your flight, and your driver waits in arrivals whatever the hour. One hour of waiting is included.",
      },
      {
        question: "Can you take us from Nice to Monaco or Cannes for the day?",
        answer: "Yes. Book a driver by the hour, or a private tour that takes you along the coast and back to your hotel in Nice.",
      },
      {
        question: "Which car should we choose in Nice?",
        answer: `The E-Class and the S-Class each take up to ${E_CLASS.passengers} passengers. The V-Class takes up to ${V_CLASS.passengers} passengers and their luggage, so it suits families and groups. The Maybach is for special occasions.`,
      },
    ],
    cta: {
      title: "Book your private driver in Nice",
      description: "Send us your flight and your address in Nice. We confirm the car and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
  chamonix: {
    slug: "chamonix",
    path: "/private-driver/chamonix",
    metadata: {
      title: "Private Driver & Chauffeur Service in Chamonix | Kokolimo",
      description: `Private driver in Chamonix from ${eur(HOURLY)} an hour or ${eur(FULL_DAY)} a day. We drive you to your hotel, your chalet, the ski lifts and Megève. Fixed price before you book.`,
      keywords: [
        "private driver Chamonix",
        "private chauffeur Chamonix",
        "chauffeur service Chamonix",
        "Nice to Chamonix private driver",
        "Chamonix ski driver",
      ],
    },
    serviceLabel: "Chamonix",
    heroTitle: "Private Driver & Chauffeur Service in Chamonix",
    heroDescription:
      "Your private driver takes you to your hotel, your chalet or the ski lifts in Chamonix. You can keep the same driver for a few hours or for the whole day.",
    heroImageSrc: "/assets/images/services/chamonix.webp",
    heroImageAlt: "Private driver service in Chamonix",
    introTitle: "What your driver does in Chamonix",
    introDescription:
      "We drive you up from the French Riviera, stay with you by the hour and take you to the villages around Mont Blanc. You don't have to drive on snow or look for parking.",
    panels: [
      {
        title: "From Nice to Chamonix",
        text: "The drive from Nice Airport takes about five to six hours, depending on the traffic and the snow. It is a [long-distance transfer](/our-services/transfers/long-distance-transfer) with one driver and no change on the way. Send us your dates, and we give you a fixed price before you book.",
        theme: "dark",
      },
      {
        title: "A driver by the hour in Chamonix",
        text: `Book a [driver by the hour in Chamonix](/our-services/hourly-chauffeur/chamonix) from ${eur(HOURLY)} an hour, or ${eur(FULL_DAY)} for a full day of eight hours. Your driver waits while you ski, eat or shop.`,
        theme: "light",
      },
    ],
    story: {
      title: "Getting around Chamonix with a private driver",
      paragraphs: [
        "In winter, the roads can be icy and the car parks fill up early. Our cars are equipped for mountain roads in winter. Your driver leaves you close to the lifts and comes back when you finish.",
        "Chamonix is also a good place to start a day trip. A [private tour of Chamonix](/our-services/private-tours/chamonix) can stop at the Mont Blanc viewpoints, or go on to Annecy. You can also visit [Megève](/our-services/hourly-chauffeur/megeve) or [Courchevel](/our-services/hourly-chauffeur/courchevel) with the same driver.",
      ],
    },
    practicalTitle: "Where we take you in Chamonix",
    practicalDescription: "These are the places visitors ask for most.",
    practicalDetails: [
      { title: "Your hotel or chalet", text: "We pick you up at the door and carry your bags and your skis." },
      { title: "The Aiguille du Midi", text: "We drop you at the cable car and meet you there when you come down." },
      { title: "The Mer de Glace", text: "We take you to the station of the little train that goes up to the glacier." },
      { title: "The town centre", text: "We leave you near the shops and restaurants, and we take you back after dinner." },
    ],
    audienceTitle: "Who books",
    audienceAccent: "a driver in Chamonix",
    audienceDescription: "A driver helps most when you travel with skis, with children or with a group.",
    audienceCards: [
      {
        title: "Ski holidays",
        text: `The V-Class takes up to ${V_CLASS.passengers} people with their skis and their bags.`,
        icon: "/assets/icons/services/mountain.webp",
        iconAlt: "Ski holiday icon",
      },
      {
        title: "Families",
        text: "Everybody rides together, and nobody has to drive after a long day in the snow.",
        icon: "/assets/icons/services/multiple-suit-case.webp",
        iconAlt: "Family travel icon",
      },
      {
        title: "Evenings out",
        text: "Your driver waits while you have dinner in Chamonix or Megève, then takes you home.",
        icon: "/assets/icons/services/star.webp",
        iconAlt: "Evening out icon",
      },
    ],
    localLinksTitle: "Our Chamonix services",
    localLinksDescription: "Each service has its own page, with its prices and details.",
    localLinks: [
      {
        href: "/our-services/hourly-chauffeur/chamonix",
        label: "Hourly chauffeur in Chamonix",
        description: `From ${eur(HOURLY)} an hour or ${eur(FULL_DAY)} a day, with the same driver all day.`,
      },
      {
        href: "/our-services/private-tours/chamonix",
        label: "Private tour of Chamonix",
        description: "See the Mont Blanc viewpoints and the villages around Chamonix.",
      },
      {
        href: "/our-services/transfers/long-distance-transfer",
        label: "Long-distance transfer",
        description: "Ride from Nice Airport to the Alps with one driver.",
      },
      {
        href: "/our-services/hourly-chauffeur/megeve",
        label: "Hourly chauffeur in Megève",
        description: "Keep a driver for your stay in Megève.",
      },
    ],
    faq: [
      {
        question: "How much is a private driver in Chamonix?",
        answer: `A Mercedes E-Class costs ${eur(HOURLY)} an hour, for four hours or more, or ${eur(FULL_DAY)} for a full day of eight hours. We confirm the price in writing before you book.`,
      },
      {
        question: "How long is the drive from Nice Airport to Chamonix?",
        answer: "It takes about five to six hours by road. It depends on the route, the traffic and the snow.",
      },
      {
        question: "Can you pick me up at another airport?",
        answer: "Send us your flight and your address in Chamonix. We tell you if we can do it and give you a fixed price before you book.",
      },
      {
        question: "Can we bring our skis?",
        answer: `Yes. The V-Class carries up to ${V_CLASS.passengers} passengers with their skis and luggage. Tell us how many pairs you have.`,
      },
      {
        question: "Can I cancel my booking?",
        answer: "Yes. You can cancel at no cost until five days before your pickup. If you cancel later than that, the full price is charged.",
      },
    ],
    cta: {
      title: "Book your private driver in Chamonix",
      description: "Send us your dates and your address in Chamonix. We confirm the car and the fixed price before you book.",
      buttonText: "Get my quote",
      buttonHref: "/#book",
    },
    bookingReasons: true,
  },
};
