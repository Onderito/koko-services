import type { BlogPost } from "./types";
import { startingPrices, vehicles } from "../vehicles";

// Prices and passenger counts of the comparison post, from the price list.
const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
const car = (id: string) => vehicles.find((v) => v.id === id)!;
const E_CLASS = car("mercedes-e");
const carLabel = (name: string) => name.replace("Mercedes ", "");
const withArticle = (label: string) => (label === "V-Class" || label === "Maybach" ? `a ${label}` : `an ${label}`);
const TOWNS: [string, string][] = [["nice", "Nice"], ["cannes", "Cannes"], ["monaco", "Monaco"], ["st-tropez", "Saint-Tropez"]];
const CAR_PAGES: Record<string, string> = {
  "mercedes-e": "/cars/class-e",
  "mercedes-v": "/cars/class-v",
  "mercedes-s": "/cars/class-s",
  "mercedes-maybach": "/cars/maybach",
};
// "an E-Class costs €90, a V-Class €110, an S-Class €150 and a Maybach €300", from one price per car; with `linked`,
// each car's name links to its page.
const priceList = (price: (cityPrices: (typeof vehicles)[number]["prices"]) => number, linked = false) => {
  const parts = vehicles.map((v, i) => {
    const named = withArticle(carLabel(v.name));
    const label = linked ? named.replace(carLabel(v.name), `[${carLabel(v.name)}](${CAR_PAGES[v.id]})`) : named;
    return `${label}${i === 0 ? " costs" : ""} ${eur(price(v.prices))}`;
  });
  return `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
};

// Cluster G — Service explainers & comparisons (chauffeur services).
export const servicesExplainedPosts: BlogPost[] = [
  {
    slug: "what-is-a-private-chauffeur-service",
    title: "What Is a Private Chauffeur Service",
    description:
      "What is a private chauffeur service? How chauffeured travel works on the French Riviera: the car, the driver and what is included.",
    excerpt:
      "The car, the driver and what is included: how a private chauffeur service works on the French Riviera.",
    category: "Chauffeur Services",
    heroKicker: "Private chauffeur",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/what-is-a-private-chauffeur-service.webp",
    imageAlt:
      "A professional uniformed chauffeur beside a black luxury Mercedes on a Riviera street",
    keywords: [
      "private chauffeur service",
      "what is a chauffeur service",
      "chauffeur service explained",
      "private driver French Riviera",
      "luxury car service Riviera",
    ],
    intro:
      "A private chauffeur service is simply a car and a professional driver at your disposal, booked in advance and priced up front. It is the quiet backbone of luxury travel on the French Riviera. Here is what a private chauffeur service is, and how it works.",
    sections: [
      {
        id: "a-car-and-a-professional-driver",
        title: "A car and a professional driver",
        paragraphs: [
          "At its heart, a chauffeur service pairs a comfortable, well-kept vehicle (typically a Mercedes E-Class, V-Class, S-Class or Maybach) with a trained, professional driver dedicated to you for the journey or the day. It is not a shared ride or a hailed taxi, but a car reserved for your use.",
          "The chauffeur handles the driving, the route, the parking and the luggage, so you simply travel.",
        ],
        bullets: [
          "A dedicated vehicle for your use",
          "A trained, professional driver",
          "Booked in advance, not hailed",
          "Driving, parking and luggage handled",
        ],
      },
      {
        id: "how-it-differs-from-a-taxi",
        title: "How it differs from a taxi",
        paragraphs: [
          "Unlike a taxi, a chauffeur service is arranged ahead, at a fixed price, in a vehicle of your choosing. It adds a meet-and-greet at airports, local knowledge, discretion and a consistent standard: the same care every time, rather than whatever is next on the rank.",
          "The difference is reliability and comfort, from booking to arrival.",
        ],
        bullets: [
          "Booked ahead at a fixed price",
          "A chosen vehicle and standard",
          "Meet-and-greet and local knowledge",
          "Discreet and consistent",
        ],
      },
      {
        id: "what-is-included",
        title: "What is included",
        paragraphs: [
          "A chauffeur transfer price typically includes the car, the driver's time, fuel, tolls and help with luggage, with a set amount of waiting built in. Everything is agreed in advance, so there are no meters and no surprises, and no pressure over tipping.",
          "You know what you are paying before the journey begins.",
        ],
      },
      {
        id: "when-people-use-it",
        title: "When people use it",
        paragraphs: [
          "Chauffeur services suit airport arrivals, day trips and tours, events like the Grand Prix or a wedding, business travel and simply a comfortable evening out. Anywhere reliability, comfort and discretion matter, a chauffeur earns its place.",
          "It is the easy, unhurried way to move around the coast.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a private chauffeur service?",
        answer:
          "A car and a professional driver reserved for your use, booked in advance at a fixed price. Not a shared ride or a hailed taxi.",
      },
      {
        question: "How is a chauffeur different from a taxi?",
        answer:
          "A chauffeur is booked ahead in a chosen vehicle at a fixed price, with meet-and-greet, local knowledge, discretion and a consistent standard.",
      },
      {
        question: "What is included in a chauffeur service?",
        answer:
          "Typically the car, the driver's time, fuel, tolls, luggage help and some waiting, all agreed in advance with no meter or surprises.",
      },
      {
        question: "When should I use a chauffeur service?",
        answer:
          "For airport arrivals, day trips, tours, events, weddings, business travel and evenings out: wherever comfort and reliability matter.",
      },
    ],
    relatedSlugs: [
      "chauffeur-vs-taxi-vs-rental-car-riviera",
      "french-riviera-chauffeur-prices",
    ],
    ctaTitle: "Experience a private chauffeur",
    ctaDescription:
      "A car and professional driver at your service, priced up front. A private chauffeur across the French Riviera.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See our services",
  },
  {
    slug: "airport-transfer-service-explained",
    title: "Airport Transfer Service Explained",
    description:
      "How an airport transfer service works on the French Riviera: meet and greet, luggage, a fixed price and a driver from the door.",
    excerpt:
      "Meet and greet, luggage and a fixed price: how a private airport transfer service works on the Riviera.",
    category: "Chauffeur Services",
    heroKicker: "Airport transfers",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/airport-transfer-service-explained.webp",
    imageAlt:
      "A chauffeur greeting a traveller and taking luggage to a waiting luxury car at the airport",
    keywords: [
      "airport transfer service",
      "airport transfer explained",
      "Nice airport transfer",
      "private airport transfer Riviera",
      "airport chauffeur service",
    ],
    intro:
      "A private airport transfer takes the friction out of arriving: no taxi queue, no working out the route, just a driver waiting to take you and your luggage to the door. Here is how an airport transfer service works on the French Riviera.",
    sections: [
      {
        id: "meet-and-greet",
        title: "Meet and greet",
        paragraphs: [
          "Your chauffeur waits in the arrivals hall with a name board, having tracked the flight for delays, and takes your luggage to the car. There is no searching for a rank or waiting in a queue. The driver is there for you, whatever time you land.",
          "It is the calm, personal start that sets the tone for a trip.",
        ],
        bullets: [
          "A name board in arrivals",
          "Flight tracked for delays",
          "Luggage taken to the car",
          "No taxi queue or searching",
        ],
      },
      {
        id: "a-fixed-price-door-to-door",
        title: "A fixed price, door to door",
        paragraphs: [
          "The fare is agreed when you book, based on the destination, and includes tolls plus one hour of waiting from the reserved pickup time. The chauffeur takes you directly to your hotel, villa or yacht, not to a distant rank or stop.",
          "You know the cost in advance and arrive at the door.",
        ],
        bullets: [
          "Price fixed at booking",
          "Tolls and one hour of arrival waiting included",
          "No meter, whatever the traffic",
          "Direct to your door",
        ],
      },
      {
        id: "the-right-vehicle",
        title: "The right vehicle",
        paragraphs: [
          "Transfers are matched to the party: an E-Class for a couple travelling light, a spacious V-Class for groups, families and luggage, and an S-Class or Maybach for a more formal arrival. The vehicle is chosen when you book, not whatever turns up.",
          "It means the right space and comfort for every arrival.",
        ],
        bullets: [
          "E-Class for a couple",
          "V-Class for groups and luggage",
          "S-Class or Maybach for a formal arrival",
          "Chosen in advance",
        ],
      },
      {
        id: "why-book-ahead",
        title: "Why book ahead",
        paragraphs: [
          "Booking in advance guarantees the car and the price, which matters most when the coast is busy, during the Grand Prix, the festivals or peak summer, when taxis are stretched. It is the difference between a seamless arrival and a scramble.",
          "For a smooth start, the transfer is arranged before you fly.",
        ],
      },
    ],
    faq: [
      {
        question: "How does an airport transfer service work?",
        answer:
          "A chauffeur meets you in arrivals with a name board, tracks your flight, takes your luggage and drives you to your door at a fixed price.",
      },
      {
        question: "Is the airport transfer price fixed?",
        answer:
          "Yes. The fare is agreed at booking based on the destination and includes tolls plus one hour of waiting from the reserved pickup time.",
      },
      {
        question: "What vehicle will collect me from the airport?",
        answer:
          "The one you choose at booking: an E-Class for a couple, a V-Class for groups and luggage, or an S-Class or Maybach for a formal arrival.",
      },
      {
        question: "Should I book an airport transfer in advance?",
        answer:
          "Yes. Booking ahead guarantees the car and price, especially during the Grand Prix, festivals and peak summer when taxis are stretched.",
      },
    ],
    relatedSlugs: [
      "airport-meet-and-greet-explained",
      "nice-airport-to-monaco",
      "nice-airport-yacht-transfer",
    ],
    ctaTitle: "Book a seamless airport transfer",
    ctaDescription:
      "Met at your flight, luggage handled, driven to the door at a fixed price: a private airport transfer on the Riviera.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "hourly-chauffeur-service-explained",
    title: "Hourly Chauffeur Service Explained",
    description:
      "How an hourly chauffeur service works: the car and driver at your disposal by the hour for tours, events and multi-stop days.",
    excerpt:
      "The car and driver at your disposal by the hour: how an hourly, as-directed chauffeur service works.",
    category: "Chauffeur Services",
    heroKicker: "Hourly chauffeur",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/hourly-chauffeur-service-explained.webp",
    imageAlt:
      "A luxury Mercedes with a chauffeur waiting outside a grand hotel on the Riviera",
    keywords: [
      "hourly chauffeur service",
      "as-directed chauffeur",
      "chauffeur by the hour",
      "mise a disposition chauffeur",
      "hourly car hire Riviera",
    ],
    intro:
      "Sometimes a single transfer is not enough. You want the car to stay with you through a day of stops. That is what hourly, or as-directed, chauffeur hire provides. Here is how an hourly chauffeur service works on the French Riviera.",
    sections: [
      {
        id: "car-and-driver-at-your-disposal",
        title: "The car and driver at your disposal",
        paragraphs: [
          "With hourly hire, you book the car and chauffeur for a block of time rather than a single route. The car stays with you throughout, waiting between stops, so you can move from place to place without re-booking or hunting for transport.",
          "It is your own car and driver for the hours you need them.",
        ],
        bullets: [
          "Booked by the hour, not the route",
          "The car stays with you throughout",
          "Waiting between stops included",
          "No re-booking for each leg",
        ],
      },
      {
        id: "when-it-makes-sense",
        title: "When it makes sense",
        paragraphs: [
          "As-directed hire suits any day with several stops or waiting: a tour of the villages, a shopping day, a wedding, a business day of meetings, an evening of dinner and events, or a festival like the Grand Prix. Wherever plans are fluid, it fits.",
          "It is the natural choice when one fixed transfer will not do.",
        ],
        bullets: [
          "Village tours and shopping days",
          "Weddings and events",
          "Business days of meetings",
          "Dinners and festival evenings",
        ],
      },
      {
        id: "how-its-priced",
        title: "How it is priced",
        paragraphs: [
          "Hourly hire is charged by the hour according to the vehicle, usually with a minimum booking. As a guide, rates run from around €90 an hour in an E-Class, €110 in a V-Class and €130 in an S-Class, up to €300 in a Maybach, with full-day rates for longer use.",
          "The price covers the car, the driver and the waiting, agreed in advance.",
        ],
        bullets: [
          "E-Class: from around €90/hour",
          "V-Class: from around €110/hour",
          "S-Class: from around €130/hour",
          "Full-day rates for longer use",
        ],
      },
      {
        id: "the-freedom-it-gives",
        title: "The freedom it gives",
        paragraphs: [
          "The real value is flexibility: linger over lunch, add a stop, change the plan, and the car is simply there. There is no watching a meter and no arranging the next leg. The day flexes around you.",
          "It is the most relaxed way to spend a day out on the coast.",
        ],
      },
    ],
    faq: [
      {
        question: "What is an hourly chauffeur service?",
        answer:
          "Booking the car and driver by the hour rather than for a single route, so the car stays with you and waits between stops through the day.",
      },
      {
        question: "When should I use an hourly chauffeur?",
        answer:
          "For any day with several stops or waiting: tours, shopping, weddings, business days, dinners and events like the Grand Prix.",
      },
      {
        question: "How much is an hourly chauffeur on the Riviera?",
        answer:
          "Indicatively from around €90 an hour in an E-Class, €110 in a V-Class and €130 in an S-Class, usually with a minimum booking.",
      },
      {
        question: "Does the car wait between stops?",
        answer:
          "Yes. With hourly, as-directed hire the car stays with you and waits between stops, so you never re-book or hunt for transport.",
      },
    ],
    relatedSlugs: [
      "french-riviera-chauffeur-prices",
      "monaco-grand-prix-chauffeur",
    ],
    ctaTitle: "Hire a chauffeur by the hour",
    ctaDescription:
      "An hourly chauffeur for your day on the Riviera: the car and driver at your disposal, waiting between stops.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "wedding-chauffeur-service",
    title: "Wedding Chauffeur Service",
    description:
      "How a wedding chauffeur service works on the French Riviera: the bridal car, guest transport and one coordinated fleet for the day.",
    excerpt:
      "The bridal car, guest transport and one coordinated fleet: how a wedding chauffeur service works.",
    category: "Chauffeur Services",
    heroKicker: "Weddings",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/wedding-chauffeur-service.webp",
    imageAlt:
      "A bride and groom stepping into an elegant flower-decorated wedding car held by a chauffeur",
    keywords: [
      "wedding chauffeur service",
      "wedding car service Riviera",
      "bridal car French Riviera",
      "wedding chauffeur Cote d'Azur",
      "wedding transport service",
    ],
    intro:
      "A wedding chauffeur service does more than provide a beautiful car: it choreographs the transport of the whole day, from the bridal arrival to the last guest home. Here is how a wedding chauffeur service works on the French Riviera.",
    sections: [
      {
        id: "the-bridal-car",
        title: "The bridal car",
        paragraphs: [
          "At the centre is the couple's car, an immaculate S-Class or Maybach, dressed for the occasion, with a dedicated chauffeur for the arrival, the photographs and the departure. It is the elegant thread through the day's most important moments.",
          "Unhurried, immaculate and always ready when needed.",
        ],
        bullets: [
          "An immaculate S-Class or Maybach",
          "A dedicated chauffeur for the couple",
          "Dressed for the occasion",
          "For the arrival, photos and departure",
        ],
      },
      {
        id: "guest-transport",
        title: "Guest transport",
        paragraphs: [
          "Beyond the couple, guests need moving between hotels, the ceremony and the reception, and safely home at the end. Spacious V-Class vehicles and, for larger parties, minibuses keep everyone together and on time, with no one driving or parking after the celebration.",
          "It is the detail that makes the day effortless for everyone present.",
        ],
        bullets: [
          "Shuttles between hotels and venues",
          "V-Class and minibuses for groups",
          "Safe late returns for guests",
          "Everyone together and on time",
        ],
      },
      {
        id: "one-coordinated-fleet",
        title: "One coordinated fleet",
        paragraphs: [
          "The service ties it together with one point of contact planning the fleet, routes and timings around the ceremony and reception. On the day, every car simply arrives where and when it should, leaving the couple and planner free of the logistics.",
          "For the full picture of planning it, see our guide to Riviera wedding transport.",
        ],
      },
    ],
    faq: [
      {
        question: "What does a wedding chauffeur service include?",
        answer:
          "The couple's dressed bridal car and dedicated chauffeur, plus guest shuttles between hotels and venues, all coordinated as one fleet.",
      },
      {
        question: "What car is used for the bride and groom?",
        answer:
          "Usually an immaculate Mercedes S-Class or Maybach, dressed for the occasion, with a dedicated chauffeur for the whole day.",
      },
      {
        question: "Can guests be shuttled to and from the wedding?",
        answer:
          "Yes. V-Class vehicles and minibuses move guests between hotels and venues on coordinated timings, with safe late returns.",
      },
      {
        question: "Who coordinates the wedding transport?",
        answer:
          "One point of contact plans the fleet, routes and timings around the ceremony and reception, so every car arrives when it should.",
      },
    ],
    relatedSlugs: [
      "french-riviera-wedding-transport",
      "hourly-chauffeur-service-explained",
      "what-is-a-private-chauffeur-service",
    ],
    ctaTitle: "A chauffeur service for your wedding",
    ctaDescription:
      "The bridal car and guest shuttles, coordinated as one fleet. A wedding chauffeur service on the French Riviera.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "group-event-transport",
    title: "Group and Event Transport",
    description:
      "How group and event transport works on the French Riviera: minibuses and cars for weddings, corporate events and celebrations.",
    excerpt:
      "Minibuses and cars for weddings, corporate events and celebrations: group and event transport on the Riviera.",
    category: "Chauffeur Services",
    heroKicker: "Groups and events",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/group-event-transport.webp",
    imageAlt:
      "A group of guests boarding a black luxury Mercedes V-Class minivan with a chauffeur",
    keywords: [
      "group transport French Riviera",
      "event transport Cote d'Azur",
      "minibus hire Riviera",
      "group chauffeur service",
      "event shuttle French Riviera",
    ],
    intro:
      "Moving a group is a different challenge from moving a couple. It takes the right vehicles, coordinated timings and a plan. A group and event transport service handles all of it. Here is how group and event transport works on the French Riviera.",
    sections: [
      {
        id: "the-right-vehicles",
        title: "The right vehicles",
        paragraphs: [
          "Groups are matched to vehicles: a spacious V-Class carries up to seven or eight, while minibuses and coaches handle larger parties. For VIPs within a group, individual cars run alongside the shuttles, so everyone travels in the right way.",
          "The fleet is scaled to the group and the occasion.",
        ],
        bullets: [
          "V-Class for up to seven or eight",
          "Minibuses and coaches for larger groups",
          "Individual cars for VIPs",
          "Scaled to the occasion",
        ],
      },
      {
        id: "coordinated-timings",
        title: "Coordinated timings",
        paragraphs: [
          "The heart of group transport is coordination: getting everyone from hotels to a venue and back on schedule, across multiple vehicles and pickups. A single plan and point of contact keeps the movement smooth, whatever the size of the party.",
          "It is logistics handled, so guests simply arrive.",
        ],
        bullets: [
          "Multiple pickups on one plan",
          "Hotels to venue and back on time",
          "A single point of contact",
          "Smooth movement at any size",
        ],
      },
      {
        id: "events-of-every-kind",
        title: "Events of every kind",
        paragraphs: [
          "Weddings, corporate events and festivals, milestone celebrations, yacht parties and family gatherings all rely on group transport. Whether it is guests to a wedding, delegates to a conference or a crew and its guests to a yacht, the same coordinated service delivers.",
          "It brings order to the busiest, most people-heavy occasions.",
        ],
      },
    ],
    faq: [
      {
        question: "What vehicles are used for group transport?",
        answer:
          "A V-Class carries up to seven or eight, with minibuses and coaches for larger parties and individual cars for VIPs within the group.",
      },
      {
        question: "How is group transport coordinated?",
        answer:
          "On a single plan with one point of contact, getting everyone from hotels to the venue and back on schedule across multiple vehicles.",
      },
      {
        question: "What events do you provide transport for?",
        answer:
          "Weddings, corporate events, festivals, milestone celebrations, yacht parties and family gatherings, scaled to the size of the group.",
      },
      {
        question: "Can VIPs travel separately within a group?",
        answer:
          "Yes. Individual cars can run alongside the group shuttles, so VIPs travel in their own vehicle while everyone stays coordinated.",
      },
    ],
    relatedSlugs: [
      "superyacht-crew-transfers",
      "monaco-grand-prix-chauffeur",
      "hourly-chauffeur-service-explained",
    ],
    ctaTitle: "Transport for groups and events",
    ctaDescription:
      "The right vehicles, coordinated to the minute: group and event transport across the French Riviera.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "v-class-van-transfers-explained",
    title: "V-Class Van Transfers Explained",
    description:
      "The Mercedes V-Class explained: the spacious luxury van for groups, families and luggage on French Riviera transfers.",
    excerpt:
      "The spacious luxury van for groups, families and luggage: the Mercedes V-Class on Riviera transfers.",
    category: "Chauffeur Services",
    heroKicker: "The V-Class",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/v-class-van-transfers-explained.webp",
    imageAlt:
      "A black Mercedes V-Class luxury van with a chauffeur loading luggage on the Riviera",
    keywords: [
      "Mercedes V-Class transfer",
      "V-Class van Riviera",
      "luxury van transfer French Riviera",
      "MPV chauffeur Riviera",
      "group van transfer Nice",
    ],
    intro:
      "When there are more than a couple of you, or plenty of luggage, the Mercedes V-Class is the vehicle of choice. It is the spacious, comfortable van behind most group and family transfers on the coast. Here is the V-Class explained.",
    sections: [
      {
        id: "space-for-groups-and-luggage",
        title: "Space for groups and luggage",
        paragraphs: [
          "The V-Class seats up to seven or eight passengers in comfort, with generous room for suitcases, buggies, golf clubs or ski gear: the loads that fill an ordinary car. It is why families, groups and yacht guests with provisions rely on it for airport transfers.",
          "Everyone and everything travels together, in one comfortable vehicle.",
        ],
        bullets: [
          "Seats up to seven or eight",
          "Room for cases, buggies and gear",
          "Ideal for families and groups",
          "Everyone and everything together",
        ],
      },
      {
        id: "comfort-not-just-capacity",
        title: "Comfort, not just capacity",
        paragraphs: [
          "The V-Class is a luxury van, not a minibus. Leather seats, climate control, space to stretch out and a quiet cabin. Passengers face each other in comfort, making it as pleasant for a long transfer to Saint-Tropez as a short hop from the airport.",
          "It combines the room of a van with the comfort of a limousine.",
        ],
        bullets: [
          "Leather seats and climate control",
          "A quiet, spacious cabin",
          "Comfortable for long transfers",
          "Van space, limousine comfort",
        ],
      },
      {
        id: "when-to-choose-it",
        title: "When to choose it",
        paragraphs: [
          "Choose the V-Class for families, groups of three to eight, anyone with heavy luggage, and yacht or ski arrivals with gear. For a couple travelling light, an E-Class or S-Class is enough; when numbers or bags grow, the V-Class is the answer.",
          "It is the natural pick whenever a standard car would be a squeeze.",
        ],
      },
    ],
    faq: [
      {
        question: "How many people fit in a Mercedes V-Class?",
        answer:
          "Up to seven or eight passengers in comfort, with generous room for suitcases, buggies or sports gear alongside.",
      },
      {
        question: "Is the V-Class a minibus?",
        answer:
          "No, it is a luxury van: leather seats, climate control and a quiet, spacious cabin, with the room of a van and the comfort of a limousine.",
      },
      {
        question: "When should I choose a V-Class transfer?",
        answer:
          "For families, groups of three to eight, heavy luggage, and yacht or ski arrivals with gear, where a standard car would be a squeeze.",
      },
      {
        question: "Is the V-Class good for long transfers?",
        answer:
          "Yes. Its space and comfort make it as pleasant for a long run to Saint-Tropez as for a short hop from the airport.",
      },
    ],
    relatedSlugs: [
      "what-is-a-private-chauffeur-service",
      "airport-transfer-service-explained",
    ],
    ctaTitle: "Travel together in a V-Class",
    ctaDescription:
      "Space for the group and all the luggage, in comfort: a Mercedes V-Class for your French Riviera transfer.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "what-to-expect-from-a-chauffeur",
    title: "What to Expect from a Chauffeur",
    description:
      "What to expect from a professional chauffeur: punctuality, discretion, immaculate cars and a standard of service that defines the French Riviera.",
    excerpt:
      "Punctuality, discretion and immaculate cars: what to expect from a professional Riviera chauffeur.",
    category: "Chauffeur Services",
    heroKicker: "The standard",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/what-to-expect-from-a-chauffeur.webp",
    imageAlt:
      "A professional uniformed chauffeur in gloves beside a polished black Mercedes on the Riviera",
    keywords: [
      "what to expect from a chauffeur",
      "professional chauffeur service",
      "chauffeur standards",
      "luxury chauffeur Riviera",
      "chauffeur service quality",
    ],
    intro:
      "A professional chauffeur is defined not by the car alone but by the standard of service around it. Knowing what to expect helps you recognise a good one. Here is what to expect from a professional chauffeur on the French Riviera.",
    sections: [
      {
        id: "punctuality-and-preparation",
        title: "Punctuality and preparation",
        paragraphs: [
          "A good chauffeur is early, not on time: waiting when you arrive, flight tracked, route planned around the traffic and the day's events. Nothing is rushed and nothing is left to chance, so you never wait and never worry about the timing.",
          "Reliability is the first mark of the profession.",
        ],
        bullets: [
          "Waiting before you arrive",
          "Flights tracked, routes planned",
          "Timed around traffic and events",
          "No waiting, no worry",
        ],
      },
      {
        id: "discretion-and-presentation",
        title: "Discretion and presentation",
        paragraphs: [
          "Expect an immaculate, recent vehicle and a smartly dressed, courteous driver who is discreet by instinct. Attentive when wanted, unobtrusive otherwise. Confidentiality is a given, whether the passenger is a family, an executive or a public figure.",
          "Presentation and discretion go hand in hand at this level.",
        ],
        bullets: [
          "An immaculate, recent vehicle",
          "A smartly dressed, courteous driver",
          "Attentive yet unobtrusive",
          "Discretion and confidentiality",
        ],
      },
      {
        id: "local-knowledge-and-care",
        title: "Local knowledge and care",
        paragraphs: [
          "A Riviera chauffeur knows the roads, the shortcuts, the parking and the best viewpoints, and looks after the details: the door, the luggage, water in the car, a child seat arranged in advance. It is service built on countless small courtesies.",
          "Those details are what turn a journey into an experience.",
        ],
      },
    ],
    faq: [
      {
        question: "What should I expect from a professional chauffeur?",
        answer:
          "Punctuality, an immaculate car, a smartly dressed and discreet driver, local knowledge and care for every detail of the journey.",
      },
      {
        question: "How early does a chauffeur arrive?",
        answer:
          "A good chauffeur is waiting before you arrive, with the flight tracked and the route planned around the traffic and the day.",
      },
      {
        question: "Are chauffeurs discreet?",
        answer:
          "Yes. Discretion and confidentiality are a given, with the driver attentive when wanted and unobtrusive otherwise, whoever the passenger.",
      },
      {
        question: "What extras does a chauffeur provide?",
        answer:
          "Small courtesies (the door, the luggage, water in the car and a child seat arranged in advance), plus local knowledge of the roads.",
      },
    ],
    relatedSlugs: [
      "what-is-a-private-chauffeur-service",
      "airport-transfer-service-explained",
      "french-riviera-chauffeur-prices",
    ],
    ctaTitle: "Experience the standard",
    ctaDescription:
      "Punctual, discreet and immaculate: the standard of a professional chauffeur across the French Riviera.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See our services",
  },
  {
    slug: "child-seats-family-transfers",
    title: "Child Seats and Family Transfers",
    description:
      "Child seats and family chauffeur transfers on the French Riviera: safe, spacious travel for children, arranged on request.",
    excerpt:
      "Safe, spacious travel for children, with seats arranged on request. Family chauffeur transfers on the Riviera.",
    category: "Chauffeur Services",
    heroKicker: "Family transfers",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/child-seats-family-transfers.webp",
    imageAlt:
      "A chauffeur helping a family with a child into a Mercedes V-Class fitted with a child seat",
    keywords: [
      "child seats chauffeur",
      "family transfer French Riviera",
      "child car seat transfer Nice",
      "family chauffeur service",
      "baby seat airport transfer Riviera",
    ],
    intro:
      "Travelling with children calls for the right seats and the right space, and a family chauffeur transfer provides both. Here is how child seats and family transfers work on the French Riviera.",
    sections: [
      {
        id: "the-right-seats",
        title: "The right seats, arranged in advance",
        paragraphs: [
          "Child and booster seats are provided on request and fitted before you arrive, matched to the age and size of each child, so there is no wrestling with unfamiliar seats or worrying whether a taxi has them. Just mention the children when booking.",
          "It means safe, correctly fitted seats every time.",
        ],
        bullets: [
          "Child and booster seats on request",
          "Fitted before you arrive",
          "Matched to each child",
          "Just note the children at booking",
        ],
      },
      {
        id: "space-for-the-family",
        title: "Space for the whole family",
        paragraphs: [
          "A spacious V-Class carries the family, the buggies and the luggage together in comfort, with room for everyone rather than a squeeze. It is the natural choice for family airport transfers and days out on the coast.",
          "Everyone travels together, in one easy vehicle.",
        ],
        bullets: [
          "A V-Class for family and luggage",
          "Room for buggies and gear",
          "Comfortable for children",
          "Ideal for transfers and days out",
        ],
      },
      {
        id: "easy-family-days",
        title: "Easy family days",
        paragraphs: [
          "Beyond the airport, a chauffeur makes family days effortless (to the sandy beaches, the aquariums and the villages) with no parking, no public-transport struggles with buggies, and the driver handling the logistics. Parents simply enjoy the day.",
          "It is the stress-free way to explore the coast with children.",
        ],
      },
    ],
    faq: [
      {
        question: "Do chauffeurs provide child seats?",
        answer:
          "Yes. Child and booster seats are provided on request and fitted before you arrive, matched to the age and size of each child.",
      },
      {
        question: "How do I arrange a child seat?",
        answer:
          "Simply mention the children and their ages when booking, and the correct seats are fitted in advance for a safe, easy transfer.",
      },
      {
        question: "What vehicle is best for a family?",
        answer:
          "A spacious Mercedes V-Class, which carries the family, buggies and luggage together in comfort, with room rather than a squeeze.",
      },
      {
        question: "Can a chauffeur help with family days out?",
        answer:
          "Yes. A driver makes days to the beaches, aquariums and villages effortless: no parking or buggies on public transport, logistics handled.",
      },
    ],
    relatedSlugs: [
      "v-class-van-transfers-explained",
      "airport-transfer-service-explained",
    ],
    ctaTitle: "Family transfers, made safe and easy",
    ctaDescription:
      "Correctly fitted child seats and space for everyone. Family chauffeur transfers across the French Riviera.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "how-to-book-a-chauffeur",
    title: "How to Book a Chauffeur",
    description:
      "How to book a chauffeur on the French Riviera: what to tell them, how far ahead, and what a good booking includes.",
    excerpt:
      "What to tell them, how far ahead, and what a good booking includes: how to book a Riviera chauffeur.",
    category: "Chauffeur Services",
    heroKicker: "How to book",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/how-to-book-a-chauffeur.webp",
    imageAlt:
      "A person booking a chauffeur on a smartphone with a luxury Mercedes and chauffeur waiting",
    keywords: [
      "how to book a chauffeur",
      "book a chauffeur French Riviera",
      "book private driver Nice",
      "chauffeur booking Riviera",
      "reserve a chauffeur Cote d'Azur",
    ],
    intro:
      "Booking a chauffeur is simple, but a few details make the difference between a good transfer and a perfect one. Here is how to book a chauffeur on the French Riviera, and what to have ready.",
    sections: [
      {
        id: "what-to-tell-them",
        title: "What to tell them",
        paragraphs: [
          "Give the essentials: the date and time, the pick-up and destination or the hours you need, the number of passengers and bags, and your flight number for an airport pick-up. Mention any child seats, special requests or stops, and the vehicle can be matched to the party.",
          "The clearer the details, the smoother the service.",
        ],
        bullets: [
          "Date, time and route or hours",
          "Passengers, bags and flight number",
          "Any child seats or special requests",
          "The vehicle matched to the party",
        ],
      },
      {
        id: "how-far-ahead",
        title: "How far ahead to book",
        paragraphs: [
          "A day or two is usually enough, but for peak times (the Grand Prix, the Cannes festivals, summer weekends), book well in advance, as the best cars and drivers are reserved early. Last-minute bookings are often possible, but availability is never guaranteed at the busiest moments.",
          "For important dates, earlier is always safer.",
        ],
        bullets: [
          "A day or two is usually enough",
          "Book early for events and peak summer",
          "The best cars are reserved first",
          "Last-minute is possible, not guaranteed",
        ],
      },
      {
        id: "what-a-good-booking-includes",
        title: "What a good booking includes",
        paragraphs: [
          "A proper booking comes back with a fixed price, the vehicle confirmed, and clear details of the meet-and-greet and the driver. You should know the cost up front, with waiting and tolls included, and have a point of contact for any changes.",
          "Confirmed in writing, with no surprises, is the mark of a good service.",
        ],
      },
    ],
    faq: [
      {
        question: "How do I book a chauffeur on the French Riviera?",
        answer:
          "Give the date, time, route or hours, passenger and bag numbers and your flight number, plus any child seats or stops, and the vehicle is matched to you.",
      },
      {
        question: "How far ahead should I book a chauffeur?",
        answer:
          "A day or two usually suffices, but book well ahead for the Grand Prix, Cannes festivals and summer weekends, when the best cars go early.",
      },
      {
        question: "What should a chauffeur booking include?",
        answer:
          "A fixed price with waiting and tolls, the confirmed vehicle, clear meet-and-greet details and a point of contact for any changes.",
      },
      {
        question: "Can I book a chauffeur last minute?",
        answer:
          "Often yes, but availability is not guaranteed at peak times, so booking ahead is wise for important dates and busy periods.",
      },
    ],
    relatedSlugs: [
      "what-is-a-private-chauffeur-service",
      "french-riviera-chauffeur-prices",
      "chauffeur-vs-taxi-vs-rental-car-riviera",
    ],
    ctaTitle: "Book your Riviera chauffeur",
    ctaDescription:
      "A fixed price, the vehicle confirmed, meet-and-greet arranged. Book a private chauffeur across the French Riviera.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    // Private chauffeur options compared: one block per kind of service (at a glance, pros, cons, who it is for,
    // price), a table, then our pick. Kokolimo is the only company named and the only one priced.
    slug: "private-chauffeur-services-french-riviera",
    title: "5 Best Private Chauffeur Options on the French Riviera",
    description: `Which private chauffeur should you book on the French Riviera? We compare five options, from taxis to chauffeur companies. Our prices start at ${eur(E_CLASS.prices.nice.transfer)}.`,
    excerpt:
      "Kokolimo, booking platforms, hotel cars, taxis and ride-hailing apps compared, with the trips each one suits on the French Riviera.",
    category: "Chauffeur Services",
    heroKicker: "Compare before you book",
    readTime: "7 min read",
    publishedAt: "2026-12-11",
    imageUrl: "/assets/images/cars/class-v/class-v-second.webp",
    imageAlt:
      "Inside a Mercedes V-Class at night, with cream leather seats, a starlight ceiling and a lit fountain outside the window",
    keywords: [
      "private chauffeur services French Riviera",
      "best private chauffeur service French Riviera",
      "compare chauffeur services",
      "private driver French Riviera",
      "chauffeur service Nice Cannes Monaco",
    ],
    intro:
      "There are five ways to get a car with a driver on the French Riviera, and they differ in price, in the car you get and in the welcome at Nice Airport. This guide comes from Kokolimo, a chauffeur company in Nice, so the only company we name is our own and the only prices are ours. Here are the five options, then a table and our pick for a [private driver in Nice](/private-driver/nice), [Cannes](/private-driver/cannes), [Monaco](/private-driver/monaco) or [Saint-Tropez](/private-driver/saint-tropez).",
    sections: [
      {
        id: "how-we-compared",
        title: "How we compared them",
        paragraphs: [
          "We looked at six things you can check yourself before you book. Ask for the answers in writing before you pay.",
        ],
        bullets: [
          "Ask for a fixed price, confirmed in writing before you book.",
          "Make sure the booking names the car, such as an E-Class, an S-Class or a V-Class.",
          "Check that the driver tracks your flight and meets you in arrivals with a name sign.",
          "Ask how much waiting is included if your flight lands late.",
          "Read the company's reviews on Google and Tripadvisor, and look at their dates.",
          "Check how late you can cancel without paying.",
        ],
      },
      {
        id: "kokolimo",
        title: "1. Kokolimo, a chauffeur company in Nice",
        paragraphs: [
          "**At a glance:** Kokolimo has been based in Nice since 2018, and our drivers work around the clock in Mercedes cars.",
          "**What is included:** a fixed price confirmed in writing, flight tracking, a name sign in arrivals, the first hour of waiting and help with your luggage. [Child seats](/blog/child-seats-family-transfers) are added on request.",
          "**Pros:** you deal directly with the people who drive you, and the price you book is the price you pay.",
          "**Cons:** at the busiest times, such as the [Monaco Grand Prix](/our-services/events/monaco-grand-prix) in June, you need to book well ahead.",
          `**Who it is for:** travellers landing at [Nice Airport](/our-services/transfers/nice-airport-transfer), families with luggage, groups of up to ${car("mercedes-v").passengers} in a V-Class, and business days in Monaco or Cannes.`,
          "**Reviews:** in December 2026, we are rated 5.0 out of 5 on Google from 31 reviews and 4.8 out of 5 on Tripadvisor from 165 reviews.",
          `**Price:** from Nice Airport, our E-Class costs ${eur(E_CLASS.prices.nice.transfer)} to Nice and ${eur(E_CLASS.prices.cannes.transfer)} to Cannes or Monaco. The longer drive to Saint-Tropez costs ${eur(E_CLASS.prices["st-tropez"].transfer)} in the same car. A [driver by the hour](/our-services/hourly-chauffeur) starts at ${eur(startingPrices.hourly)} an hour, for at least four hours, with 20 kilometres included per hour. A full day of eight hours starts at ${eur(startingPrices.fullDay)}.`,
        ],
        bullets: [
          ...TOWNS.map(([cityId, town], i) => `To ${town}, ${priceList((p) => p[cityId].transfer, i === 0)}.`),
          `By the hour, for four hours or more, ${priceList((p) => p.nice.hourly)}.`,
        ],
      },
      {
        id: "booking-platforms",
        title: "2. International booking platforms",
        paragraphs: [
          "**At a glance:** one website or app sells chauffeur rides in many cities, and on the Riviera a local company often does the driving.",
          "**Pros:** you use one account for trips in several countries, and the price is fixed when you book.",
          "**Cons:** you may learn who will drive you only shortly before the pickup, and every change goes through the platform.",
          "**Who it is for:** frequent travellers who book cars in many cities through one app.",
          "**Price:** each platform sets its own. Ask what it includes, such as waiting time and tolls.",
        ],
      },
      {
        id: "hotel-car-services",
        title: "3. Hotel car services",
        paragraphs: [
          "**At a glance:** the concierge books a car with drivers the hotel knows, and the hotel sets the price.",
          "**Pros:** you have nothing to arrange, and the hotel can add the ride to your bill.",
          "**Cons:** every change goes through the concierge, and the car and driver depend on the hotel's partners.",
          "**Who it is for:** guests who want their hotel to handle everything during the stay.",
          "**Price:** set by the hotel.",
        ],
      },
      {
        id: "taxis",
        title: "4. Taxis at Nice Airport",
        paragraphs: [
          "**At a glance:** taxis wait at the ranks outside [both terminals](/blog/nice-cote-dazur-airport-terminals-guide), and you can take one without booking.",
          "**Pros:** there is nothing to book, and you can leave as soon as a car is free.",
          "**Cons:** there can be a queue at busy times, taxis can be scarce [late at night](/blog/nice-airport-late-night-arrival-transfer), and nobody meets you inside the terminal.",
          "**Who it is for:** travellers with light luggage who have not booked and want to leave straight away.",
          "**Price:** set by the local taxi rules.",
        ],
      },
      {
        id: "ride-hailing-apps",
        title: "5. Ride-hailing apps",
        paragraphs: [
          "**At a glance:** you order a car in an app, see the price before you confirm, and meet the driver at the pickup point the app shows.",
          "**Pros:** it is quick to order, and you see the price first.",
          "**Cons:** the price can change with demand, you only know the car once a driver accepts, and nobody waits for you inside arrivals.",
          "**Who it is for:** short rides in town when you travel light.",
          "**Price:** shown in the app when you order. For more options, see our guide to [choosing a chauffeur, a taxi or a rental car](/blog/chauffeur-vs-taxi-vs-rental-car-riviera).",
        ],
      },
      {
        id: "side-by-side",
        title: "The five options side by side",
        paragraphs: ["Here is how they compare on the checks that matter most when you land at Nice Airport."],
        table: {
          head: ["Option", "Book ahead", "Price before the ride", "Meets you in arrivals", "Car named in advance"],
          rows: [
            ["Kokolimo", "Yes", "Yes, in writing", "Yes, with a name sign", "Yes"],
            ["Booking platform", "Yes", "Yes, when you book", "Ask the platform", "Usually the class only"],
            ["Hotel car service", "Through the concierge", "Set by the hotel", "Ask the hotel", "Ask the hotel"],
            ["Taxi", "No, from the rank", "Set by the taxi rules", "No", "No"],
            ["Ride-hailing app", "When you need it", "Shown in the app", "No", "Once a driver accepts"],
          ],
        },
      },
      {
        id: "our-pick",
        title: "Our pick, and why",
        paragraphs: [
          "We are Kokolimo, so this pick is our own, and you can check each reason on our pages.",
          "For an arrival at Nice Airport, a day in Monaco or a week on the Riviera, we would book a local chauffeur company. You get a fixed price in writing, the car named in your booking, a name sign in arrivals and the first hour of waiting.",
          "You can also cancel for free until five days before, and our drivers speak English, French, Russian and Turkish.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the best private chauffeur service on the French Riviera?",
        answer: `The best one for your trip gives you a fixed price in writing, names the car, meets you in arrivals and has reviews you can read. At Kokolimo, a chauffeur company in Nice, you get all of this. Our prices from Nice Airport start at ${eur(E_CLASS.prices.nice.transfer)}.`,
      },
      {
        question: "How much does a private chauffeur cost on the French Riviera?",
        answer: `From Nice Airport, our E-Class costs ${eur(E_CLASS.prices.nice.transfer)} to Nice and ${eur(E_CLASS.prices.cannes.transfer)} to Cannes or Monaco. The longer drive to Saint-Tropez costs ${eur(E_CLASS.prices["st-tropez"].transfer)} in the same car. A driver by the hour starts at ${eur(startingPrices.hourly)} an hour, for at least four hours.`,
      },
      {
        question: "Is a booking platform the same as a chauffeur company?",
        answer:
          "No. A platform sells rides in many cities and often hands them to a local company, while a chauffeur company runs its own cars and drivers. If you book through a platform, ask who will drive you.",
      },
      {
        question: "Which chauffeur services have the best hourly rates?",
        answer: `Look at the minimum number of hours and the distance included, not just the price per hour. At Kokolimo, an E-Class costs ${eur(startingPrices.hourly)} an hour for four hours or more, with 20 kilometres included per hour.`,
      },
      {
        question: "What should a chauffeur service include at Nice Airport?",
        answer:
          "Your driver should track your flight, meet you in arrivals with a name sign and help with your luggage. With Kokolimo, the first hour of waiting is included.",
      },
    ],
    relatedSlugs: [
      "nice-airport-private-driver",
      "chauffeur-vs-taxi-vs-rental-car-riviera",
      "french-riviera-chauffeur-prices",
    ],
    ctaTitle: "Get our price for your trip",
    ctaDescription:
      "Tell us your route and date. We confirm a fixed price in writing, with the car named, before you book.",
    ctaHref: "/#book",
    ctaLabel: "Get my quote",
  },
];
