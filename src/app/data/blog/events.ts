import type { BlogPost } from "./types";
import { NICE_AIRPORT, carPrice, fourCars, whyKokolimo } from "./shared";

// Cluster D — Luxury event transportation (Monaco GP, Cannes Film Festival,
// carnivals and festivals across the Riviera).
export const eventPosts: BlogPost[] = [
  {
    slug: "monaco-grand-prix-chauffeur",
    title: "Monaco Grand Prix Chauffeur Guide",
    description:
      "How to attend the Monaco Grand Prix with a private chauffeur (around the road closures, grandstands and crowds of race week).",
    excerpt:
      "Attending the Monaco Grand Prix: arriving, road closures and getting around race week with a private chauffeur.",
    category: "Events",
    heroKicker: "Monaco Grand Prix",
    readTime: "7 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/monaco-grand-prix-chauffeur.webp",
    imageAlt:
      "A racing car on the Monaco street circuit along Port Hercule with grandstands and yachts",
    keywords: [
      "Monaco Grand Prix chauffeur",
      "Monaco GP transport",
      "Monaco Grand Prix transfers",
      "attending Monaco Grand Prix",
      "Monaco F1 chauffeur",
    ],
    intro:
      "The Monaco Grand Prix is the jewel of the Formula 1 calendar: the 2027 edition runs from 4 to 6 June on the streets of [Monte-Carlo](/blog/monaco-in-one-day), around Port Hercule and up through Casino Square. For that week the principality is at bursting point and its roads all but close, which makes a private chauffeur the only relaxed way to move. Here is how to attend the Monaco Grand Prix.",
    sections: [
      {
        id: "the-jewel-of-formula-one",
        title: "The jewel of Formula 1",
        paragraphs: [
          "Raced through Monaco's streets since 1929, the Grand Prix is unlike any other round: barriers inches from the harbour, superyachts moored feet from the track, and the whole principality turned into a grandstand. In 2027, the race weekend runs from Friday 4 to Sunday 6 June, with the Grand Prix on Sunday.",
          "It is as much a society occasion as a sporting one, and demand for every seat, terrace and berth is intense.",
        ],
        bullets: [
          "A street circuit raced since 1929",
          "Superyachts and grandstands around the harbour",
          "Practice, qualifying and race across the weekend",
          "2027 race weekend: 4–6 June",
        ],
      },
      {
        id: "arriving-for-the-grand-prix",
        title: "Arriving for the Grand Prix",
        paragraphs: [
          "Most spectators arrive through [Nice Airport](/our-services/transfers/nice-airport-transfer), around 30 to 40 minutes from [Monaco](/our-services/hourly-chauffeur/monaco) by road. Considerably longer in race-week traffic. A private chauffeur meets your flight and brings you toward the principality, while those short on time take the helicopter to the Monaco heliport with a car waiting.",
          "Because the whole coast runs at capacity that week, booking transfers and hotels far ahead is essential.",
        ],
        bullets: [
          "About 30–40 minutes from Nice Airport by road",
          "Helicopter option to the Monaco heliport",
          "Book transfers and hotels well in advance",
          "The coast is at full capacity for race week",
        ],
      },
      {
        id: "road-closures-and-getting-around",
        title: "Road closures and getting around",
        paragraphs: [
          "Once the circuit is set, central Monaco effectively closes to traffic, and moving between the Casino, the harbour and the grandstands on foot through dense crowds is slow. A chauffeur who knows the diversions drops you as close to your entrance as access allows and stays on call between sessions and dinners.",
          "It keeps a packed race weekend flowing, rather than lost in gridlock and crowds.",
        ],
      },
      {
        id: "yachts-and-grandstands",
        title: "Yachts, terraces and grandstands",
        paragraphs: [
          "The most coveted views are from the yachts moored in [Port Hercule](/our-services/yacht-transfers/monaco) and the terraces overlooking the track, along with the grandstands ringing the circuit. A chauffeur links your hotel, the harbour and your seats, and coordinates with a yacht's crew where the day is spent aboard.",
          "However you watch the race, the ground logistics are handled while you enjoy it.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Monaco Grand Prix?",
        answer:
          "The 2027 Monaco Grand Prix takes place from 4 to 6 June, with the race on Sunday 6 June, on the streets of Monte-Carlo.",
      },
      {
        question: "How do I get to the Monaco Grand Prix?",
        answer:
          "By private chauffeur from Nice Airport, around 30 to 40 minutes by road, or by helicopter to the Monaco heliport with a car waiting.",
      },
      {
        question: "Can you drive in Monaco during the Grand Prix?",
        answer:
          "Central Monaco largely closes for the circuit. A chauffeur who knows the diversions drops you as close to your entrance as access allows.",
      },
      {
        question: "Should I book Grand Prix transfers early?",
        answer:
          "Yes. Race week runs the whole coast at capacity, so booking chauffeurs, helicopters and hotels far in advance is essential.",
      },
    ],
    relatedSlugs: [
      "monaco-in-one-day",
      "getting-around-monaco",
    ],
    ctaTitle: "A chauffeur for the Monaco Grand Prix",
    ctaDescription:
      "Move through race week in comfort: a private chauffeur on call for the Monaco Grand Prix, around the closures and crowds.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "cannes-film-festival-chauffeur",
    title: "Cannes Film Festival Chauffeur Guide",
    description:
      "How to attend the Cannes Film Festival with a private chauffeur: the red carpet, the Croisette, road closures and black-tie evenings in May.",
    excerpt:
      "Attending the Cannes Film Festival: the red carpet, the Croisette and black-tie evenings with a chauffeur.",
    category: "Events",
    heroKicker: "Cannes Film Festival",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/cannes-film-festival-chauffeur.webp",
    imageAlt:
      "The red carpet and illuminated Palais des Festivals staircase in Cannes at dusk with crowds",
    keywords: [
      "Cannes Film Festival chauffeur",
      "Cannes Festival transport",
      "Cannes red carpet transfer",
      "attending Cannes Film Festival",
      "Cannes Festival car service",
    ],
    intro:
      "From 11 to 22 May 2027, the 80th [Cannes Film Festival](/our-services/events/cannes-film-festival) turns the Croisette into the centre of the film world: red-carpet premieres at the Palais, parties along the seafront and black-tie evenings that run late. Arriving in style, and moving through the crowds and closures, is where a [private chauffeur](/our-services/hourly-chauffeur) comes in. Here is how to attend the Cannes Film Festival.",
    sections: [
      {
        id: "the-centre-of-cinema",
        title: "The centre of cinema",
        paragraphs: [
          "The festival centres on the Palais des Festivals and its famous red-carpeted staircase, the Montée des Marches, where stars arrive each evening for the premieres. Around it, the Croisette fills with screenings and parties, and the grand hotels such as the [Carlton](/blog/carlton-cannes-transfer) and the Martinez are where much of it happens.",
          "It is glamorous, crowded and tightly scheduled; the 2027 edition runs from 11 to 22 May.",
        ],
        bullets: [
          "Centred on the Palais des Festivals",
          "The Montée des Marches red-carpet staircase",
          "Premieres, parties and the grand hotels",
          "2027 dates: 11–22 May",
        ],
      },
      {
        id: "arriving-at-the-palais",
        title: "Arriving at the Palais",
        paragraphs: [
          "For the red carpet and the galas, the arrival matters. A chauffeur delivers you to the Palais entrances and the hotel doors in black-tie style, timed to the evening's schedule, and is waiting when the screening or party ends.",
          "It is the difference between arriving composed at the foot of the steps and battling the crowds on foot.",
        ],
        bullets: [
          "Delivered to the Palais and hotel entrances",
          "Timed to premieres and galas",
          "Waiting when the evening ends",
          "The composed, black-tie arrival",
        ],
      },
      {
        id: "the-croisette-during-the-festival",
        title: "The Croisette during the festival",
        paragraphs: [
          "Festival fortnight brings heavy road closures around the Croisette and dense crowds through the town, straining normal transport. A chauffeur who knows the diversions keeps you moving between screenings, meetings, lunches and dinners, on call throughout the day and late into the night.",
          "It turns a packed festival schedule into a series of smooth, on-time arrivals.",
        ],
      },
      {
        id: "beyond-the-screenings",
        title: "Beyond the screenings",
        paragraphs: [
          "Much of [Cannes](/blog/best-things-to-do-in-cannes) happens away from the Palais: villa parties in the hills, events aboard the yachts in the bay, and the legendary galas out on Cap d'Antibes. A chauffeur links them all, carrying guests between the town, the port and the Cap through the night.",
          "Wherever the invitations lead, the driving is handled.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Cannes Film Festival?",
        answer:
          "The 80th Festival de Cannes takes place from 11 to 22 May 2027, centred on the Palais des Festivals and its red-carpeted Montée des Marches.",
      },
      {
        question: "How do I arrive at the Cannes red carpet?",
        answer:
          "A private chauffeur delivers you to the Palais entrances in black-tie style, timed to the evening, and waits until the screening or gala ends.",
      },
      {
        question: "Is a chauffeur useful during the festival?",
        answer:
          "Yes. With heavy road closures and crowds, a driver keeps you moving between screenings, meetings and parties, on call day and night.",
      },
      {
        question: "How far is Cannes from Nice Airport for the festival?",
        answer:
          "Around 30 minutes by road on a clear run, a little longer during the festival, met directly at your flight by a chauffeur.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-cannes",
      "cannes-vieux-port-yacht-transfer",
      "nice-airport-to-cannes",
    ],
    ctaTitle: "A chauffeur for the Cannes Film Festival",
    ctaDescription:
      "Arrive in black-tie style and move through the crowds with a private chauffeur on call for the Cannes Film Festival.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "nice-carnival-guide",
    title: "Nice Carnival Visitor Guide",
    description:
      "A visitor guide to the Nice Carnival: the flower battles, illuminated parades and dates each February, and the easy way to get there and back.",
    excerpt:
      "The Nice Carnival: flower battles, illuminated parades and how to enjoy the February highlight with ease.",
    category: "Events",
    heroKicker: "Nice Carnival",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/nice-carnival-guide.webp",
    imageAlt:
      "Giant illuminated carnival floats on Place Masséna in Nice at night during the Nice Carnival",
    keywords: [
      "Nice Carnival",
      "Carnaval de Nice",
      "Nice Carnival guide",
      "flower battle Nice",
      "Nice February carnival",
    ],
    intro:
      "Each February, the Nice Carnival fills the city with colour. Its giant floats, flower battles and illuminated night parades make it one of the world's great carnivals. It is the highlight of the Riviera's winter, and easy to enjoy with a little planning. Here is a visitor's guide to the Nice Carnival.",
    sections: [
      {
        id: "one-of-the-worlds-great-carnivals",
        title: "One of the world's great carnivals",
        paragraphs: [
          "Held over roughly two weeks each February, the Nice Carnival centres on Place Masséna, where towering papier-mâché floats parade around a yearly theme led by the Carnival King. It is a tradition stretching back generations and among the largest carnivals anywhere.",
          "By day and by night, the city gives itself over to the spectacle.",
        ],
        bullets: [
          "Held over about two weeks each February",
          "Centred on Place Masséna",
          "Giant papier-mâché floats and a yearly theme",
          "One of the biggest carnivals in the world",
        ],
      },
      {
        id: "flower-battles-and-parades",
        title: "Flower battles and parades",
        paragraphs: [
          "The carnival has two signatures. The batailles de fleurs (flower battles) see performers on flower-decked floats throw fresh blooms into the crowd by day, while the corso illuminates the floats for spectacular night parades.",
          "Between them they fill the programme, with several parades across the two weeks.",
        ],
        bullets: [
          "Flower battles with fresh blooms by day",
          "Illuminated float parades by night",
          "Several parades across the two weeks",
          "Seating and standing areas around Masséna",
        ],
      },
      {
        id: "planning-your-visit",
        title: "Planning your visit",
        paragraphs: [
          "Parades run both afternoons and evenings, with ticketed grandstand seating and standing areas. February is mild but cool after dark, so an evening parade rewards warm clothes. And it pairs naturally with the wider pleasures of the Riviera in winter.",
          "Booking seats ahead is wise for the busiest weekend parades.",
        ],
      },
      {
        id: "getting-there-and-back",
        title: "Getting there and back",
        paragraphs: [
          "Carnival nights bring closures and crowds around Place Masséna, and the tram and taxis are stretched afterward. A private chauffeur drops you near the entrance and is waiting when the parade ends, so a late finish is no trouble.",
          "It is the easiest way to enjoy an evening parade without the scramble home.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Nice Carnival?",
        answer:
          "It is held over roughly two weeks each February. The official 2027 dates have not yet been published; the parades remain centred on Place Masséna.",
      },
      {
        question: "What are the flower battles?",
        answer:
          "The batailles de fleurs: performers on flower-decked floats throwing fresh blooms into the crowd, a signature of the Nice Carnival.",
      },
      {
        question: "Do you need tickets for the Nice Carnival?",
        answer:
          "Grandstand seating is ticketed, with standing areas too; booking ahead is wise for the busiest weekend parades.",
      },
      {
        question: "How do I get to and from the carnival?",
        answer:
          "A private chauffeur drops you near the entrance and waits for the parade to end, avoiding the stretched trams and taxis afterward.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-nice",
      "french-riviera-in-winter",
      "getting-around-nice",
    ],
    ctaTitle: "Enjoy the Nice Carnival with ease",
    ctaDescription:
      "A private chauffeur for the flower battles and night parades of the Nice Carnival: dropped at the parade and collected after.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "menton-lemon-festival-guide",
    title: "Menton Lemon Festival Guide",
    description:
      "A guide to the Menton Lemon Festival: the giant citrus sculptures, garden displays and parades of the Fête du Citron each February and March.",
    excerpt:
      "The Menton Lemon Festival: giant citrus sculptures, garden displays and parades each February and March.",
    category: "Events",
    heroKicker: "Menton Lemon Festival",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/menton-lemon-festival-guide.webp",
    imageAlt:
      "Giant sculptures made of lemons and oranges at the Menton Lemon Festival in the Jardins Biovès",
    keywords: [
      "Menton Lemon Festival",
      "Fete du Citron",
      "Menton citrus festival",
      "Menton February festival",
      "Lemon Festival guide",
    ],
    intro:
      "Only Menton, warmest of the Riviera towns, could stage a festival built from fruit. Each late winter its Fête du Citron fills the Jardins Biovès with enormous sculptures made from tons of lemons and oranges, themed anew every year. Here is a guide to the Menton Lemon Festival.",
    sections: [
      {
        id: "a-festival-built-from-citrus",
        title: "A festival built from citrus",
        paragraphs: [
          "In the Jardins Biovès, teams build vast structures (animals, monuments, whole scenes) entirely from bright lemons and oranges, using well over a hundred tons of fruit around a different theme each year. Running since the 1930s, it is unlike any other festival on the coast.",
          "The sight of these golden sculptures against Menton's palms and pastel facades is genuinely extraordinary.",
        ],
        bullets: [
          "Giant sculptures built from lemons and oranges",
          "Staged in the Jardins Biovès",
          "Over a hundred tons of citrus, themed yearly",
          "A tradition since the 1930s",
        ],
      },
      {
        id: "gardens-parades-and-displays",
        title: "Gardens, parades and displays",
        paragraphs: [
          "Beyond the garden sculptures, the festival brings the Corso des Fruits d'Or (golden-fruit parades of floats through the town) and evening garden illuminations that light the displays after dark. Together they run across several weeks.",
          "It is worth timing a visit around a parade or an illuminated evening for the fullest experience.",
        ],
        bullets: [
          "Golden-fruit float parades through the town",
          "Evening garden illuminations",
          "Sculpture displays throughout",
          "Programme spread across several weeks",
        ],
      },
      {
        id: "planning-your-visit",
        title: "Planning your visit",
        paragraphs: [
          "The 2027 Fête du Citron runs from 13 to 28 February under the theme Douce France. It makes an ideal day trip, easily combined with Menton's Italianate old town and famous gardens, and with the wider quiet pleasures of the Riviera in winter.",
          "Weekends and parade days are busiest, so an early start rewards.",
        ],
      },
      {
        id: "getting-to-menton",
        title: "Getting to Menton",
        paragraphs: [
          "Menton sits at the far eastern end of the coast, by the Italian border (around 40 minutes from Nice Airport and half an hour beyond Monaco). Parking is tight on festival days, so a private chauffeur that drops you in the centre and collects you later is by far the easiest approach.",
          "It leaves you free to wander the sculptures, the parades and the old town without a thought for the car.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Menton Lemon Festival?",
        answer:
          "The 2027 Fête du Citron runs from 13 to 28 February, with sculpture displays, golden-fruit parades and evening illuminations.",
      },
      {
        question: "What is the Fête du Citron?",
        answer:
          "Menton's Lemon Festival: enormous sculptures built from tons of lemons and oranges in the Jardins Biovès, themed anew each year.",
      },
      {
        question: "Is the Menton Lemon Festival worth a day trip?",
        answer:
          "Yes. It combines easily with Menton's Italianate old town and gardens, making an ideal winter day out on the eastern Riviera.",
      },
      {
        question: "How do I get to the Menton Lemon Festival?",
        answer:
          "Menton is around 40 minutes from Nice Airport; with tight festival parking, a chauffeur that drops you in the centre is easiest.",
      },
    ],
    relatedSlugs: [
      "french-riviera-in-winter",
      "best-things-to-do-in-nice",
    ],
    ctaTitle: "Visit the Menton Lemon Festival",
    ctaDescription:
      "A private chauffeur for the sculptures and parades of the Fête du Citron: dropped in the centre, collected after.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "monte-carlo-masters-tennis",
    title: "Rolex Monte-Carlo Masters 2027 Guide",
    description:
      "A guide to the Rolex Monte-Carlo Masters tennis (the clay-court spectacle each April by the sea) and the easy way to reach the club.",
    excerpt:
      "The Monte-Carlo Masters: top clay-court tennis by the sea each April, and the easy way to reach the club.",
    category: "Events",
    heroKicker: "Rolex Monte-Carlo Masters",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/monte-carlo-masters-tennis.webp",
    imageAlt:
      "A red clay tennis court at a seaside club on the Riviera with stands and the Mediterranean behind",
    keywords: [
      "Monte-Carlo Masters",
      "Rolex Monte-Carlo Masters",
      "Monaco tennis tournament",
      "Monte-Carlo Masters transport",
      "Monaco tennis chauffeur",
    ],
    intro:
      "From 3 to 11 April 2027, the Rolex Monte-Carlo Masters brings the best of men's clay-court tennis to one of the sport's most beautiful settings, a club terraced above the sea on the edge of Monaco. It is a glamorous spring fixture, and reaching the cliffside courts is easiest with a chauffeur.",
    sections: [
      {
        id: "clay-tennis-by-the-sea",
        title: "Clay tennis by the sea",
        paragraphs: [
          "A Masters 1000 event on the spring clay swing, the tournament is played at the Monte-Carlo Country Club, set on terraces that drop toward the Mediterranean just over the border from Monaco. The world's leading players compete with the deep blue sea as a backdrop, a setting no other tournament can match.",
          "The 2027 tournament runs from qualifying on 3 April to the finals on 11 April, making it as much a Riviera occasion as a sporting one.",
        ],
        bullets: [
          "A prestigious clay-court Masters event",
          "Played at the Monte-Carlo Country Club",
          "Terraced above the sea by Monaco",
          "2027 dates: 3–11 April",
        ],
      },
      {
        id: "reaching-the-country-club",
        title: "Reaching the Country Club",
        paragraphs: [
          "The club sits on a cliffside spot with limited parking, reached by a winding coastal road just east of Monaco. A private chauffeur drops you at the gate and collects you after the last match, sparing the parking scramble on the narrow approach.",
          "From Nice Airport it is around 30 to 40 minutes, and from a Monaco hotel only a few minutes more.",
        ],
        bullets: [
          "A cliffside club with limited parking",
          "Chauffeur drop at the gate, collection after",
          "About 30–40 minutes from Nice Airport",
          "Minutes from the Monaco hotels",
        ],
      },
      {
        id: "planning-your-day",
        title: "Planning your day",
        paragraphs: [
          "April on the coast is mild and bright, ideal for a day courtside, with day and sometimes evening sessions across the week. It pairs naturally with a stay in Monaco and a day exploring the nearby towns of the eastern Riviera.",
          "Booking seats for the finals weekend well ahead is wise, as demand is high.",
        ],
      },
      {
        id: "getting-around",
        title: "Getting around",
        paragraphs: [
          "With the club, the hotels and dinner in different places, a chauffeur on call ties the day together: courtside by day, a Monaco restaurant by night, all without parking or timetables.",
          "It is the relaxed way to enjoy a marquee tennis week on the Riviera.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Monte-Carlo Masters?",
        answer:
          "The 2027 Rolex Monte-Carlo Masters runs from 3 to 11 April at the Monte-Carlo Country Club, with the singles final on Sunday 11 April.",
      },
      {
        question: "Where is the Monte-Carlo Masters played?",
        answer:
          "At the Monte-Carlo Country Club, set on terraces above the sea just over the border from Monaco, with the Mediterranean as a backdrop.",
      },
      {
        question: "How do I get to the Monte-Carlo Masters?",
        answer:
          "A private chauffeur is easiest, dropping you at the gate of the cliffside club, around 30 to 40 minutes from Nice Airport.",
      },
      {
        question: "Is parking difficult at the Country Club?",
        answer:
          "Yes, it is limited on the cliffside approach, so a chauffeur who drops you at the gate and collects you after is the simplest option.",
      },
    ],
    relatedSlugs: [
      "monaco-in-one-day",
      "getting-around-monaco",
      "monaco-grand-prix-chauffeur",
    ],
    ctaTitle: "A chauffeur for the Monte-Carlo Masters",
    ctaDescription:
      "A private chauffeur for the Monte-Carlo Masters by the sea: dropped at the gate, collected after the last match.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "cannes-lions-chauffeur",
    title: "Cannes Lions Chauffeur Guide",
    description:
      "How to attend Cannes Lions with a private chauffeur: the festival of creativity each June, around the Croisette crowds and closures.",
    excerpt:
      "Attending Cannes Lions (the June festival of creativity, its meetings and yacht events) with a private chauffeur.",
    category: "Events",
    heroKicker: "Cannes Lions",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/cannes-lions-chauffeur.webp",
    imageAlt:
      "The Palais des Festivals and Croisette in Cannes with delegates on a bright summer day",
    keywords: [
      "Cannes Lions chauffeur",
      "Cannes Lions transport",
      "Cannes Lions festival",
      "attending Cannes Lions",
      "Cannes creativity festival",
    ],
    intro:
      "From 21 to 25 June 2027, Cannes Lions (the International Festival of Creativity) fills the Palais and the Croisette with the advertising, media and technology world. It is a week of back-to-back meetings, brand events and late nights, where moving efficiently between venues matters.",
    sections: [
      {
        id: "the-festival-of-creativity",
        title: "The festival of creativity",
        paragraphs: [
          "Cannes Lions gathers tens of thousands of delegates from the creative and marketing industries around the Palais des Festivals each June, with talks, awards and the brand activations that spill along the Croisette and out onto yachts in the bay.",
          "It is a business festival with the glamour of Cannes and a schedule that rarely pauses.",
        ],
        bullets: [
          "The International Festival of Creativity",
          "Centred on the Palais des Festivals",
          "Advertising, media and technology delegates",
          "2027 dates: 21–25 June",
        ],
      },
      {
        id: "a-week-of-meetings",
        title: "A week of meetings",
        paragraphs: [
          "The value of Cannes Lions is in the meetings, and they are scattered: the Palais, hotel suites, beach venues and yachts, often minutes apart but slow to reach on foot through the crowds. A chauffeur on call keeps a packed diary running, delivering you on time between one appointment and the next.",
          "For teams working the week, it is the difference between making every meeting and missing half.",
        ],
        bullets: [
          "Meetings scattered across the town and bay",
          "Slow going on foot through the crowds",
          "Chauffeur on call to keep the diary running",
          "On-time arrivals between appointments",
        ],
      },
      {
        id: "beaches-yachts-and-evenings",
        title: "Beaches, yachts and evenings",
        paragraphs: [
          "Much of the festival happens on the beach takeovers, aboard the yachts moored off the Croisette, and at dinners and parties that run late. A chauffeur carries guests between the town, the port and the events through the night, however long the evening runs.",
          "It keeps the social side as smooth as the working day.",
        ],
      },
      {
        id: "arriving-and-getting-around",
        title: "Arriving and getting around",
        paragraphs: [
          "[Cannes](/our-services/hourly-chauffeur/cannes) is around 30 minutes from [Nice Airport](/our-services/transfers/nice-airport-transfer), and a chauffeur meets your flight and handles the week from there. Because June brings the town to capacity, booking cars and hotels well ahead is essential.",
          "From arrival to departure, the ground side is handled.",
        ],
      },
    ],
    faq: [
      {
        question: "When is Cannes Lions?",
        answer:
          "Cannes Lions 2027 takes place from 21 to 25 June at the Palais des Festivals and across the Croisette.",
      },
      {
        question: "Why use a chauffeur for Cannes Lions?",
        answer:
          "Meetings are scattered across the Palais, hotels, beaches and yachts; a chauffeur on call keeps a packed diary on time through the crowds.",
      },
      {
        question: "How far is Cannes from Nice Airport?",
        answer:
          "Around 30 minutes by road on a clear run, met directly at your flight by a chauffeur, a little longer during the June crowds.",
      },
      {
        question: "Should I book transfers early for Cannes Lions?",
        answer:
          "Yes. June brings Cannes to capacity, so booking chauffeurs and hotels well ahead is essential for the festival week.",
      },
    ],
    relatedSlugs: [
      "cannes-film-festival-chauffeur",
      "best-things-to-do-in-cannes",
      "cannes-vieux-port-yacht-transfer",
    ],
    ctaTitle: "A chauffeur for Cannes Lions",
    ctaDescription:
      "Make every meeting on time: a private chauffeur on call for Cannes Lions, from the Palais to the yachts.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "nice-jazz-festival-guide",
    title: "Nice Jazz Festival Guide",
    description:
      "A guide to the Nice Jazz Festival: its summer evening concerts in the heart of the city, and the easy way there and back.",
    excerpt:
      "The Nice Jazz Festival: summer evening concerts in the heart of the city, and the easy way to get there and back.",
    category: "Events",
    heroKicker: "Nice Jazz Festival",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/nice-jazz-festival-guide.webp",
    imageAlt:
      "An outdoor evening jazz concert in a Nice park with a lit stage and crowd under palm trees",
    keywords: [
      "Nice Jazz Festival",
      "Nice Jazz",
      "Nice July festival",
      "Nice Jazz Festival guide",
      "jazz festival Riviera",
    ],
    intro:
      "Each July, the Nice Jazz Festival brings warm evenings of music to the heart of the city, one of the oldest jazz festivals in Europe, with big names and open-air stages under the palms. Here is a short guide to enjoying it.",
    sections: [
      {
        id: "summer-nights-of-jazz",
        title: "Summer nights of jazz",
        paragraphs: [
          "With roots reaching back decades, the Nice Jazz Festival is among the oldest in Europe, staged over several July evenings in the centre of the city. Its programme mixes jazz with soul, funk and pop, drawing well-known international names to open-air stages.",
          "Warm nights, palms and the city as a backdrop make it a quintessential Riviera summer evening.",
        ],
        bullets: [
          "One of Europe's oldest jazz festivals",
          "Several evenings each July",
          "Open-air stages in central Nice",
          "Jazz alongside soul, funk and pop",
        ],
      },
      {
        id: "the-setting",
        title: "The setting",
        paragraphs: [
          "The concerts take place in the heart of [Nice](/blog/best-things-to-do-in-nice), around the green Jardins Albert 1er and Place Masséna, with multiple stages so the evening flows from one act to the next. It is a short, easy walk from the Old Town and the Promenade.",
          "That central setting is part of the charm. Dinner nearby, then straight to the music.",
        ],
        bullets: [
          "Staged around Jardins Albert 1er and Masséna",
          "Multiple stages across the evening",
          "Steps from the Old Town and Promenade",
          "Easy to pair with dinner beforehand",
        ],
      },
      {
        id: "planning-your-evening",
        title: "Planning your evening",
        paragraphs: [
          "Concerts run into the evening across the festival's July dates, with tickets by night or as passes. The weather is warm and dry, so little more than a ticket and a good dinner beforehand is needed.",
          "An early dinner in the Old Town sets up the night perfectly.",
        ],
      },
      {
        id: "getting-there-and-back",
        title: "Getting there and back",
        paragraphs: [
          "Festival evenings bring crowds and some closures to the city centre, and taxis are stretched at the late finish. A [private chauffeur](/our-services/hourly-chauffeur) drops you near the entrance and is waiting afterward, so a late night home is effortless.",
          "It is the easy way to round off an evening of music.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Nice Jazz Festival?",
        answer:
          "The Nice Jazz Fest has confirmed it will return in 2027, but its exact dates have not yet been published.",
      },
      {
        question: "Where is the Nice Jazz Festival held?",
        answer:
          "In central Nice, on open-air stages around the Jardins Albert 1er and Place Masséna, a short walk from the Old Town and Promenade.",
      },
      {
        question: "What music does the Nice Jazz Festival feature?",
        answer:
          "Jazz alongside soul, funk and pop, with well-known international names across several July evenings on multiple stages.",
      },
      {
        question: "How do I get to and from the festival?",
        answer:
          "A private chauffeur drops you near the entrance and waits for the late finish, avoiding the stretched taxis after the concerts.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-nice",
      "getting-around-nice",
      "nice-carnival-guide",
      "bastille-day-fireworks-riviera",
      "fete-de-la-musique-riviera",
    ],
    ctaTitle: "Enjoy the Nice Jazz Festival",
    ctaDescription:
      "Dropped at the door, collected after the encore: a private chauffeur for warm summer evenings at the Nice Jazz Festival.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "les-voiles-de-saint-tropez",
    title: "Les Voiles de Saint-Tropez Guide",
    description:
      "Les Voiles de Saint-Tropez brings classic and modern yachts to the gulf each autumn. Where to watch the races, and how to get there from Nice.",
    excerpt:
      "Les Voiles de Saint-Tropez, the autumn yacht regatta: where to watch the races and how to get there from Nice.",
    category: "Events",
    heroKicker: "Les Voiles de Saint-Tropez",
    readTime: "3 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/les-voiles-de-saint-tropez.webp",
    imageAlt:
      "Classic and modern sailing yachts racing in the Gulf of Saint-Tropez with the town behind",
    keywords: [
      "Les Voiles de Saint-Tropez",
      "Saint-Tropez regatta",
      "Voiles de Saint-Tropez guide",
      "Saint-Tropez sailing",
      "Saint-Tropez autumn event",
    ],
    intro:
      "Les Voiles de Saint-Tropez is a sailing regatta held every year in late September and early October. Classic and modern yachts race in the Gulf of Saint-Tropez, close enough to the shore that you can watch from the town.",
    sections: [
      whyKokolimo("Saint-Tropez trip"),
      {
        id: "a-great-sailing-spectacle",
        title: "What is Les Voiles de Saint-Tropez?",
        paragraphs: [
          "Tall classic sailing yachts and modern racing boats compete in the gulf in front of the town. It is the last big event of the season in Saint-Tropez before the quiet of winter.",
        ],
      },
      {
        id: "watching-the-racing",
        title: "Where to watch the races",
        paragraphs: [
          "You can watch from the quays, from the Citadelle above the town, or from a boat out in the gulf. The old port is full of crews and visitors during the event, so it is also a good place to see the yachts up close.",
        ],
      },
      {
        id: "the-town-in-full-swing",
        title: "Book your room and your tables early",
        paragraphs: [
          "There are parties and crew dinners in town throughout the event. Hotels and restaurants fill up, so book well ahead.",
        ],
      },
      {
        id: "getting-there",
        title: "How to get there from Nice",
        paragraphs: [
          `Saint-Tropez is an hour and a half to two hours from Nice Airport by road. A [private driver to Saint-Tropez](/our-services/transfers/saint-tropez-transfer) starts from ${carPrice("mercedes-e", "st-tropez")} one way in an E-Class, and we plan the drive around the traffic.`,
          "You can also do the last part by boat across the gulf. Your driver takes you to the boat, and our guide to [the road and the boat to Saint-Tropez](/blog/nice-to-saint-tropez-road-vs-boat) explains both.",
        ],
      },
    ],
    faq: [
      {
        question: "When is Les Voiles de Saint-Tropez?",
        answer:
          "It is held in late September and early October each year. The 2026 edition ran from 26 September to 4 October.",
      },
      {
        question: "Where can you watch Les Voiles de Saint-Tropez?",
        answer:
          "You can watch from the quays, from the Citadelle above the town or from a boat in the gulf.",
      },
      {
        question: "How do I get to Saint-Tropez for the regatta?",
        answer:
          "A private driver takes an hour and a half to two hours from Nice Airport. You can also cross the gulf by boat for the last part.",
      },
      {
        question: "Is Saint-Tropez busy during Les Voiles?",
        answer:
          "Yes. Hotels and restaurants fill up during the event, so book your room, your tables and your driver ahead.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-saint-tropez",
    ],
    ctaTitle: "A chauffeur for Les Voiles de Saint-Tropez",
    ctaDescription:
      "Tell us your dates and your hotel. We plan the drive around the traffic and confirm a fixed price before you book.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "riviera-christmas-new-year",
    title: "Riviera Christmas and New Year Guide",
    description:
      "How to enjoy Christmas and New Year on the French Riviera: festive markets, illuminations and fireworks, with a private chauffeur through the season.",
    excerpt:
      "Festive markets, illuminations and New Year fireworks: how to enjoy Christmas and New Year on the French Riviera.",
    category: "Events",
    heroKicker: "Christmas and New Year",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/riviera-christmas-new-year.webp",
    imageAlt:
      "A festive seaside Christmas market on the French Riviera at dusk with lights and a Ferris wheel",
    keywords: [
      "Riviera Christmas",
      "French Riviera New Year",
      "Nice Christmas market",
      "Riviera winter festive",
      "New Year fireworks Riviera",
    ],
    intro:
      "The Riviera wears the festive season beautifully. Mild days, illuminated seafronts, Christmas markets under the palms and fireworks over the bays on New Year's Eve make it a quietly magical time to visit. Here is how to enjoy Christmas and New Year on the French Riviera.",
    sections: [
      {
        id: "festive-markets-and-lights",
        title: "Festive markets and lights",
        paragraphs: [
          "Through December, the coast lights up. [Nice](/blog/best-things-to-do-in-nice) sets a Christmas village and a Ferris wheel by Place Masséna, [Monaco](/blog/monaco-in-one-day) stages its own market and rink around Port Hercule, and the seafronts and old towns glow with illuminations. Chalets sell mulled wine and crafts under the palms.",
          "It is a warmer, gentler take on the European Christmas market, with the sea always nearby.",
        ],
        bullets: [
          "Christmas markets in Nice and Monaco",
          "Ice rinks and a Ferris wheel by the sea",
          "Illuminated seafronts and old towns",
          "Mild days for strolling the stalls",
        ],
      },
      {
        id: "new-years-eve-on-the-coast",
        title: "New Year's Eve on the coast",
        paragraphs: [
          "New Year's Eve brings fireworks over the bays of [Nice](/blog/best-things-to-do-in-nice), Cannes and Monaco, along with gala dinners in the grand hotels and celebrations that run late. The coast fills for one of the most glamorous nights of its year.",
          "A chauffeur makes an evening of dinner, fireworks and a party effortless, whatever the hour it ends.",
        ],
        bullets: [
          "Fireworks over the bays of Nice and Monaco",
          "Gala dinners in the grand hotels",
          "A glamorous, busy night on the coast",
          "Late finishes handled door to door",
        ],
      },
      {
        id: "a-mild-festive-season",
        title: "A mild festive season",
        paragraphs: [
          "Sheltered by the Alps, the coast keeps mild, often bright weather through the holidays, so the markets and walks are a pleasure rather than an endurance. It pairs naturally with the wider quiet charms of the Riviera in winter.",
          "For a festive break without the deep cold, few places rival it.",
        ],
      },
      {
        id: "getting-around-over-the-holidays",
        title: "Getting around over the holidays",
        paragraphs: [
          "Festive evenings are cool after dark and the centres busy, with taxis stretched on the big nights. A [private chauffeur](/our-services/hourly-chauffeur) carries you door to door between markets, dinners and the fireworks, warm and unhurried throughout.",
          "It is the easiest way to make the most of the season across the coast.",
        ],
      },
    ],
    faq: [
      {
        question: "Does the French Riviera have Christmas markets?",
        answer:
          "Yes. Nice and Monaco both stage festive markets with chalets, ice rinks and illuminations, in a mild seaside setting through December.",
      },
      {
        question: "Where are the New Year fireworks on the Riviera?",
        answer:
          "Over the bays of Nice, Cannes and Monaco, alongside gala dinners in the grand hotels and celebrations that run late into the night.",
      },
      {
        question: "What is the weather like on the Riviera at Christmas?",
        answer:
          "Mild and often bright, sheltered by the Alps, making the markets and seafront walks a pleasure rather than a cold endurance.",
      },
      {
        question: "How do I get around over the holidays?",
        answer:
          "A private chauffeur carries you door to door between markets, dinners and fireworks, warm and unhurried when taxis are stretched.",
      },
    ],
    relatedSlugs: [
      "french-riviera-in-winter",
      "best-things-to-do-in-nice",
      "getting-around-nice",
      "nice-airport-to-isola-2000-ski-transfer",
    ],
    ctaTitle: "Enjoy the festive Riviera",
    ctaDescription:
      "Markets, dinners and New Year fireworks: a private chauffeur door to door through Christmas and New Year on the coast.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "cannes-fireworks-festival",
    title: "Cannes Fireworks Festival Guide",
    description:
      "A guide to the Cannes Fireworks Festival (the summer pyrotechnic competition over the bay) and the easy way to enjoy the show.",
    excerpt:
      "The Cannes Fireworks Festival: the summer pyrotechnic competition over the bay, and the easy way to enjoy it.",
    category: "Events",
    heroKicker: "Cannes Fireworks Festival",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/cannes-fireworks-festival.webp",
    imageAlt:
      "A fireworks display over the Bay of Cannes at night reflected on the water with the Croisette",
    keywords: [
      "Cannes Fireworks Festival",
      "Festival d'Art Pyrotechnique",
      "Cannes fireworks",
      "Cannes summer fireworks",
      "fireworks Bay of Cannes",
    ],
    intro:
      "On a handful of summer nights, the Bay of [Cannes](/blog/best-things-to-do-in-cannes) becomes a stage for one of the world's great pyrotechnic contests. The Festival d'Art Pyrotechnique pits international teams against each other in dazzling displays choreographed to music, watched by huge crowds along the Croisette. Here is a guide to the Cannes Fireworks Festival.",
    sections: [
      {
        id: "fireworks-over-the-bay",
        title: "Fireworks over the bay",
        paragraphs: [
          "Across several evenings in July and August, teams from different countries stage competing firework displays over the Bay of [Cannes](/blog/best-things-to-do-in-cannes), each choreographed to a soundtrack. Launched from barges offshore, the shows fill the sky above the water for around half an hour apiece.",
          "It is among the most prestigious fireworks competitions anywhere, and a highlight of the Cannes summer.",
        ],
        bullets: [
          "The Festival d'Art Pyrotechnique",
          "International teams compete over several nights",
          "Displays choreographed to music",
          "Held in July and August over the bay",
        ],
      },
      {
        id: "watching-the-show",
        title: "Watching the show",
        paragraphs: [
          "The Croisette and the beaches pack out for each display, while some of the best views are from a boat or yacht in the bay, or a restaurant terrace along the front. Wherever you watch, arriving early to settle in is wise.",
          "The reflections on the water double the spectacle from the seafront.",
        ],
        bullets: [
          "The Croisette and beaches fill early",
          "Fine views from a boat or yacht in the bay",
          "Restaurant terraces along the front",
          "Arrive early to find a spot",
        ],
      },
      {
        id: "planning-your-evening",
        title: "Planning your evening",
        paragraphs: [
          "Displays begin late, after dark, on set summer dates. An early dinner along the Croisette or in Le Suquet sets up the evening, before the crowds gather for the show.",
          "Checking the dates ahead lets you plan a night around the biggest displays.",
        ],
      },
      {
        id: "getting-there-and-back",
        title: "Getting there and back",
        paragraphs: [
          "Firework nights bring enormous crowds and road closures around the Croisette, and getting away afterward on foot or by taxi is slow. A private chauffeur drops you near the front and is waiting at an agreed point when the crowds disperse.",
          "It turns a logistically tricky evening into an easy one.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Cannes Fireworks Festival?",
        answer:
          "It normally runs across several evenings in July and August. The official 2027 programme and dates have not yet been published.",
      },
      {
        question: "Where can you watch the Cannes fireworks?",
        answer:
          "From the Croisette and beaches, from a boat or yacht in the bay, or from a restaurant terrace along the seafront.",
      },
      {
        question: "What is the Festival d'Art Pyrotechnique?",
        answer:
          "An international fireworks competition over the Bay of Cannes, in which teams stage displays choreographed to music across several summer nights.",
      },
      {
        question: "How do I get to and from the fireworks?",
        answer:
          "A private chauffeur drops you near the Croisette and waits at an agreed point afterward, avoiding the slow crowds and closures.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-cannes",
      "cannes-film-festival-chauffeur",
      "cannes-vieux-port-yacht-transfer",
      "bastille-day-fireworks-riviera",
      "fete-de-la-musique-riviera",
    ],
    ctaTitle: "Enjoy the Cannes fireworks with ease",
    ctaDescription:
      "A private chauffeur for the Cannes Fireworks Festival: dropped near the Croisette and collected after the finale.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "jazz-a-juan-festival",
    title: "Jazz à Juan Festival Guide",
    description:
      "A guide to Jazz à Juan (the legendary jazz festival in the Juan-les-Pins pine grove each July) and how to enjoy it with ease.",
    excerpt:
      "Jazz à Juan (the legendary festival in the Juan-les-Pins pine grove each July) and how to enjoy it with ease.",
    category: "Events",
    heroKicker: "Jazz à Juan",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/jazz-a-juan-festival.webp",
    imageAlt:
      "An evening jazz concert in the seaside pine grove at Juan-les-Pins with a lit stage",
    keywords: [
      "Jazz à Juan",
      "Juan-les-Pins jazz festival",
      "Jazz a Juan festival",
      "Antibes jazz festival",
      "Jazz à Juan guide",
    ],
    intro:
      "Held among the umbrella pines by the sea at Juan-les-Pins, Jazz à Juan is one of the oldest and most storied jazz festivals in Europe. Every legend of the music has graced its stage since 1960, and each July it still draws the greats to the Antibes coast. Here is a guide to Jazz à Juan.",
    sections: [
      {
        id: "a-legendary-jazz-festival",
        title: "A legendary jazz festival",
        paragraphs: [
          "Running since 1960, Jazz à Juan is among the oldest jazz festivals in Europe, and its roll-call of past performers reads like the history of the music itself. Each July it brings major international names to Juan-les-Pins, part of Antibes on the central Riviera.",
          "For jazz lovers, playing or attending here carries real weight.",
        ],
        bullets: [
          "One of Europe's oldest jazz festivals, since 1960",
          "Legends of jazz have played its stage",
          "Held each July at Juan-les-Pins",
          "Part of Antibes on the central coast",
        ],
      },
      {
        id: "the-pinede-by-the-sea",
        title: "The pine grove by the sea",
        paragraphs: [
          "The festival's home is the Pinède Gould, an open-air stage set among tall umbrella pines just steps from the beach. The intimate setting, warm night air and sound of the sea make it a uniquely atmospheric place to hear music.",
          "Few festival venues anywhere can match it for setting.",
        ],
        bullets: [
          "Staged in the seaside Pinède Gould",
          "An intimate open-air stage among pines",
          "Steps from the Juan-les-Pins beach",
          "A uniquely atmospheric setting",
        ],
      },
      {
        id: "planning-your-visit",
        title: "Planning your visit",
        paragraphs: [
          "Concerts run in the evenings across the July dates, with tickets by night. The weather is warm and dry, and an early dinner in Juan-les-Pins or nearby Antibes sets up the evening perfectly.",
          "Booking ahead for the biggest names is wise, as popular nights sell out.",
        ],
      },
      {
        id: "getting-there",
        title: "Getting there",
        paragraphs: [
          "Juan-les-Pins fills on concert nights and parking is tight, so a private chauffeur that drops you near the Pinède and collects you afterward is by far the easiest approach. Antibes and its old town are moments away for dinner beforehand.",
          "It leaves you free to enjoy the music without a thought for the car.",
        ],
      },
    ],
    faq: [
      {
        question: "When is Jazz à Juan?",
        answer:
          "It returns each July to the Pinède Gould at Juan-les-Pins. The official 2027 dates have not yet been published.",
      },
      {
        question: "Where is Jazz à Juan held?",
        answer:
          "In the Pinède Gould, an open-air stage among umbrella pines steps from the beach at Juan-les-Pins on the Antibes coast.",
      },
      {
        question: "How old is the Jazz à Juan festival?",
        answer:
          "It has run since 1960, making it one of the oldest jazz festivals in Europe, with a roll-call of legendary past performers.",
      },
      {
        question: "How do I get to Jazz à Juan?",
        answer:
          "A private chauffeur that drops you near the Pinède and collects you afterward is easiest, as Juan-les-Pins fills and parking is tight.",
      },
    ],
    relatedSlugs: [
      "antibes-juan-les-pins-guide",
      "nice-jazz-festival-guide",
      "best-things-to-do-in-nice",
    ],
    ctaTitle: "Enjoy Jazz à Juan with ease",
    ctaDescription:
      "A private chauffeur for the legendary Jazz à Juan festival: dropped by the Pinède, collected after the encore.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "monaco-e-prix-guide",
    title: "Monaco E-Prix 2027 Chauffeur Guide",
    description:
      "How to attend the Monaco E-Prix on 1–2 May 2027: electric racing on the full Monaco circuit, access, road closures and chauffeur transport.",
    excerpt:
      "The Monaco E-Prix returns for a two-day electric racing weekend on 1–2 May 2027. Here is how to plan the event and move around Monaco.",
    category: "Events",
    heroKicker: "Monaco E-Prix",
    readTime: "7 min read",
    publishedAt: "2026-09-18",
    imageUrl: "/assets/images/blog/monaco-e-prix-guide.webp",
    imageAlt:
      "Electric single-seater race car on the Monaco street circuit above Port Hercule",
    keywords: [
      "Monaco E-Prix 2027",
      "Formula E Monaco",
      "Monaco E-Prix chauffeur",
      "Monaco electric racing",
      "Monaco E-Prix transport",
    ],
    intro:
      "The Monaco E-Prix returns on 1 and 2 May 2027 for a double-header on the principality's legendary full-length street circuit. With the all-electric GEN4 era beginning and two days of racing around Port Hercule, Casino Square and the harbour tunnels, it is one of Formula E's most prestigious weekends and one that rewards careful transport planning.",
    sections: [
      {
        id: "electric-racing-on-the-monaco-circuit",
        title: "Electric racing on the Monaco circuit",
        paragraphs: [
          "Formula E now races on the full Monaco layout shared with the principality's other single-seater events. The combination of elevation changes, tight streets and harbour views makes the E-Prix a genuine sporting highlight rather than a shortened exhibition.",
          "The 2027 weekend is scheduled for Saturday 1 and Sunday 2 May and forms part of the first season for the new GEN4 cars.",
        ],
        bullets: [
          "Two-day event on 1–2 May 2027",
          "Full-length Monaco street circuit",
          "All-electric single-seater racing",
          "A double-header in the GEN4 era",
        ],
      },
      {
        id: "planning-the-race-weekend",
        title: "Planning the race weekend",
        paragraphs: [
          "The programme spans two days, so visitors can build a weekend around qualifying, racing and time in Monaco. Grandstands and hospitality overlook sections around Port Hercule, while restaurants and hotels fill quickly once the calendar is announced.",
          "Booking accommodation, race tickets and transport together keeps the weekend coherent, especially for guests arriving through Nice Airport.",
        ],
        bullets: [
          "Reserve tickets and hotels well ahead",
          "Plan for two separate race days",
          "Allow time for security and pedestrian routes",
          "Coordinate airport arrival with circuit closures",
        ],
      },
      {
        id: "road-closures-and-access",
        title: "Road closures and access",
        paragraphs: [
          "Building a street circuit means central roads close and normal routes through Monaco change. The last part of most journeys is on foot, through controlled access points near the grandstands and harbour.",
          "A local chauffeur monitors the closures, chooses the closest permitted drop-off and agrees a realistic collection point away from the heaviest pedestrian flow.",
        ],
      },
      {
        id: "arriving-from-nice-airport",
        title: "Arriving from Nice Airport",
        paragraphs: [
          "Nice Côte d'Azur Airport is normally around 30 to 40 minutes from Monaco, but event traffic can extend the journey considerably. A pre-booked chauffeur removes the uncertainty of taxi queues and coordinates the arrival around the live access plan.",
          "For the tightest schedules, helicopter services reach Monaco in minutes, with a car waiting at the heliport for the final connection to the hotel or permitted circuit drop-off.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Monaco E-Prix 2027?",
        answer:
          "The Monaco E-Prix takes place on Saturday 1 and Sunday 2 May 2027 as a two-day Formula E double-header.",
      },
      {
        question: "Does Formula E use the full Monaco circuit?",
        answer:
          "Yes. Formula E races on the full-length Monaco street circuit around Port Hercule, Casino Square and the principality's famous corners.",
      },
      {
        question: "Can a chauffeur drive directly to the grandstand?",
        answer:
          "Not always. Central circuit roads close, so the chauffeur uses the closest permitted drop-off and arranges collection at an accessible meeting point.",
      },
      {
        question: "How far is Monaco from Nice Airport during the E-Prix?",
        answer:
          "The normal drive is around 30 to 40 minutes, but event traffic and closures require extra time. A helicopter connection is available for tighter schedules.",
      },
    ],
    relatedSlugs: [
      "monaco-grand-prix-chauffeur",
      "getting-around-monaco",
      "nice-airport-to-monaco",
    ],
    ctaTitle: "A chauffeur for the Monaco E-Prix",
    ctaDescription:
      "Airport arrival, permitted circuit drop-offs and collection after the racing. Coordinated transport for the Monaco E-Prix weekend.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "monaco-historic-grand-prix",
    title: "Monaco Historic Grand Prix Guide",
    description:
      "A guide to the Monaco Historic Grand Prix (vintage racing cars on the famous circuit) and the easy way to attend by chauffeur.",
    excerpt:
      "The Monaco Historic Grand Prix (vintage racing cars on the famous circuit) and the easy way to attend.",
    category: "Events",
    heroKicker: "Monaco Historic Grand Prix",
    readTime: "6 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/monaco-historic-grand-prix.webp",
    imageAlt:
      "A vintage Formula 1 car on the Monaco street circuit along the harbour with yachts behind",
    keywords: [
      "Monaco Historic Grand Prix",
      "Grand Prix de Monaco Historique",
      "Monaco classic cars",
      "historic Monaco GP",
      "vintage Monaco Grand Prix",
    ],
    intro:
      "In the weeks before the modern Formula 1 race, Monaco stages a Grand Prix of a different kind. The Monaco Historic Grand Prix sends vintage and classic racing cars around the same legendary streets. A connoisseur's event, glamorous but calmer than its famous sibling. Here is a guide to the Monaco Historic Grand Prix.",
    sections: [
      {
        id: "vintage-cars-on-the-legendary-circuit",
        title: "Vintage cars on the legendary circuit",
        paragraphs: [
          "Held every two years, a couple of weeks before the Formula 1 Grand Prix, the Historic gathers pre-war and post-war single-seaters and sports racing cars to compete on the very circuit that made Monaco famous. Seeing these machines thread the harbour and the Casino square is a rare treat.",
          "It is motorsport history brought to life on the world's most storied street track.",
        ],
        bullets: [
          "Vintage and classic racing cars",
          "The same streets as the modern Grand Prix",
          "Held every two years, before the F1 race",
          "A rare sight for motorsport enthusiasts",
        ],
      },
      {
        id: "a-connoisseurs-grand-prix",
        title: "A connoisseur's Grand Prix",
        paragraphs: [
          "Quieter and more relaxed than the Formula 1 weekend, the Historic draws enthusiasts for whom the cars and the history are the whole point. The glamour of Monaco is still very much present, but the crush is gentler and the mood more intimate.",
          "For many, it is the more enjoyable of Monaco's two Grands Prix.",
        ],
      },
      {
        id: "arriving-and-getting-around",
        title: "Arriving and getting around",
        paragraphs: [
          "As with the modern race, the circuit brings road closures to central Monaco, and a chauffeur is the easiest way through. From Nice Airport it is around 30 to 40 minutes by road, or a short helicopter hop to the Monaco heliport, with a driver on call between the grandstands and dinner.",
          "It keeps the day flowing while the streets are given over to the cars.",
        ],
      },
      {
        id: "beyond-the-track",
        title: "Beyond the track",
        paragraphs: [
          "Between sessions, Monaco rewards time off the circuit: the Casino square, the Old Town on the Rock and the harbour cafés. A chauffeur links them without the climb up the principality's gradients.",
          "It is an easy way to enjoy Monaco around the racing.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the Monaco Historic Grand Prix?",
        answer:
          "A biennial event in which vintage and classic racing cars compete on the same Monaco street circuit as the modern Formula 1 Grand Prix.",
      },
      {
        question: "When is the Monaco Historic Grand Prix?",
        answer:
          "The event returns in 2028; the Automobile Club de Monaco has not yet published the exact dates.",
      },
      {
        question: "How is it different from the Formula 1 Grand Prix?",
        answer:
          "It features historic cars and is calmer and more intimate, with the enthusiasts drawn by the machines and the history rather than the crush.",
      },
      {
        question: "How do I get to the Monaco Historic Grand Prix?",
        answer:
          "By private chauffeur from Nice Airport, around 30 to 40 minutes, or by helicopter to the Monaco heliport, around the circuit closures.",
      },
    ],
    relatedSlugs: [
      "monaco-grand-prix-chauffeur",
      "monaco-in-one-day",
      "getting-around-monaco",
    ],
    ctaTitle: "A chauffeur for the Monaco Historic Grand Prix",
    ctaDescription:
      "Vintage cars, classic Monaco: a private chauffeur around the circuit closures for the Monaco Historic Grand Prix.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "bastille-day-fireworks-riviera",
    title: "Bastille Day on the French Riviera",
    description:
      "How to enjoy Bastille Day on the French Riviera: the 14 July fireworks over the bays of Nice, Cannes and Monaco, with a private chauffeur.",
    excerpt:
      "The 14 July fireworks over the bays of Nice, Cannes and Monaco: how to enjoy Bastille Day on the Riviera.",
    category: "Events",
    heroKicker: "Bastille Day",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/bastille-day-fireworks-riviera.webp",
    imageAlt:
      "Bastille Day fireworks over the Baie des Anges in Nice with the lit Promenade and crowds",
    keywords: [
      "Bastille Day French Riviera",
      "14 July fireworks Nice",
      "Bastille Day Nice",
      "Riviera July 14",
      "Bastille Day fireworks Cote d'Azur",
    ],
    intro:
      "Bastille Day, the fourteenth of July, is the great summer night of the French Riviera. Every town along the coast stages fireworks over the water, and the seafronts fill for celebrations that run late. Here is how to enjoy Bastille Day on the French Riviera.",
    sections: [
      {
        id: "fireworks-over-the-bays",
        title: "Fireworks over the bays",
        paragraphs: [
          "After dark on 14 July, fireworks burst over the bays all along the coast. Nice's display over the Baie des Anges, seen from the sweeping Promenade des Anglais, is among the most spectacular, and [Cannes](/blog/best-things-to-do-in-cannes), Antibes and Monaco all light their own skies over the sea.",
          "The reflections on the water make the coast one of the finest places anywhere to watch the national fireworks.",
        ],
        bullets: [
          "Fireworks over the water after dark on 14 July",
          "Nice's Baie des Anges display is a highlight",
          "Cannes, [Antibes](/blog/antibes-juan-les-pins-guide) and Monaco all stage shows",
          "Reflections double the spectacle from the front",
        ],
      },
      {
        id: "celebrations-across-the-coast",
        title: "Celebrations across the coast",
        paragraphs: [
          "Beyond the fireworks, Bastille Day brings village fêtes, open-air balls and packed seafront terraces, in the middle of the summer season. It is a warm, festive night with the whole coast out to celebrate.",
          "Pairing an early dinner with a good viewpoint makes the most of it.",
        ],
        bullets: [
          "Village fêtes and open-air balls",
          "Packed seafront terraces and beaches",
          "A warm, festive peak-summer night",
          "Best paired with dinner and a viewpoint",
        ],
      },
      {
        id: "getting-there-and-back",
        title: "Getting there and back",
        paragraphs: [
          "As the biggest night of the summer, 14 July brings enormous crowds and heavy road closures to the seafronts, and taxis are impossible afterward. A private chauffeur drops you near your viewpoint and is waiting at an agreed point once the crowds thin.",
          "It is the difference between a magical evening and a long walk home in the crowds.",
        ],
      },
    ],
    faq: [
      {
        question: "Where are the best Bastille Day fireworks on the Riviera?",
        answer:
          "Nice's display over the Baie des Anges is among the most spectacular, with Cannes, Antibes and Monaco all staging their own over the sea.",
      },
      {
        question: "When are the Bastille Day fireworks?",
        answer:
          "After dark on 14 July, when towns all along the coast light fireworks over the bays as the highlight of the summer season.",
      },
      {
        question: "Is Bastille Day busy on the Riviera?",
        answer:
          "Very. It is the biggest night of the summer, with huge seafront crowds, village fêtes and balls, so planning ahead is wise.",
      },
      {
        question: "How do I get to and from the fireworks?",
        answer:
          "A private chauffeur drops you near your viewpoint and waits at an agreed point once the crowds thin, avoiding the impossible taxis.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-nice",
      "cannes-fireworks-festival",
      "getting-around-nice",
    ],
    ctaTitle: "Enjoy Bastille Day on the coast",
    ctaDescription:
      "Dropped near your viewpoint, collected after the finale. A private chauffeur for the 14 July fireworks on the Riviera.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "fete-de-la-musique-riviera",
    title: "Fête de la Musique on the Riviera",
    description:
      "A guide to the Fête de la Musique on the French Riviera, the free 21 June street-music festival, and how to enjoy the night.",
    excerpt:
      "The free 21 June street-music festival: a guide to the Fête de la Musique on the French Riviera.",
    category: "Events",
    heroKicker: "Fête de la Musique",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/fete-de-la-musique-riviera.webp",
    imageAlt:
      "A lively evening street music festival in a Riviera old town square with a band and crowd",
    keywords: [
      "Fête de la Musique Riviera",
      "Fete de la Musique Nice",
      "21 June music festival",
      "Riviera street music",
      "Fête de la Musique guide",
    ],
    intro:
      "On the summer solstice, all of France takes to the streets to play. The Fête de la Musique fills every square, terrace and corner with free live music on 21 June, and the Riviera's old towns are among the liveliest places to be. Here is a guide to the Fête de la Musique on the coast.",
    sections: [
      {
        id: "france-sings-on-the-solstice",
        title: "France sings on the solstice",
        paragraphs: [
          "Held every 21 June since the 1980s, the Fête de la Musique is a free, open-air celebration of every kind of music: professionals and amateurs alike playing on street corners, in squares and outside bars from evening into the night.",
          "It is one of the warmest, most spontaneous nights of the French year.",
        ],
        bullets: [
          "Held every 21 June, the summer solstice",
          "Free live music of every genre",
          "Streets, squares, terraces and bars",
          "From evening late into the night",
        ],
      },
      {
        id: "on-the-riviera",
        title: "On the Riviera",
        paragraphs: [
          "Along the coast, the Old Town of Nice, the streets of Cannes and Antibes and the squares of the villages all fill with music, in the warm solstice air by the sea. Each quarter has its own sound, so an evening becomes a wander from one to the next.",
          "The seaside setting and mild night make it a special version of the national fête.",
        ],
        bullets: [
          "The Nice Old Town at its liveliest",
          "Music through Cannes, Antibes and the villages",
          "A different sound in every quarter",
          "Warm solstice nights by the sea",
        ],
      },
      {
        id: "how-to-enjoy-it",
        title: "How to enjoy it",
        paragraphs: [
          "The pleasure of the Fête de la Musique is simply to wander and follow the music, drink and food in hand, with no tickets and no schedule. An early dinner in an old town sets you up for a night of stumbling on stages.",
          "It is free, informal and family-friendly, at its best explored on foot.",
        ],
      },
      {
        id: "getting-around",
        title: "Getting around",
        paragraphs: [
          "The centres fill and some streets close, and the night runs late. A private chauffeur carries you between quarters or towns and home whenever the music finally stops, so a long evening is no trouble.",
          "It is the easy way to take in more than one town's celebrations.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Fête de la Musique?",
        answer:
          "Every 21 June, the summer solstice, when free live music fills the streets and squares across France, including the Riviera.",
      },
      {
        question: "Is the Fête de la Musique free?",
        answer:
          "Yes. It is a free, open-air celebration of music of every genre, played on street corners, in squares and outside bars into the night.",
      },
      {
        question: "Where is best for the Fête de la Musique on the Riviera?",
        answer:
          "The Old Town of Nice is especially lively, with Cannes, Antibes and the villages all filling with music in the warm solstice air.",
      },
      {
        question: "How do I get around on the night?",
        answer:
          "A private chauffeur carries you between quarters or towns and home late, so you can take in more than one town's celebrations.",
      },
    ],
    relatedSlugs: [
      "best-things-to-do-in-nice",
      "nice-jazz-festival-guide",
      "jazz-a-juan-festival",
    ],
    ctaTitle: "Enjoy the Fête de la Musique",
    ctaDescription:
      "Wander the music across town and home late: a private chauffeur for the Fête de la Musique on the Riviera.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    slug: "monaco-national-day",
    title: "Monaco National Day Guide",
    description:
      "A guide to Monaco National Day on 19 November: the celebrations, ceremonies and fireworks, and the easy way to attend by chauffeur.",
    excerpt:
      "Monaco National Day on 19 November: the celebrations, ceremonies and fireworks, and the easy way to attend.",
    category: "Events",
    heroKicker: "Monaco National Day",
    readTime: "5 min read",
    publishedAt: "2026-07-06",
    imageUrl: "/assets/images/blog/monaco-national-day.webp",
    imageAlt:
      "Red and white Monaco flags lining a decorated Monte-Carlo square on Monaco National Day",
    keywords: [
      "Monaco National Day",
      "Fête du Prince",
      "Monaco Fete Nationale",
      "Monaco November 19",
      "Monaco National Day guide",
    ],
    intro:
      "Each 19 November, Monaco celebrates its National Day, the Fête du Prince, with the principality's grandest civic ceremonies. Red-and-white flags line the streets, the princely family appears in public, and the coast marks the day with fireworks. Here is a guide to Monaco National Day.",
    sections: [
      {
        id: "the-fete-du-prince",
        title: "The Fête du Prince",
        paragraphs: [
          "Held on 19 November, Monaco National Day honours the Sovereign Prince with a day of official ceremony: a Te Deum mass at the cathedral, a formal parade, and appearances by the princely family before the crowds. Flags and decorations dress the whole principality.",
          "It is the most important civic occasion in Monaco's calendar.",
        ],
        bullets: [
          "Held each 19 November",
          "Honours the Sovereign Prince",
          "A Te Deum mass and formal parade",
          "The princely family appear in public",
        ],
      },
      {
        id: "flags-fireworks-and-festivities",
        title: "Flags, fireworks and festivities",
        paragraphs: [
          "The red-and-white of Monaco lines every street, and the celebrations spill beyond the ceremonies, with a fireworks display over Port Hercule on the eve of the day and public events around it. The principality is at its most festive.",
          "It is a rare chance to see Monaco dressed for its own grand occasion.",
        ],
        bullets: [
          "Monaco's red-and-white flags everywhere",
          "Fireworks over Port Hercule on the eve",
          "Public events and festivities",
          "Monaco at its most festive",
        ],
      },
      {
        id: "planning-your-visit",
        title: "Planning your visit",
        paragraphs: [
          "November is Monaco's quiet season, mild and uncrowded, which makes National Day a distinctive time to visit: the ceremony and colour without the summer crush. The main events centre on the cathedral, the palace and Port Hercule.",
          "It pairs well with a calm off-season stay on the eastern coast.",
        ],
      },
      {
        id: "getting-around",
        title: "Getting around",
        paragraphs: [
          "The ceremonies bring closures and crowds to central Monaco for the day. A private chauffeur drops you close to the events and handles the arrival from Nice Airport (around 30 to 40 minutes) or a Monaco hotel, without the parking and tunnels.",
          "It keeps a ceremonial day in the principality simple and unhurried.",
        ],
      },
    ],
    faq: [
      {
        question: "When is Monaco National Day?",
        answer:
          "On 19 November each year (the Fête du Prince), Monaco's grandest civic occasion, honouring the Sovereign Prince.",
      },
      {
        question: "What happens on Monaco National Day?",
        answer:
          "Official ceremonies including a Te Deum mass and a parade, appearances by the princely family, flags throughout, and fireworks on the eve.",
      },
      {
        question: "Is it a good time to visit Monaco?",
        answer:
          "Yes. November is mild and uncrowded, so National Day offers the ceremony and colour of Monaco without the summer crush.",
      },
      {
        question: "How do I get to Monaco for National Day?",
        answer:
          "By private chauffeur from Nice Airport, around 30 to 40 minutes, dropping you close to the events around the closures and crowds.",
      },
    ],
    relatedSlugs: [
      "monaco-in-one-day",
      "getting-around-monaco",
      "monaco-grand-prix-chauffeur",
    ],
    ctaTitle: "A chauffeur for Monaco National Day",
    ctaDescription:
      "Dropped close to the ceremonies, no parking or tunnels. A private chauffeur for Monaco National Day on 19 November.",
    ctaHref: "/our-services/hourly-chauffeur",
    ctaLabel: "See hourly chauffeur",
  },
  {
    // The 2027 race: dates and timetable, tickets, and the ride from Nice. Dates and times from formula1.com,
    // monaco-grandprix.com (the organiser) and visitmonaco.com, read on 23 December 2026. The chauffeur guide above
    // covers race week in general.
    slug: "monaco-grand-prix-2027-dates-from-nice",
    title: "Monaco Grand Prix 2027: Dates and How to Get There",
    description: `The Monaco Grand Prix 2027 runs from 4 to 6 June, with a Sprint race on Saturday. See the timetable and book a private driver from Nice Airport from ${carPrice("mercedes-e", "monaco")}.`,
    excerpt:
      "The dates and times of the 2027 Monaco Grand Prix, where to buy tickets and how to get there from Nice.",
    category: "Events",
    heroKicker: "Monaco Grand Prix 2027",
    readTime: "4 min read",
    publishedAt: "2026-12-23",
    imageUrl: "/assets/images/services/event-monaco-grand-prix.webp",
    imageAlt: "A Formula 1 style racing car on the Monaco harbour circuit, with yachts and a full grandstand",
    keywords: [
      "Monaco Grand Prix 2027",
      "Monaco Grand Prix 2027 dates",
      "Monaco Grand Prix 2027 tickets",
      "how to get to Monaco Grand Prix from Nice",
      "Monaco Grand Prix private driver",
    ],
    intro:
      "The 2027 Monaco Grand Prix runs from Friday 4 to Sunday 6 June, and the race starts on Sunday at 3 pm. There is also a short Sprint race on Saturday. Tickets are already on sale, and from Nice Airport the drive to Monaco takes 30 to 40 minutes on a normal day.",
    sections: [
      whyKokolimo("Grand Prix trip"),
      {
        id: "dates",
        title: "Monaco Grand Prix 2027 dates and times",
        paragraphs: [
          "The Formula 1 cars are on the track for three days. The Automobile Club de Monaco, which organises the race, lists the event from Thursday 3 June.",
          "All times are Monaco time, as published on 23 December 2026. They can change, so check them again before you travel.",
        ],
        table: {
          head: ["Day", "On the track", "Start"],
          rows: [
            ["Friday 4 June", "Practice", "12:30"],
            ["Friday 4 June, afternoon", "Sprint qualifying", "16:30"],
            ["Saturday 5 June", "Sprint race", "12:00"],
            ["Saturday 5 June, afternoon", "Qualifying for the Grand Prix", "16:00"],
            ["Sunday 6 June", "The Monaco Grand Prix", "15:00"],
          ],
        },
      },
      {
        id: "tickets",
        title: "Where to buy tickets",
        paragraphs: [
          "You can buy 2027 tickets now from the Formula 1 ticket store or on the website of the Automobile Club de Monaco, the two official sellers. We don't sell tickets, but we can drive you to the race.",
          "If you can only come for one day before the race, choose Saturday. You will see the Sprint race at noon and qualifying in the afternoon.",
        ],
      },
      {
        id: "from-nice",
        title: "How to get to the Grand Prix from Nice",
        paragraphs: [
          "Monaco has no airport, so most visitors land in Nice, about 30 km away. A [private driver from Nice Airport to Monaco](/our-services/transfers/monaco-airport-transfer) takes 30 to 40 minutes on a normal day. Traffic is heavy in race week, so leave much earlier than usual.",
          `For a one-way ride from Nice Airport, ${fourCars("monaco")}. These are starting prices. We confirm yours in writing before you book.`,
          "You can also take the train from Nice, and the station in Monaco is about ten minutes on foot from the start line. If you are short of time, a [helicopter from Nice Airport](/blog/nice-airport-to-monaco-heliport) takes about seven minutes, and your driver can meet you at the heliport.",
        ],
      },
      {
        id: "race-day",
        title: "What happens on race day",
        paragraphs: [
          "The race runs through the streets of Monaco, so many of them are closed and no car can take you to your seat. Your driver drops you as close as the police allow, and you walk the rest of the way.",
          `You can also keep the same driver all day. A [driver by the hour](/our-services/hourly-chauffeur) starts at ${carPrice("mercedes-e", "nice", "hourly")} an hour in an E-Class, with a minimum of four hours. Your driver waits outside the closed streets and takes you back after the race.`,
        ],
        bullets: [
          "Tell us the name of your grandstand, hotel or yacht when you book.",
          "Choose a meeting point with your driver before you leave the car, because phones can be slow in the crowd.",
          "Wear comfortable shoes, because Monaco is full of hills and stairs.",
        ],
      },
      {
        id: "where-to-stay",
        title: "Should you stay in Nice or Monaco?",
        paragraphs: [
          "Hotels in Monaco fill up early for the race, so many visitors sleep in Nice and travel in each day. If you are not sure [whether it is better to stay in Nice or Monaco](/blog/is-it-better-to-stay-in-nice-or-monaco), we compare the two towns in another guide.",
          "If you are staying on a yacht, we can take you from the airport to [Port Hercule](/our-services/yacht-transfers/monaco) before the roads close.",
        ],
      },
      {
        id: "book-early",
        title: "Book your Grand Prix driver early",
        paragraphs: [
          "Drivers in Monaco are very busy in race week, so book yours as soon as you have your tickets. Send us your dates, your flight and your hotel.",
          "You can book on our [Monaco Grand Prix chauffeur](/our-services/events/monaco-grand-prix) page, and our [guide to race week with a chauffeur](/blog/monaco-grand-prix-chauffeur) covers the days around the race. Two other events come just before it: the [Monaco E-Prix](/blog/monaco-e-prix-guide) on 1 and 2 May, and the [Cannes Film Festival](/our-services/events/cannes-film-festival) from 11 to 22 May 2027.",
        ],
      },
    ],
    faq: [
      {
        question: "When is the Monaco Grand Prix in 2027?",
        answer:
          "It runs from Friday 4 to Sunday 6 June 2027, and the race starts on Sunday at 3 pm, Monaco time.",
      },
      {
        question: "Is there a Sprint race in Monaco in 2027?",
        answer: "Yes. The Sprint race starts on Saturday 5 June at noon, and qualifying for the Grand Prix follows at 4 pm.",
      },
      {
        question: "How do I get from Nice Airport to the Monaco Grand Prix?",
        answer: `A private driver can take you from arrivals to the edge of the closed streets, and you walk the last part. With Kokolimo, the ride starts at ${carPrice("mercedes-e", "monaco")} one way in an E-Class.`,
      },
      {
        question: "Can a car drop me at my grandstand?",
        answer:
          "No, because the streets around the track are closed. Your driver drops you as close as the police allow, so tell us which grandstand you are in when you book.",
      },
    ],
    relatedSlugs: ["monaco-grand-prix-chauffeur", "what-to-do-in-monaco-2027", "top-3-transfers-nice-to-monaco-2027"],
    ctaTitle: "Book your driver for the Grand Prix",
    ctaDescription: "Tell us your dates, your flight and your grandstand. We confirm your price in writing before you book.",
    ctaHref: "/our-services/events/monaco-grand-prix",
    ctaLabel: "See the Grand Prix chauffeur",
    bookingCta: {
      afterSection: "from-nice",
      schema: { kind: "transfer", serviceName: "Nice Airport to Monaco Grand Prix private transfer", place: NICE_AIRPORT },
    },
  },
];
