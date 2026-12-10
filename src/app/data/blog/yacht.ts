import type { BlogPost } from "./types";
import { startingPrices, vehicles } from "../vehicles";

// Cluster C — Yacht & marina transfers (new service line).
export const yachtPosts: BlogPost[] = [
  {
    slug: "nice-airport-yacht-transfer",
    title: "Nice Airport to Your Yacht Transfer",
    description:
      "Private transfer from Nice Airport to your yacht at any Riviera marina (Antibes, Monaco, Cannes or Saint-Tropez), with meet and greet.",
    excerpt:
      "From the terminal to your gangway: a private chauffeur transfer from Nice Airport to your yacht at any Riviera marina.",
    category: "Yacht Transfers",
    heroKicker: "Airport to yacht",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/nice-airport-yacht-transfer.webp",
    imageAlt:
      "A black luxury sedan on a Riviera marina quay beside a white superyacht at golden hour",
    keywords: [
      "Nice airport yacht transfer",
      "airport to yacht Riviera",
      "yacht marina transfer",
      "superyacht chauffeur transfer",
      "Nice airport to marina",
    ],
    intro:
      "Nice Côte d'Azur is the gateway to the world's densest concentration of superyachts. Its marinas ([Antibes](/our-services/transfers/antibes-transfer), Cannes, Monaco and, further west, [Saint-Tropez](/our-services/transfers/saint-tropez-transfer)) lie within a short drive of the terminals, and the smoothest way from the aircraft door to your gangway is a [private chauffeur](/our-services/yacht-transfers/nice-airport) who meets you, handles the luggage and knows every quay. Here is how an airport-to-[yacht transfer](/our-services/yacht-transfers) works.",
    sections: [
      {
        id: "the-riviera-yachting-gateway",
        title: "The Riviera's yachting gateway",
        paragraphs: [
          "Nice Airport sits in the middle of the coast, so most marinas are close. [Port Vauban](/our-services/yacht-transfers/antibes) in Antibes is around 25 minutes away, the [Vieux Port of Cannes](/our-services/yacht-transfers/cannes) and Port Hercule in Monaco about 30, and even the old port of Saint-Tropez is reachable by road in roughly an hour and a half.",
          "That central position is why owners, guests and crew fly into [Nice](/blog/getting-around-nice): from touchdown, the yacht is rarely more than a comfortable drive away.",
        ],
        bullets: [
          "Antibes Port Vauban: about 25 minutes",
          "[Cannes](/our-services/hourly-chauffeur/cannes) and Monaco: about 30 minutes",
          "[Saint-Tropez](/our-services/private-tours/saint-tropez): roughly 1h30 by road",
          "All marinas within easy reach of the terminals",
        ],
      },
      {
        id: "meet-and-greet-and-luggage",
        title: "Meet, greet and luggage",
        paragraphs: [
          "A yacht arrival usually means more luggage than a normal trip: cases, provisions, sometimes equipment for the crew. Your chauffeur meets you in the arrivals hall with a name board, takes the bags and brings the car to you, so nothing is dragged across the terminal.",
          "A spacious [Mercedes V-Class](/cars/class-v) is the natural choice when guests, crew and baggage arrive together, while an E-Class or S-Class suits a couple travelling light.",
        ],
        bullets: [
          "Name-board welcome in the arrivals hall",
          "Help with cases and provisions",
          "V-Class for groups, crew and heavy luggage",
          "[E-Class](/cars/class-e) or S-Class for lighter arrivals",
        ],
      },
      {
        id: "which-marina",
        title: "Reaching each marina",
        paragraphs: [
          "Prices follow the distance from the airport. A [transfer to Port Vauban](/our-services/yacht-transfers/antibes) in [Antibes](/our-services/transfers/antibes-transfer) starts from around €120 in an E-Class or €150 in a V-Class; Monaco's Port Hercule and Cannes from around €150 to €180; and Saint-Tropez, the longest run, from around €400.",
          "Whichever marina your yacht is berthed at, the chauffeur delivers you to the quay itself, coordinating with the crew on timing and access where needed.",
        ],
        bullets: [
          "Antibes Port Vauban: from €120",
          "[Cannes](/our-services/transfers/cannes-airport-transfer) and Monaco: from €150",
          "Saint-Tropez: from €400",
          "Delivered to the quay, not a distant car park",
        ],
      },
      {
        id: "why-a-chauffeur",
        title: "Why a chauffeur for a yacht arrival",
        paragraphs: [
          "Marinas are busy, parking is tight and the quays are often pedestrian. A private chauffeur removes the friction: no rental desk, no navigation, no hunting for a space with a trolley of luggage. You step off the plane and, before long, step aboard.",
          "It is also the discreet, reliable option owners and charter guests expect: the same driver available for provisioning runs, crew changes and days ashore throughout the stay.",
        ],
      },
    ],
    faq: [
      {
        question: "How long is the transfer from Nice Airport to a yacht?",
        answer:
          "Antibes is about 25 minutes, Cannes and Monaco around 30, and Saint-Tropez roughly an hour and a half by road, depending on traffic.",
      },
      {
        question: "Can the chauffeur bring me to the yacht itself?",
        answer:
          "Yes. The driver delivers you to the marina quay and coordinates with the crew on access and timing, rather than leaving you at a distant car park.",
      },
      {
        question: "What vehicle is best for a yacht arrival?",
        answer:
          "A Mercedes V-Class suits guests, crew and heavy luggage arriving together; an E-Class or S-Class is ideal for a couple travelling light.",
      },
      {
        question: "How much is a yacht transfer from Nice Airport?",
        answer:
          "From around €120 to Antibes, €150 to Cannes or Monaco, and €400 to Saint-Tropez, with larger vehicles priced a little higher.",
      },
    ],
    relatedSlugs: [
    ],
    ctaTitle: "Transfer from the airport to your yacht",
    ctaDescription:
      "Meet and greet, luggage handled, delivered to the quay. A private chauffeur from Nice Airport to your marina.",
    ctaHref: "/our-services/yacht-transfers/nice-airport",
    ctaLabel: "See Nice Airport yacht transfers",
  },
  {
    slug: "cannes-vieux-port-yacht-transfer",
    title: "Cannes Vieux Port Yacht Transfer",
    description:
      "Private chauffeur transfer to the Vieux Port of Cannes, beneath the Croisette and the Palais des Festivals, home of the Yachting Festival.",
    excerpt:
      "A private transfer to the Vieux Port of Cannes, beneath the Croisette and the Palais des Festivals.",
    category: "Yacht Transfers",
    heroKicker: "Vieux Port, Cannes",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/cannes-vieux-port-yacht-transfer.webp",
    imageAlt:
      "Yachts in the Vieux Port of Cannes with the Palais des Festivals and Le Suquet old town behind",
    keywords: [
      "Cannes yacht transfer",
      "Vieux Port Cannes transfer",
      "Cannes marina chauffeur",
      "Cannes Yachting Festival",
      "Nice airport to Cannes port",
    ],
    intro:
      "The Vieux Port of Cannes sits right at the town's heart, below the old quarter of Le Suquet and beside the Palais des Festivals, with the Croisette curving away to the east. Each September it hosts the Cannes Yachting Festival, Europe's leading in-water boat show. Here is what to know about transfers to the port of [Cannes](/our-services/transfers/cannes-airport-transfer).",
    sections: [
      {
        id: "about-the-vieux-port",
        title: "The Vieux Port and Port Canto",
        paragraphs: [
          "The Vieux Port lines the foot of Le Suquet, a few steps from the Palais des Festivals and the Croisette, as central as a marina gets. Larger yachts often take berths a little east at Port Pierre Canto, while the Vieux Port keeps the classic view of the old town and the festival halls.",
          "Between the two, [Cannes](/blog/best-things-to-do-in-cannes) offers a berth for almost any yacht within walking distance of its cafés, boutiques and beaches.",
        ],
        bullets: [
          "The Vieux Port below Le Suquet old town",
          "Beside the Palais des Festivals and Croisette",
          "Larger yachts at Port Pierre Canto to the east",
          "Central to the boutiques, beaches and cafés",
        ],
      },
      {
        id: "from-nice-airport",
        title: "From Nice Airport to the quay",
        paragraphs: [
          "Cannes lies around 27 kilometres west of Nice Airport, roughly 30 minutes by road on a clear run. A private chauffeur meets you in arrivals and brings you to the quay, from around €150 in an [E-Class](/cars/class-e) or €180 in a V-Class, with an S-Class or Maybach for a more formal arrival.",
          "For crew and provisions, the [V-Class](/cars/class-v) carries the load; for owners and guests, the S-Class keeps the ride quiet and refined.",
        ],
        bullets: [
          "About 27 km, roughly 30 minutes from the airport",
          "From €150 (E-Class) or €180 (V-Class)",
          "[S-Class](/cars/class-s) and Maybach for formal arrivals",
          "Delivered to the Vieux Port or Port Canto",
        ],
      },
      {
        id: "festival-season",
        title: "Festival season logistics",
        paragraphs: [
          "Cannes runs on events: the Film Festival in May, the [Yachting Festival](/blog/cannes-yachting-festival-transfers) in September, and a calendar of congresses in between. During each, the Croisette fills, roads close and normal transport strains, which is exactly when a chauffeur who knows the diversions is worth its weight.",
          "A driver drops you as close to the quay or the Palais as access allows and collects you afterwards, however busy the town.",
        ],
      },
      {
        id: "cannes-ashore",
        title: "Cannes ashore",
        paragraphs: [
          "Off the yacht, Cannes is the Croisette and its beach clubs, the steep lanes of Le Suquet, and the boats out to the Lérins Islands. A chauffeur links the port with the town and the wider coast without the parking battle Cannes is known for.",
          "It is a marina made for stepping ashore into the glamour the town is famous for.",
        ],
      },
    ],
    faq: [
      {
        question: "How far is the Vieux Port of Cannes from Nice Airport?",
        answer:
          "Around 27 kilometres, roughly 30 minutes by road on a clear run, a little longer during the Film Festival or Yachting Festival.",
      },
      {
        question: "Where do larger yachts berth in Cannes?",
        answer:
          "Often at Port Pierre Canto, just east of the Vieux Port, which has berths for larger yachts while keeping easy access to the Croisette.",
      },
      {
        question: "How much is a transfer to the port of Cannes?",
        answer:
          "From around €150 in an E-Class or €180 in a V-Class from Nice Airport, with an S-Class or Maybach available for a more formal arrival.",
      },
      {
        question: "Is a chauffeur worth it during the Cannes festivals?",
        answer:
          "Yes. With road closures and crowds, a driver who knows the diversions drops you close to the quay or the Palais and collects you after.",
      },
    ],
    relatedSlugs: [
      "nice-airport-yacht-transfer",
      "best-things-to-do-in-cannes",
      "nice-airport-to-cannes",
    ],
    ctaTitle: "Transfer to the port of Cannes",
    ctaDescription:
      "From Nice Airport to the Vieux Port or Port Canto: a private chauffeur for Cannes arrivals and festival season.",
    ctaHref: "/our-services/yacht-transfers/cannes",
    ctaLabel: "See Cannes yacht transfers",
  },
  {
    slug: "villefranche-anchorage-yacht-transfer",
    title: "Villefranche Anchorage Yacht Transfer",
    description:
      "Private chauffeur transfer for yachts anchored in the deep bay of Villefranche-sur-Mer. Meeting you at the tender quay, minutes from Nice Airport.",
    excerpt:
      "A private transfer for yachts anchored off Villefranche-sur-Mer, meeting guests at the tender quay.",
    category: "Yacht Transfers",
    heroKicker: "Villefranche anchorage",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/villefranche-anchorage-yacht-transfer.webp",
    imageAlt:
      "A superyacht anchored in the deep blue bay of Villefranche-sur-Mer with the old town behind",
    keywords: [
      "Villefranche yacht anchorage",
      "Villefranche tender transfer",
      "yacht anchorage French Riviera",
      "Villefranche chauffeur",
      "Nice airport to Villefranche",
    ],
    intro:
      "Not every yacht takes a berth. The Rade de [Villefranche](/blog/villefranche-sur-mer-cruise-port-guide), one of the deepest natural anchorages on the Mediterranean, draws yachts that prefer to lie at anchor, sending guests ashore by tender to the little quay below the old town. A chauffeur meeting that tender is minutes from [Nice Airport](/our-services/transfers/nice-airport-transfer). Here is how a Villefranche anchorage transfer works.",
    sections: [
      {
        id: "the-deep-bay",
        title: "The deepest anchorage on the coast",
        paragraphs: [
          "The bay of [Villefranche](/blog/villefranche-sur-mer-cruise-port-guide) plunges steeply just offshore, giving one of the few deep, sheltered anchorages on the Riviera. Rather than berthing, many yachts drop anchor here and run a tender to the quay, keeping the privacy and space of lying at anchor while staying close to the coast.",
          "It is a favourite hold for yachts cruising between Monaco, Nice and Cap-Ferrat.",
        ],
        bullets: [
          "One of the deepest natural anchorages in the Med",
          "Sheltered water close to the shore",
          "Yachts anchor and tender guests ashore",
          "Central between Monaco, Nice and Cap-Ferrat",
        ],
      },
      {
        id: "tender-to-quay",
        title: "Meeting the tender ashore",
        paragraphs: [
          "When guests come ashore by tender to the Villefranche quay, the chauffeur is waiting on the dock: no wandering to find a car, no taxi rank. Timing is arranged directly with the crew, so the car and the tender meet within minutes of each other.",
          "With [Nice Airport](/our-services/transfers/nice-airport-transfer) only around twenty minutes away, it makes a seamless link between the anchorage and a flight, a dinner or a day along the coast.",
        ],
        bullets: [
          "Chauffeur waits at the tender quay",
          "Timing arranged directly with the crew",
          "About 20 minutes from Nice Airport",
          "Seamless for flights, dinners and days ashore",
        ],
      },
      {
        id: "why-villefranche",
        title: "Why yachts choose Villefranche",
        paragraphs: [
          "The combination is rare: deep, sheltered water; a beautiful amphitheatre of a bay; and a position within a short run of [Monaco](/blog/monaco-in-one-day), Nice and the villas of Cap-Ferrat. Yachts can enjoy the space of the anchorage without being far from anything.",
          "For guests, that means the coast's highlights are all a brief drive from the moment they step off the tender.",
        ],
      },
      {
        id: "ashore-nearby",
        title: "Ashore around the bay",
        paragraphs: [
          "The old town of Villefranche rises straight from the quay in a tumble of ochre houses, and just around the headland lie the gardens and villas of [Saint-Jean-Cap-Ferrat](/our-services/transfers/saint-jean-cap-ferrat-transfer). A chauffeur links them, or carries guests on to Monaco, Èze or Nice for the evening.",
          "Few anchorages put so much within so short a drive.",
        ],
      },
    ],
    faq: [
      {
        question: "Why do yachts anchor at Villefranche instead of berthing?",
        answer:
          "The Rade de Villefranche is one of the deepest, most sheltered natural anchorages on the coast, so yachts can lie at anchor in privacy close to shore.",
      },
      {
        question: "Where does the chauffeur meet a tender at Villefranche?",
        answer:
          "At the tender quay below the old town, with timing arranged directly with the crew so the car and tender meet within minutes.",
      },
      {
        question: "How far is Villefranche from Nice Airport?",
        answer:
          "Only around twenty minutes by road, making it one of the quickest anchorages on the coast to link with a flight or a dinner ashore.",
      },
      {
        question: "What is nearby once ashore at Villefranche?",
        answer:
          "The old town rises from the quay, with Saint-Jean-Cap-Ferrat around the headland and Monaco, Èze and Nice all a short drive away.",
      },
    ],
    relatedSlugs: [
      "nice-airport-yacht-transfer",
      "villefranche-sur-mer-cruise-port-guide",
    ],
    ctaTitle: "Transfer from the Villefranche anchorage",
    ctaDescription:
      "We meet your tender at the quay: a private chauffeur linking the Villefranche anchorage with the airport and coast.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "monaco-yacht-show-transfers",
    title: "Monaco Yacht Show Transfers",
    description:
      "Private chauffeur transfers for the Monaco Yacht Show each September. From Nice Airport to Port Hercule, around the road closures and crowds.",
    excerpt:
      "Private chauffeur transfers for the Monaco Yacht Show: from Nice Airport to Port Hercule, around the crowds.",
    category: "Yacht Transfers",
    heroKicker: "Monaco Yacht Show",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/monaco-yacht-show-transfers.webp",
    imageAlt:
      "Superyachts and crowds at Port Hercule in Monaco during a major yacht show at dusk",
    keywords: [
      "Monaco Yacht Show transfers",
      "Monaco Yacht Show chauffeur",
      "Port Hercule yacht show",
      "Nice airport to Monaco Yacht Show",
      "MYS transfer",
    ],
    intro:
      "From 23 to 26 September 2026, Port Hercule hosts the Monaco Yacht Show: the world's premier gathering of superyachts, brokers and buyers. For four days the principality runs at full capacity, roads close and every hotel and quay is busy. A private chauffeur is the calm way to arrive and move through it.",
    sections: [
      {
        id: "the-worlds-premier-show",
        title: "The world's premier superyacht show",
        paragraphs: [
          "The Monaco Yacht Show fills Port Hercule with the largest and newest superyachts afloat, drawing owners, brokers, designers and media from around the world. It is the busiest week of Monaco's year, and the hardest to move through without a plan.",
          "Getting to and from the quays smoothly, on time and in comfort is half the challenge of attending.",
        ],
        bullets: [
          "2026 dates: 23–26 September",
          "The world's leading superyacht show",
          "Owners, brokers, designers and media attend",
          "Monaco's busiest and most congested week",
        ],
      },
      {
        id: "arriving-from-nice-airport",
        title: "Arriving from Nice Airport",
        paragraphs: [
          "Most attendees fly into [Nice Airport](/our-services/transfers/nice-airport-transfer), around 30 to 40 minutes from [Monaco](/our-services/hourly-chauffeur/monaco) by road (longer in show-week traffic). A private chauffeur meets the flight and brings you toward [Port Hercule](/our-services/yacht-transfers/monaco), from around €150 in an E-Class or €180 in a V-Class, while those short on time take the helicopter to the Monaco heliport with a car waiting.",
          "Because the coast is at capacity that week, booking transfers well ahead is essential.",
        ],
        bullets: [
          "About 30–40 minutes from Nice Airport by road",
          "From €150 ([E-Class](/cars/class-e)) or €180 (V-Class)",
          "Helicopter option to the Monaco heliport",
          "Book well ahead. The coast is at capacity",
        ],
      },
      {
        id: "getting-around-during-the-show",
        title: "Getting around during the show",
        paragraphs: [
          "Inside [Monaco](/blog/monaco-in-one-day), road closures, one-way systems and dense crowds make show week uniquely demanding. A chauffeur who knows the diversions drops you as close to the entrances and evening events as access allows, and is on call between meetings and dinners.",
          "It turns a stressful, stop-start day into a series of smooth arrivals.",
        ],
      },
      {
        id: "beyond-the-show",
        title: "Beyond the show",
        paragraphs: [
          "Many guests extend the trip along the coast: a dinner in Èze, a day in Cannes, or a quieter night away from the crowds. The same chauffeur carries you wherever the week leads, before the transfer back to the airport.",
          "It is the natural way to fold the show into a wider Riviera stay.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Monaco Yacht Show?",
        answer:
          "The 2026 Monaco Yacht Show takes place from Wednesday 23 to Saturday 26 September at Port Hercule.",
      },
      {
        question: "How do I get to the Monaco Yacht Show from Nice Airport?",
        answer:
          "By private chauffeur, around 30 to 40 minutes by road, or by helicopter to the Monaco heliport with a car waiting for the last stretch.",
      },
      {
        question: "Should I book transfers early for the show?",
        answer:
          "Yes. Show week runs the coast at full capacity, so booking chauffeurs and helicopters well ahead is essential to secure them.",
      },
      {
        question: "Can a chauffeur move me around during show week?",
        answer:
          "Yes. A driver familiar with the road closures drops you close to entrances and events and stays on call between your meetings and dinners.",
      },
    ],
    relatedSlugs: [
      "nice-airport-yacht-transfer",
      "getting-around-monaco",
    ],
    ctaTitle: "Transfers for the Monaco Yacht Show",
    ctaDescription:
      "Arrive calm through the crowds. A private chauffeur from Nice Airport to Port Hercule for the Monaco Yacht Show.",
    ctaHref: "/our-services/events/monaco-yacht-show",
    ctaLabel: "See Monaco Yacht Show transport",
  },
  {
    slug: "superyacht-crew-transfers",
    title: "Superyacht Crew Transfers",
    description:
      "Private chauffeur transfers for superyacht crew on the French Riviera: airport runs, crew changes and provisioning, on call day and night.",
    excerpt:
      "Airport runs, crew changes and provisioning: private chauffeur transfers for superyacht crew across the Riviera.",
    category: "Yacht Transfers",
    heroKicker: "Superyacht crew",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/superyacht-crew-transfers.webp",
    imageAlt:
      "A yacht crew in white uniforms with luggage beside a black Mercedes V-Class van on a marina quay",
    keywords: [
      "superyacht crew transfers",
      "yacht crew transport Riviera",
      "crew change chauffeur",
      "yacht provisioning transfer",
      "Antibes crew transfers",
    ],
    intro:
      "A superyacht in port generates a steady stream of movement ashore: crew joining and leaving, provisions to collect, guests to ferry to the airport. A dedicated chauffeur partner handles all of it on the yacht's schedule, discreetly and reliably, so the crew can focus on the boat. Here is how crew transfers work on the Riviera.",
    sections: [
      {
        id: "arrange-crew-transfers",
        title: "How do I arrange crew transfers for a yacht charter?",
        paragraphs: [
          `Send us the crew's flights and tell us how many people are coming, with how many bags, and which marina they are joining. We then confirm the right car for each rotation, such as a [V-Class for up to ${vehicles.find(v => v.id === "mercedes-v")!.passengers} people](/cars/class-v), and agree the price before you book.`,
          "On the day, we follow each flight and wait in arrivals with a name board. Then we drive the crew straight to the quay, whatever the hour. If you have regular rotations or provisioning runs, it is often easier to book a [crew driver by the hour](/our-services/yacht-transfers/crew-transportation).",
        ],
      },
      {
        id: "crew-changes",
        title: "Crew changes at any hour",
        paragraphs: [
          "Crew join and leave on flights that rarely keep office hours. A chauffeur service tracks those flights and handles airport and station runs at any time (early mornings, late nights, last-minute changes) with a name board waiting in arrivals.",
          "For the captain, it is one reliable point of contact instead of a scramble of taxis for every rotation.",
        ],
        bullets: [
          "Airport and station runs at any hour",
          "Flight tracking and name-board pickups",
          "Handles last-minute rotation changes",
          "One reliable contact for every crew move",
        ],
      },
      {
        id: "provisioning-and-errands",
        title: "Provisioning and errands",
        paragraphs: [
          "Stocking a yacht means runs to suppliers, markets and specialist shops, often with bulky loads. A spacious V-Class carries provisions and equipment discreetly between the town and the quay, saving the crew hours of logistics.",
          "It is the quiet, dependable support a busy interior and galley rely on through a charter.",
        ],
        bullets: [
          "V-Class for bulky provisions and equipment",
          "Runs to suppliers, markets and specialist shops",
          "Discreet transport between town and quay",
          "Frees the crew from ground logistics",
        ],
      },
      {
        id: "guest-movements",
        title: "Guest and VIP movements",
        paragraphs: [
          "Owners and charter guests come and go throughout a stay: to the airport and heliport, to dinners, to days ashore. The same trusted chauffeur handles these movements with the discretion and presentation expected at the top of the market.",
          "Consistency matters: familiar drivers, immaculate cars and absolute reliability, every time.",
        ],
      },
      {
        id: "why-a-dedicated-service",
        title: "Why a dedicated chauffeur partner",
        paragraphs: [
          "Running each transfer through one professional partner (with accounts, a single point of contact and coverage across Antibes, Cannes, Monaco and beyond) is far simpler than juggling taxis for a busy boat. It is the standard captains and management companies expect.",
          "From a single crew pickup to a full season's support, the service scales to the yacht.",
        ],
      },
    ],
    faq: [
      {
        question: "Can a chauffeur handle crew changes at night?",
        answer:
          "Yes. A dedicated service tracks flights and runs airport and station pickups at any hour, including early mornings, late nights and last-minute changes.",
      },
      {
        question: "Which vehicle is used for provisioning runs?",
        answer:
          "A spacious Mercedes V-Class, which carries bulky provisions and equipment discreetly between the town, suppliers and the quay.",
      },
      {
        question: "Can one service cover the whole Riviera?",
        answer:
          "Yes. A dedicated chauffeur partner covers Antibes, Cannes, Monaco and beyond, with accounts and a single point of contact for the yacht.",
      },
      {
        question: "Is the service discreet enough for owners and guests?",
        answer:
          "Yes. Familiar drivers, immaculate cars and absolute reliability meet the discretion and presentation expected at the top of the market.",
      },
    ],
    relatedSlugs: [
      "nice-airport-yacht-transfer",
    ],
    ctaTitle: "Chauffeur support for your crew",
    ctaDescription:
      "Crew changes, provisioning and guest runs: a dedicated chauffeur partner for superyachts across the Riviera.",
    ctaHref: "/our-services/yacht-transfers/crew-transportation",
    ctaLabel: "See crew transportation",
  },
  {
    slug: "cannes-yachting-festival-transfers",
    title: "Cannes Yachting Festival Transfers",
    description:
      "Private chauffeur transfers for the Cannes Yachting Festival each September. From Nice Airport to the Vieux Port and Port Canto, around the crowds.",
    excerpt:
      "Private chauffeur transfers for the Cannes Yachting Festival: from Nice Airport to the Vieux Port and Port Canto.",
    category: "Yacht Transfers",
    heroKicker: "Cannes Yachting Festival",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/cannes-yachting-festival-transfers.webp",
    imageAlt:
      "New yachts and crowds at the Cannes Yachting Festival in the Vieux Port with the Palais behind",
    keywords: [
      "Cannes Yachting Festival transfers",
      "Cannes boat show chauffeur",
      "Yachting Festival Cannes",
      "Nice airport to Cannes Yachting Festival",
      "Cannes September yacht show",
    ],
    intro:
      "Each September, Cannes stages the Yachting Festival, Europe's leading in-water boat show, spread across the Vieux Port and Port Pierre Canto. It shares the month with the Monaco Yacht Show, filling the coast with buyers and brokers. A private chauffeur is the smooth way to arrive and move between the quays. Here is how festival transfers work.",
    sections: [
      {
        id: "europes-leading-in-water-show",
        title: "Europe's leading in-water show",
        paragraphs: [
          "The Cannes Yachting Festival puts hundreds of boats in the water across two ports: new launches and brokerage yachts along the Vieux Port and the larger craft at Port Pierre Canto. For a few days each September, it is the centre of the European yachting calendar.",
          "Moving between the two ports and the town, on time and in comfort, is much of the logistics of attending.",
        ],
        bullets: [
          "Hundreds of boats across the Vieux Port and Port Canto",
          "Europe's leading in-water boat show",
          "Held each September in Cannes",
          "Shares the month with the Monaco Yacht Show",
        ],
      },
      {
        id: "arriving-from-nice-airport",
        title: "Arriving from Nice Airport",
        paragraphs: [
          "Cannes is around 30 minutes from Nice Airport by road on a clear run. A private chauffeur meets your flight and brings you to the port, from around €150 in an E-Class or €180 in a V-Class, with larger vehicles for groups and brokers travelling together.",
          "Because September brings both the Cannes and Monaco shows, the coast runs at capacity. Booking transfers well ahead is essential.",
        ],
        bullets: [
          "About 30 minutes from Nice Airport by road",
          "From €150 (E-Class) or €180 (V-Class)",
          "Larger vehicles for groups and brokers",
          "Book ahead: September is peak on the coast",
        ],
      },
      {
        id: "getting-around-during-the-festival",
        title: "Getting around during the festival",
        paragraphs: [
          "Festival week brings road closures around the Croisette and dense crowds through the town. A chauffeur who knows the diversions drops you as close to the ports and the Palais as access allows, and stays on call between viewings, meetings and dinners.",
          "It keeps a packed schedule of appointments across two ports running smoothly.",
        ],
      },
      {
        id: "the-september-double",
        title: "The September double",
        paragraphs: [
          "With the Monaco Yacht Show in the same month, many visitors take in both. The same chauffeur carries you between Cannes and Monaco and on to the airport, turning two shows into one seamless trip.",
          "It is the easiest way to work the whole September circuit along the coast.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Cannes Yachting Festival?",
        answer:
          "It is held each September across the Vieux Port and Port Pierre Canto. The official 2027 dates have not yet been published.",
      },
      {
        question: "How do I get to the Cannes Yachting Festival from Nice Airport?",
        answer:
          "By private chauffeur, around 30 minutes by road, from around €150 in an E-Class or €180 in a V-Class, met directly at your flight.",
      },
      {
        question: "Should I book festival transfers early?",
        answer:
          "Yes. September brings both the Cannes and Monaco shows, running the coast at capacity, so booking chauffeurs well ahead is essential.",
      },
      {
        question: "Can one chauffeur cover both Cannes and Monaco shows?",
        answer:
          "Yes. The same driver can carry you between Cannes, Monaco and the airport, turning the two September shows into one seamless trip.",
      },
    ],
    relatedSlugs: [
      "cannes-vieux-port-yacht-transfer",
      "monaco-yacht-show-transfers",
      "best-things-to-do-in-cannes",
    ],
    ctaTitle: "Transfers for the Cannes Yachting Festival",
    ctaDescription:
      "Arrive calm and move between the quays: a private chauffeur from Nice Airport for the Cannes Yachting Festival.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "private-jet-to-yacht-transfer",
    title: "Private Jet to Yacht Transfers",
    description:
      "Seamless private chauffeur transfers from the Nice business aviation terminal to your yacht: met on arrival, straight to the quay.",
    excerpt:
      "From the private jet terminal at Nice to your yacht: a seamless chauffeur transfer, met on arrival and driven to the quay.",
    category: "Yacht Transfers",
    heroKicker: "Private jet to yacht",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/private-jet-to-yacht-transfer.webp",
    imageAlt:
      "A private jet on the tarmac at Nice with a black luxury sedan and chauffeur waiting beside it",
    keywords: [
      "private jet to yacht transfer",
      "Nice business aviation chauffeur",
      "private jet terminal Nice",
      "jet to yacht Riviera",
      "VIP airport transfer Nice",
    ],
    intro:
      "Nice is one of Europe's busiest airports for private aviation, and many who land there are heading straight to a yacht. Its business aviation terminal, set apart from the main halls, makes the handover swift. And a chauffeur waiting there turns jet and yacht into a single, seamless journey. Here is how a private jet to yacht transfer works.",
    sections: [
      {
        id: "europes-private-jet-gateway",
        title: "Europe's private-jet gateway",
        paragraphs: [
          "Nice Côte d'Azur handles one of the heaviest private-jet flows in Europe, with its own business aviation terminal away from the commercial crowds. Owners and charter guests arrive here for the marinas of the coast, from [Antibes](/blog/antibes-juan-les-pins-guide) and Cannes to Monaco.",
          "It is the front door to the Riviera for those who travel by private jet.",
        ],
        bullets: [
          "One of Europe's busiest private-jet airports",
          "A dedicated business aviation terminal",
          "Set apart from the commercial halls",
          "The gateway to the coast's marinas",
        ],
      },
      {
        id: "met-on-arrival",
        title: "Met on arrival",
        paragraphs: [
          "A chauffeur meets you at the business aviation terminal as you step off the jet, takes the luggage and has the car waiting. No walk through a main terminal, no queues, no wait. The handover from aircraft to car is measured in minutes.",
          "For groups and crew arriving with the guests, a spacious [V-Class](/cars/class-v) keeps everyone and everything together.",
        ],
        bullets: [
          "Chauffeur waiting at the business aviation terminal",
          "Luggage handled, car ready on arrival",
          "No main-terminal queues or crowds",
          "V-Class for guests and crew together",
        ],
      },
      {
        id: "jet-to-yacht-in-one-move",
        title: "Jet to yacht in one move",
        paragraphs: [
          "From the terminal, the chauffeur drives directly to the marina ([Port Vauban](/our-services/yacht-transfers/antibes) in Antibes, the ports of Cannes, or Monaco's Port Hercule), delivering you to the quay and your waiting tender or gangway. The whole chain from jet to yacht is handled by one driver.",
          "It is the discreet, unbroken arrival expected at the top of the market.",
        ],
      },
      {
        id: "the-full-service",
        title: "The full service",
        paragraphs: [
          "The same care extends to the departure leg, to crew arriving on separate flights, and to the helicopter transfer for those continuing to Monaco by air. One partner coordinates the ground side of the whole trip.",
          "From a single jet arrival to a full charter's movements, the service scales to the yacht.",
        ],
      },
    ],
    faq: [
      {
        question: "Where does the chauffeur meet a private jet at Nice?",
        answer:
          "At the business aviation terminal, set apart from the main halls, so you step off the jet and into a waiting car within minutes.",
      },
      {
        question: "Can guests and crew travel together from the jet?",
        answer:
          "Yes. A spacious Mercedes V-Class keeps guests, crew and luggage together, or several vehicles run in convoy for larger parties.",
      },
      {
        question: "Which marinas can a jet-to-yacht transfer reach?",
        answer:
          "All of them: Port Vauban in Antibes, the ports of Cannes, Monaco's Port Hercule and beyond, delivered directly to the quay.",
      },
      {
        question: "Can the same service handle the return to the jet?",
        answer:
          "Yes. One partner coordinates arrival, departure, crew flights and even the Monaco helicopter, handling the ground side of the whole trip.",
      },
    ],
    relatedSlugs: [
      "nice-airport-yacht-transfer",
      "superyacht-crew-transfers",
      "airport-meet-and-greet-explained",
    ],
    ctaTitle: "From your jet to your yacht",
    ctaDescription:
      "Met at the business aviation terminal, driven straight to the quay. A seamless private jet to yacht transfer.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "riviera-marinas-guide",
    title: "Guide to the French Riviera Marinas",
    description:
      "A guide to the main marinas of the French Riviera (Antibes, Cannes, Monaco, Golfe-Juan and Saint-Tropez) and how to reach each by chauffeur.",
    excerpt:
      "The main marinas of the French Riviera, from Antibes to Saint-Tropez. And how to reach each by private chauffeur.",
    category: "Yacht Transfers",
    heroKicker: "Riviera marinas",
    readTime: "8 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/riviera-marinas-guide.webp",
    imageAlt:
      "An aerial view of a French Riviera marina full of white superyachts along the quays",
    keywords: [
      "French Riviera marinas",
      "Riviera yacht ports",
      "best marinas Cote d'Azur",
      "Riviera marina guide",
      "yacht ports French Riviera",
    ],
    intro:
      "The French Riviera holds the densest run of yacht harbours anywhere: from the largest marina in Europe to a legendary village quay, all within an hour or two of Nice Airport. Each has its own character, size and pace. This guide runs through the main marinas of the coast and how a private chauffeur links them to the airport and to one another.",
    sections: [
      {
        id: "antibes-and-golfe-juan",
        title: "Antibes and Golfe-Juan",
        paragraphs: [
          "Antibes is the yachting capital. Its Port Vauban is the largest marina in Europe, and its Quai des Milliardaires draws the very biggest superyachts, all beside the old town and Fort Carré. Just west, Golfe-Juan and its Port Camille Rayon offer sizeable berths in a calmer, more local bay.",
          "Together they anchor the central coast, both around 25 minutes from Nice Airport.",
        ],
        bullets: [
          "Port Vauban: the largest marina in Europe",
          "Quai des Milliardaires for the biggest yachts",
          "Golfe-Juan: a quieter, sheltered alternative",
          "Both about 25 minutes from the airport",
        ],
      },
      {
        id: "cannes-and-mandelieu",
        title: "Cannes and the west",
        paragraphs: [
          "Cannes puts yachts at the heart of the glamour: the Vieux Port below Le Suquet and Port Pierre Canto for larger craft, moments from the Croisette. Its September Yachting Festival is Europe's leading in-water show. Further west, the marinas of Mandelieu-La Napoule sit quieter beneath the red Esterel hills.",
          "The Cannes ports are around 30 minutes from the airport, Mandelieu a little more.",
        ],
        bullets: [
          "Cannes Vieux Port and Port Pierre Canto",
          "Home of the Cannes Yachting Festival",
          "Mandelieu-La Napoule quieter to the west",
          "Around 30 minutes from Nice Airport",
        ],
      },
      {
        id: "monaco-and-the-east",
        title: "Monaco and the east",
        paragraphs: [
          "East of Nice, Monaco's Port Hercule is the coast's grand stage: deep water, the Grand Prix circuit and the September Yacht Show. Between Nice and Monaco lie the deep anchorage of Villefranche, where yachts lie at anchor and tender ashore, and the exclusive peninsula of Cap-Ferrat.",
          "Monaco is around 30 to 40 minutes from the airport; Villefranche and Cap-Ferrat are closer still.",
        ],
        bullets: [
          "Monaco Port Hercule: deep-water and events",
          "Villefranche: a deep natural anchorage",
          "Cap-Ferrat: the most exclusive peninsula",
          "All within easy reach to the east of Nice",
        ],
      },
      {
        id: "saint-tropez-and-the-west",
        title: "Saint-Tropez",
        paragraphs: [
          "Furthest west, the old port of Saint-Tropez is yachting's most famous quay, where superyachts moor stern-to against the cafés. It is also the hardest to reach: around an hour and a half by road at the end of its peninsula, or by boat shuttle across the gulf.",
          "It rewards the journey with a setting no other marina can match.",
        ],
      },
      {
        id: "reaching-the-marinas",
        title: "Reaching the marinas by chauffeur",
        paragraphs: [
          "Every marina on the coast is reachable from Nice Airport, and a private chauffeur is the smoothest link: met on arrival, luggage handled, delivered to the quay or tender. Prices follow the distance: from around €120 to Antibes, €150 to Cannes or Monaco, and €400 to Saint-Tropez.",
          "The same driver ties the marinas to one another and to days ashore, whichever port your yacht calls home.",
        ],
        bullets: [
          "Antibes and Golfe-Juan: from €120–130",
          "Cannes and Monaco: from €150",
          "Saint-Tropez: from €400",
          "One chauffeur for airport, quays and days ashore",
        ],
      },
    ],
    faq: [
      {
        question: "Which is the largest marina on the French Riviera?",
        answer:
          "Port Vauban in Antibes is the largest marina in Europe, and its Quai des Milliardaires hosts the biggest superyachts on the coast.",
      },
      {
        question: "Which marina is closest to Nice Airport?",
        answer:
          "The eastern anchorages of Villefranche and Cap-Ferrat are closest, around 20 to 25 minutes, with Antibes and Golfe-Juan close behind.",
      },
      {
        question: "How do I reach the Riviera marinas?",
        answer:
          "Every marina is reachable from Nice Airport by private chauffeur, from around €120 to Antibes up to €400 for Saint-Tropez.",
      },
      {
        question: "Which marina is best for a superyacht?",
        answer:
          "Antibes Port Vauban and Monaco Port Hercule take the largest yachts, with deep water and prime positions, while Saint-Tropez offers the setting.",
      },
    ],
    relatedSlugs: [
      "cannes-vieux-port-yacht-transfer",
    ],
    ctaTitle: "Reach any Riviera marina",
    ctaDescription:
      "From Antibes to Saint-Tropez: a private chauffeur linking every marina on the coast to the airport and beyond.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
  {
    slug: "helicopter-yacht-transfer",
    title: "Helicopter and Yacht Transfers",
    description:
      "Combine the Nice–Monaco helicopter with a private chauffeur to reach your yacht. The fastest, most scenic transfer on the French Riviera.",
    excerpt:
      "The Nice–Monaco helicopter paired with a private chauffeur: the fastest, most scenic way to reach your yacht.",
    category: "Yacht Transfers",
    heroKicker: "Helicopter and yacht",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/helicopter-yacht-transfer.webp",
    imageAlt:
      "A helicopter on a helipad above the Riviera coast with a black luxury sedan waiting beside it",
    keywords: [
      "helicopter yacht transfer",
      "Nice Monaco helicopter",
      "helicopter to yacht Riviera",
      "Monaco heliport transfer",
      "yacht helicopter transfer",
    ],
    intro:
      "When the coast is busy or the schedule is tight, the fastest way to a yacht is by air. The [Nice](/blog/getting-around-nice)–Monaco helicopter covers in minutes what the road does in the better part of an hour, and paired with a chauffeur at each end it becomes a seamless, spectacular transfer. Here is how a helicopter and yacht transfer works.",
    sections: [
      {
        id: "arrange-helicopter-yacht",
        title: "How do I arrange a helicopter transfer from Nice to a yacht in Monaco?",
        paragraphs: [
          "Just tell us your flight, where your yacht is berthed and how many people and bags are travelling. We then plan the drives around the helicopter. One driver takes you from your terminal to the helipad, and a second car meets you at the Monaco heliport and takes you to the quay.",
          `The flight takes about seven minutes, and the helicopter operator sets its own price. If you would rather stay on the road, a [private transfer to Port Hercule](/our-services/yacht-transfers/monaco) takes 30 to 40 minutes from Nice Airport and starts at €${startingPrices.transfer("monaco")}.`,
        ],
      },
      {
        id: "the-fastest-link",
        title: "The fastest link on the coast",
        paragraphs: [
          "The helicopter between [Nice Airport](/our-services/transfers/nice-airport-transfer) and Monaco takes roughly seven minutes, against 30 to 40 by road (far longer in summer or event traffic). For anyone reaching a yacht in [Monaco](/our-services/hourly-chauffeur/monaco) or the eastern coast, it turns the slowest leg into the quickest.",
          "The flight itself, low over the corniches and the sea, is one of the Riviera's great arrivals.",
        ],
        bullets: [
          "[Nice](/blog/getting-around-nice)–Monaco by air in around seven minutes",
          "Against 30–40 minutes, or more, by road",
          "Skips summer and event-week traffic",
          "A spectacular low flight along the coast",
        ],
      },
      {
        id: "car-heli-car",
        title: "Car, helicopter, car",
        paragraphs: [
          "A chauffeur meets your flight at Nice, delivers you to the heliport, and a second car is waiting at the Monaco heliport to run you down to the quay and your yacht. The whole chain is arranged as one booking, with the timings aligned so nothing is left waiting.",
          "It is the same seamless handling as a road transfer, simply with the fastest leg flown.",
        ],
        bullets: [
          "Chauffeur from the flight to the Nice heliport",
          "Helicopter across to [Monaco](/blog/monaco-in-one-day)",
          "Second car from the heliport to the quay",
          "One booking, timings aligned end to end",
        ],
      },
      {
        id: "when-it-makes-sense",
        title: "When it makes sense",
        paragraphs: [
          "The helicopter earns its place when the road would cost real time (Grand Prix week, the [Monaco Yacht Show](/our-services/events/monaco-yacht-show), peak-summer congestion) or when a schedule simply cannot slip. It also carries a certain wow factor for guests arriving to a charter.",
          "For a yacht based in or near Monaco, it is often the most sensible arrival of all.",
        ],
      },
      {
        id: "beyond-monaco",
        title: "Beyond the Monaco route",
        paragraphs: [
          "Helicopters also reach further afield (to [Saint-Tropez](/our-services/transfers/saint-tropez-transfer), Cannes and private helipads) when the road would take hours. A chauffeur handles the ground legs at each end, whatever the route.",
          "Wherever the yacht lies, the air-and-road combination keeps the journey short.",
        ],
      },
    ],
    faq: [
      {
        question: "How long is the Nice to Monaco helicopter?",
        answer:
          "Around seven minutes in the air, compared with 30 to 40 minutes by road, or considerably more in summer and event-week traffic.",
      },
      {
        question: "How does a helicopter yacht transfer work?",
        answer:
          "A chauffeur runs you to the Nice heliport, the helicopter crosses to Monaco, and a second car takes you from the heliport to the quay.",
      },
      {
        question: "When is a helicopter transfer worth it?",
        answer:
          "When the road would cost real time, as it does during the Grand Prix, the Yacht Show or peak summer, or when a tight schedule cannot slip.",
      },
      {
        question: "Can a helicopter reach yachts beyond Monaco?",
        answer:
          "Yes. Helicopters serve Saint-Tropez, Cannes and private helipads, with a chauffeur handling the ground legs at each end.",
      },
    ],
    relatedSlugs: [
      "private-jet-to-yacht-transfer",
      "nice-airport-to-monaco-heliport",
    ],
    ctaTitle: "The fastest way to your yacht",
    ctaDescription:
      "Helicopter across the traffic, chauffeur at each end. The quickest, most scenic transfer to your yacht.",
    ctaHref: "/our-services/transfers",
    ctaLabel: "See transfer options",
  },
];
