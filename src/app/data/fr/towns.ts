// The French "Chauffeur privé à <ville>" pages, twins of the English town pages (data/town-pages.ts), served at
// /fr/chauffeur-prive-a-<ville>. Same facts as the English page (times, places, events), in short, complete sentences;
// prices read from the price list (data/vehicles.tsx) and written the French way ("150 €"); links inside the text
// ("[mots](/chemin)") and the link cards go to the French pages (frLink), never to the English articles.

import { routeStartingPrices, startingPrices } from "../vehicles";
import { townPages } from "../town-pages";
import type { ServicePageConfig } from "../service-pages";
import { frLink } from "../i18n/addresses";
import { eur, E_CLASS, V_CLASS, S_CLASS, MAYBACH, frenchSpacing } from "../i18n/fr-helpers";

const HOURLY = startingPrices.hourly;
const FULL_DAY = startingPrices.fullDay;
// Le cap Ferrat a des prix de trajet pour la Classe E et la Classe V seulement.
const capFerrat = (vehicleId: string) => routeStartingPrices["cap-ferrat"].prices.find(p => p.vehicleId === vehicleId)!.transfer;

export const townPagesFr = frenchSpacing<Record<string, ServicePageConfig>>({
  "chauffeur-prive-a-monaco": {
    slug: "chauffeur-prive-a-monaco",
    path: "/fr/chauffeur-prive-a-monaco",
    enPath: townPages.monaco.path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Monaco | Kokolimo",
      description: `Chauffeur privé à Monaco dès ${eur(E_CLASS.prices.monaco.transfer)} depuis l'aéroport de Nice ou ${eur(HOURLY)} de l'heure : accueil aux arrivées, suivi du vol, Monte-Carlo et port Hercule.`,
      keywords: [
        "chauffeur privé Monaco",
        "chauffeur Monaco",
        "chauffeur privé Monte-Carlo",
        "transfert aéroport Nice Monaco chauffeur",
        "chauffeur à l'heure Monaco",
      ],
    },
    serviceLabel: "Monaco",
    heroTitle: "Chauffeur privé à Monaco",
    heroDescription:
      "Nous vous accueillons à l'aéroport Nice Côte d'Azur et vous conduisons à Monaco en 30 à 40 minutes. Votre chauffeur vous dépose à votre hôtel, à votre yacht ou sur la place du Casino. Vous pouvez aussi le garder à l'heure.",
    heroImageSrc: townPages.monaco.heroImageSrc,
    heroImageAlt: "Service de chauffeur privé à Monaco",
    introTitle: "Ce que fait votre chauffeur à Monaco",
    introDescription:
      "Monaco n'a pas d'aéroport : la plupart des trajets commencent donc à Nice Côte d'Azur. Nous venons vous chercher à l'aéroport, restons avec vous à l'heure, vous emmenons en excursion et vous conduisons jusqu'à votre yacht. Nous travaillons aussi pendant le Grand Prix et le Yacht Show.",
    panels: [
      {
        title: "De l'aéroport de Nice à Monaco",
        text: `Nous suivons votre vol et vous attendons aux arrivées avec une pancarte à votre nom. Le trajet dure 30 à 40 minutes par l'autoroute ou par le bord de mer. Un [transfert de l'aéroport de Nice à Monaco](${frLink("/our-services/transfers/monaco-airport-transfer")}) coûte à partir de ${eur(E_CLASS.prices.monaco.transfer)} en Mercedes Classe E, avec la première heure d'attente incluse.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure à Monaco",
        text: `Un [chauffeur à l'heure à Monaco](${frLink("/our-services/hourly-chauffeur/monaco")}) coûte ${eur(HOURLY)} de l'heure, ou ${eur(FULL_DAY)} la journée. Votre chauffeur vous attend entre deux arrêts. Vous n'avez jamais à chercher une place dans les tunnels de Monaco.`,
        theme: "light",
      },
    ],
    story: {
      title: "Se déplacer à Monaco avec un chauffeur privé",
      paragraphs: [
        "Monaco est petite, mais la ville est bâtie sur plusieurs niveaux, reliés par des tunnels et des rampes. Il est difficile de s'y garer. Votre chauffeur vous dépose à la porte de l'Hôtel de Paris, de l'Hermitage ou du Monte-Carlo Bay. Il attend ensuite à proximité ou revient quand vous êtes prêt.",
        `Beaucoup de nos trajets à Monaco commencent ou finissent sur l'eau. Nous accueillons les passagers sur le quai du [port Hercule](${frLink("/our-services/yacht-transfers/monaco")}) et au Yacht Club. Nous conduisons aussi les [équipages de yacht](${frLink("/our-services/yacht-transfers/crew-transportation")}) à l'aéroport de Nice pour leurs relèves. Si vous êtes pressé, l'hélicoptère depuis l'aéroport de Nice met environ sept minutes, et votre chauffeur vous attend à l'héliport.`,
        `Le [Grand Prix de Monaco](${frLink("/our-services/events/monaco-grand-prix")}) en juin et le [Monaco Yacht Show](${frLink("/our-services/events/monaco-yacht-show")}) en septembre ferment des rues et remplissent les hôtels. Nous prévoyons chaque prise en charge en fonction des fermetures. Ces jours-là, mieux vaut garder le même chauffeur du matin au soir.`,
        `Nous venons aussi vous chercher à Cap-d'Ail et à Beausoleil, juste à côté de Monaco. Une [excursion privée à Monaco et Èze](${frLink("/our-services/private-tours/monaco")}) fait une belle journée, et nous pouvons vous conduire ensuite à Nice, Cannes ou Saint-Tropez.`,
      ],
    },
    practicalTitle: "Où nous vous prenons en charge à Monaco",
    practicalDescription: "Voici les adresses que nos clients demandent le plus. Chacune est à 30 ou 40 minutes de l'aéroport de Nice par la route.",
    practicalDetails: [
      { title: "Monte-Carlo et la place du Casino", text: "Nous vous prenons en charge à l'Hôtel de Paris, à l'Hermitage, au Métropole ou au Casino, au cœur de Monte-Carlo." },
      { title: "Le port Hercule et le Yacht Club", text: "Nous vous accueillons sur le quai quand vous arrivez par la mer, et nous vous y ramenons pour votre départ." },
      { title: "Monaco-Ville", text: "Nous vous conduisons sur le Rocher, jusqu'au Palais princier, puis au port pour le déjeuner." },
      { title: "Le Larvotto", text: "C'est le côté plage de Monaco, avec l'hôtel Monte-Carlo Bay et ses restaurants." },
      { title: "L'héliport de Monaco", text: "Votre chauffeur vous attend à la descente de l'hélicoptère venu de l'aéroport de Nice. Le vol dure environ sept minutes." },
      { title: "Cap-d'Ail et Beausoleil", text: "Nous vous prenons en charge à la porte de votre villa ou de votre résidence, de part et d'autre de Monaco." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur à Monaco",
    audienceDescription: "Vous avez un seul chauffeur pour l'aéroport, l'hôtel et la soirée, sans taxi à trouver ni place à chercher.",
    audienceCards: [
      {
        title: "Voyages d'affaires",
        text: "Vous avez des rendez-vous à Monte-Carlo. Votre chauffeur attend devant la porte et vous ramène à l'aéroport en fin de journée.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Icône des voyages d'affaires",
      },
      {
        title: "Familles et groupes",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. C'est le choix le plus simple de l'aéroport de Nice à votre hôtel ou votre résidence.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Icône des familles et des groupes",
      },
      {
        title: "Yachts et événements",
        text: "Nous vous accueillons sur le quai du port Hercule, et nous organisons les journées du Grand Prix et du Yacht Show autour des fermetures de rues.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Icône des yachts et des événements",
      },
    ],
    localLinksTitle: "Nos services à Monaco",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/transfers/monaco-airport-transfer"),
        label: "Transfert de l'aéroport de Nice à Monaco",
        description: `Aller simple dès ${eur(E_CLASS.prices.monaco.transfer)}. Le trajet dure 30 à 40 minutes, et nous vous accueillons aux arrivées.`,
      },
      {
        href: frLink("/our-services/hourly-chauffeur/monaco"),
        label: "Chauffeur privé à l'heure à Monaco",
        description: `Dès ${eur(HOURLY)} de l'heure ou ${eur(FULL_DAY)} la journée, avec le même chauffeur.`,
      },
      {
        href: frLink("/our-services/private-tours/monaco"),
        label: "Excursion privée à Monaco et Èze",
        description: "Passez quatre heures à Monaco, ou huit heures avec Èze.",
      },
      {
        href: frLink("/our-services/yacht-transfers/monaco"),
        label: "Transfert yacht vers le port Hercule",
        description: "Nous vous conduisons de l'aéroport de Nice au quai de votre yacht.",
      },
      {
        href: frLink("/our-services/events/monaco-grand-prix"),
        label: "Chauffeur pour le Grand Prix de Monaco",
        description: "Chaque mois de juin, nous organisons vos journées autour des fermetures du circuit.",
      },
      {
        href: frLink("/our-services/events/monaco-yacht-show"),
        label: "Chauffeur pour le Monaco Yacht Show",
        description: "Chaque mois de septembre, de l'aéroport de Nice au port Hercule.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé de l'aéroport de Nice à Monaco ?",
        answer: `Le prix commence à ${eur(E_CLASS.prices.monaco.transfer)} l'aller simple en Mercedes Classe E. Comptez ${eur(V_CLASS.prices.monaco.transfer)} en Classe V, ${eur(S_CLASS.prices.monaco.transfer)} en Classe S et ${eur(MAYBACH.prices.monaco.transfer)} en Maybach. Une heure d'attente aux arrivées est incluse, et nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport de Nice à Monaco ?",
        answer: "Comptez 30 à 40 minutes par l'autoroute ou par le bord de mer, selon la circulation. Prévoyez plus de temps pendant le Grand Prix et le Yacht Show. Nous adaptons l'itinéraire aux fermetures de rues.",
      },
      {
        question: "Puis-je garder le chauffeur à l'heure à Monaco ?",
        answer: `Oui. Le prix est de ${eur(HOURLY)} de l'heure en Mercedes Classe E, pour quatre heures au minimum, ou de ${eur(FULL_DAY)} pour une journée de huit heures. Votre chauffeur attend entre vos arrêts et suit votre programme.`,
      },
      {
        question: "Où mon chauffeur m'attend-il à l'aéroport de Nice ?",
        answer: "Votre chauffeur vous attend dans le hall des arrivées du terminal 1 ou 2, avec une pancarte à votre nom. Nous suivons votre vol : il est là même si vous atterrissez en retard.",
      },
      {
        question: "Venez-vous chercher les passagers des yachts et de l'héliport ?",
        answer: "Oui. Nous vous prenons en charge sur le quai du port Hercule ou au Yacht Club, et nous accueillons les hélicoptères à l'héliport de Monaco.",
      },
      {
        question: "Quelle voiture choisir à Monaco ?",
        answer: `La Classe E et la Classe S accueillent jusqu'à ${E_CLASS.passengers} passagers. La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. La Maybach est réservée aux grandes occasions, et chaque voiture a son chauffeur professionnel.`,
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé à Monaco",
      description: "Indiquez-nous votre vol ou l'heure de prise en charge et votre adresse à Monaco. Nous confirmons la voiture et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
  "chauffeur-prive-a-cannes": {
    slug: "chauffeur-prive-a-cannes",
    path: "/fr/chauffeur-prive-a-cannes",
    enPath: townPages.cannes.path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Cannes | Kokolimo",
      description: `Chauffeur privé à Cannes. Aéroport de Nice dès ${eur(E_CLASS.prices.cannes.transfer)}, à l'heure dès ${eur(E_CLASS.prices.cannes.hourly)}. Hôtels de la Croisette, port Canto, Festival de Cannes. Mercedes, 24 h/24.`,
      keywords: [
        "chauffeur privé Cannes",
        "chauffeur Cannes",
        "transfert aéroport Nice Cannes chauffeur",
        "chauffeur Festival de Cannes",
        "chauffeur à l'heure Cannes",
      ],
    },
    serviceLabel: "Cannes",
    heroTitle: "Chauffeur privé à Cannes",
    heroDescription:
      "Cannes est à 30 minutes environ de l'aéroport Nice Côte d'Azur. Nous vous accueillons aux arrivées et vous conduisons sur la Croisette, au Palais des Festivals ou sur le quai de votre yacht. Pendant un festival ou un congrès, le même chauffeur peut rester avec vous toute la journée.",
    heroImageSrc: townPages.cannes.heroImageSrc,
    heroImageAlt: "Service de chauffeur privé sur la Croisette à Cannes",
    introTitle: "Votre chauffeur à Cannes, de l'aéroport à la Croisette",
    introDescription:
      "La plupart de nos clients atterrissent à Nice Côte d'Azur et séjournent sur la Croisette ou sur les hauteurs de Cannes. Nous assurons le trajet depuis l'aéroport, restons avec vous à l'heure pour vos rendez-vous et vos dîners, vous emmenons en excursion et vous conduisons jusqu'à votre yacht.",
    panels: [
      {
        title: "De l'aéroport de Nice à Cannes",
        text: `Votre chauffeur suit votre vol, vous attend dans le hall des arrivées, puis prend l'autoroute vers l'ouest. Vous arrivez sur la Croisette en 30 minutes environ quand la route est dégagée. Un [transfert de l'aéroport de Nice à Cannes](${frLink("/our-services/transfers/cannes-airport-transfer")}) coûte à partir de ${eur(E_CLASS.prices.cannes.transfer)} en Mercedes Classe E, avec une heure d'attente incluse.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure à Cannes",
        text: `Un [chauffeur à l'heure à Cannes](${frLink("/our-services/hourly-chauffeur/cannes")}) coûte ${eur(E_CLASS.prices.cannes.hourly)} de l'heure, ou ${eur(E_CLASS.prices.cannes.fullDay)} la journée. Il vous suit pendant une journée de congrès au Palais, un dîner au Suquet ou du shopping sur la Croisette. La voiture attend tout près, et vous ne faites jamais la queue pour un taxi.`,
        theme: "light",
      },
    ],
    story: {
      title: "Une journée à Cannes avec un chauffeur",
      paragraphs: [
        "Cannes s'étire le long de sa baie, avec le Vieux-Port et la vieille ville du Suquet d'un côté, et le port Pierre Canto de l'autre. La Croisette les relie, et elle se remplit vite en saison. Votre chauffeur vous dépose à la porte du Carlton, du Martinez ou du Majestic, face au Palais des Festivals. Quand vous êtes prêt, un appel suffit pour qu'il revienne.",
        `Cannes est aussi une ville de yachts. Nous accueillons les passagers sur le quai du Vieux-Port et au port Pierre Canto, où accostent souvent les plus grands yachts. Un [transfert yacht à Cannes](${frLink("/our-services/yacht-transfers/cannes")}) depuis l'aéroport de Nice prend environ 30 minutes. Les bateaux pour les îles de Lérins partent du vieux port, et nous pouvons vous attendre à votre retour.`,
        `L'année à Cannes suit ses événements. Le [Festival de Cannes](${frLink("/our-services/events/cannes-film-festival")}) remplit la Croisette pendant deux semaines chaque mois de mai, et les Cannes Lions arrivent en juin. Le Cannes Yachting Festival occupe le port en septembre. Les rues autour du Palais ferment à ces dates, alors nous prévoyons chaque prise en charge en fonction des fermetures.`,
        `Beaucoup de clients séjournent hors du centre. Nous venons vous chercher à Mougins, au Cannet, à Mandelieu ou à Théoule. Une [excursion privée au départ de Cannes](${frLink("/our-services/private-tours/cannes")}) vous emmène pour la journée à Antibes, à Saint-Paul-de-Vence ou au cap d'Antibes. Nous pouvons aussi vous conduire ensuite à Nice, à Monaco ou à [Saint-Tropez](${frLink("/our-services/transfers/saint-tropez-transfer")}).`,
      ],
    },
    practicalTitle: "Où nous vous prenons en charge à Cannes",
    practicalDescription: "La plupart de ces adresses sont sur la Croisette ou tout près, à 30 minutes environ de l'aéroport de Nice quand la route est dégagée.",
    practicalDetails: [
      { title: "Les hôtels de la Croisette", text: "Nous vous prenons en charge à l'entrée principale du Carlton, du Martinez, du Majestic ou de tout hôtel de la Croisette." },
      { title: "Le Palais des Festivals", text: "Nous vous déposons aussi près du Palais que les fermetures du jour le permettent, pour un congrès, une projection ou le tapis rouge." },
      { title: "Le Vieux-Port et le Suquet", text: "Nous vous accueillons sur le quai du vieux port, juste en dessous de la vieille ville et de ses restaurants." },
      { title: "Le port Pierre Canto", text: "Les plus grands yachts y accostent, au bout de la Croisette. Nous vous attendons à l'entrée du port avec vos bagages." },
      { title: "La gare de Cannes", text: "Nous vous attendons à la gare de Cannes, en centre-ville, à quelques minutes de la Croisette." },
      { title: "Mougins et les hauteurs", text: "Nous vous prenons en charge à votre villa ou à votre hôtel de Mougins, du Cannet ou des hauteurs de la baie." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur à Cannes",
    audienceDescription: "Les semaines de festival, les congrès et les séjours d'été se passent mieux avec un chauffeur qui connaît les fermetures.",
    audienceCards: [
      {
        title: "Congrès et festivals",
        text: "Vous passez la journée au Palais, du MIPIM en mars aux Cannes Lions en juin. Votre chauffeur attend tout près et vous conduit au dîner après la dernière séance.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Icône des congrès et des festivals",
      },
      {
        title: "Familles et groupes",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. Elle emmène toute la famille de l'aéroport de Nice à une villa sur les hauteurs, en un seul trajet.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Icône des familles et des groupes",
      },
      {
        title: "Propriétaires et invités de yachts",
        text: "Nous vous conduisons de l'aéroport au quai du Vieux-Port ou du port Pierre Canto, et nous portons les bagages jusqu'à la passerelle.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Icône des yachts",
      },
    ],
    localLinksTitle: "Nos services à Cannes",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/transfers/cannes-airport-transfer"),
        label: "Transfert de l'aéroport de Nice à Cannes",
        description: `Aller simple dès ${eur(E_CLASS.prices.cannes.transfer)}. Le trajet dure 30 minutes environ, et nous vous accueillons aux arrivées.`,
      },
      {
        href: frLink("/our-services/hourly-chauffeur/cannes"),
        label: "Chauffeur privé à l'heure à Cannes",
        description: `Dès ${eur(E_CLASS.prices.cannes.hourly)} de l'heure ou ${eur(E_CLASS.prices.cannes.fullDay)} la journée, avec le même chauffeur.`,
      },
      {
        href: frLink("/our-services/private-tours/cannes"),
        label: "Excursions privées au départ de Cannes",
        description: "Des journées à Antibes, à Saint-Paul-de-Vence et au cap d'Antibes.",
      },
      {
        href: frLink("/our-services/yacht-transfers/cannes"),
        label: "Transfert yacht à Cannes",
        description: "De l'aéroport de Nice au Vieux-Port ou au port Pierre Canto.",
      },
      {
        href: frLink("/our-services/events/cannes-film-festival"),
        label: "Chauffeur pour le Festival de Cannes",
        description: "Chaque mois de mai, nous organisons vos journées autour des fermetures de la Croisette.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé de l'aéroport de Nice à Cannes ?",
        answer: `Le prix commence à ${eur(E_CLASS.prices.cannes.transfer)} l'aller simple en Mercedes Classe E. Comptez ${eur(V_CLASS.prices.cannes.transfer)} en Classe V, ${eur(S_CLASS.prices.cannes.transfer)} en Classe S et ${eur(MAYBACH.prices.cannes.transfer)} en Maybach. Une heure d'attente aux arrivées est incluse, et nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport de Nice à Cannes ?",
        answer: "Comptez 30 minutes environ par l'autoroute quand la route est dégagée. Pendant les festivals et les soirs d'été, prévoyez plus de temps. Votre chauffeur surveille la circulation et choisit le meilleur itinéraire.",
      },
      {
        question: "Puis-je garder mon chauffeur toute la journée à Cannes ?",
        answer: `Oui. Le prix est de ${eur(E_CLASS.prices.cannes.hourly)} de l'heure en Mercedes Classe E, pour quatre heures au minimum, ou de ${eur(E_CLASS.prices.cannes.fullDay)} pour une journée de huit heures. Votre chauffeur attend entre vos rendez-vous, vos déjeuners et vos dîners.`,
      },
      {
        question: "Travaillez-vous pendant le Festival de Cannes ?",
        answer: "Oui. Le festival dure deux semaines chaque mois de mai. Nous prévoyons chaque prise en charge en fonction des fermetures autour du Palais, et beaucoup de clients gardent le même chauffeur du matin au soir.",
      },
      {
        question: "Accueillez-vous les jets privés à l'aéroport de Cannes-Mandelieu ?",
        answer: "Oui. L'aéroport de Cannes-Mandelieu, juste à l'ouest de Cannes, reçoit les jets d'affaires. Nous vous accueillons à l'arrivée et vous donnons le prix du trajet à la réservation.",
      },
      {
        question: "Quelle voiture choisir pour notre groupe à Cannes ?",
        answer: `La Classe E et la Classe S accueillent jusqu'à ${E_CLASS.passengers} passagers. La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages, ce qui convient aux familles et aux équipes de festival. La Maybach est réservée aux grandes soirées.`,
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé à Cannes",
      description: "Indiquez-nous votre vol ou votre train et votre adresse à Cannes. Nous confirmons la voiture et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
  "chauffeur-prive-a-saint-tropez": {
    slug: "chauffeur-prive-a-saint-tropez",
    path: "/fr/chauffeur-prive-a-saint-tropez",
    enPath: townPages["saint-tropez"].path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Saint-Tropez | Kokolimo",
      description: `Chauffeur privé à Saint-Tropez. Aéroport de Nice dès ${eur(E_CLASS.prices["st-tropez"].transfer)}, à l'heure dès ${eur(E_CLASS.prices["st-tropez"].hourly)}. Vieux port, Pampelonne, villas, Les Voiles. Mercedes, 24 h/24.`,
      keywords: [
        "chauffeur privé Saint-Tropez",
        "chauffeur Saint-Tropez",
        "transfert aéroport Nice Saint-Tropez chauffeur",
        "chauffeur Pampelonne",
        "chauffeur à l'heure Saint-Tropez",
      ],
    },
    serviceLabel: "Saint-Tropez",
    heroTitle: "Chauffeur privé à Saint-Tropez",
    heroDescription:
      "Saint-Tropez est à 110 kilomètres environ de l'aéroport Nice Côte d'Azur, au bout de sa presqu'île. Nous vous y conduisons en une heure et demie à deux heures, ou jusqu'à un bateau à Sainte-Maxime quand la circulation d'été est dense. Sur place, vous pouvez garder votre chauffeur à l'heure.",
    heroImageSrc: townPages["saint-tropez"].heroImageSrc,
    heroImageAlt: "Service de chauffeur privé à Saint-Tropez",
    introTitle: "Un chauffeur privé pour tout votre séjour à Saint-Tropez",
    introDescription:
      "Le trajet depuis l'aéroport de Nice est assez long pour que la voiture et le chauffeur comptent. Une fois sur place, la plupart des journées passent par le vieux port, les clubs de plage de Pampelonne et les dîners sur les hauteurs. Nous prévoyons chaque trajet en fonction de la circulation, pour vous éviter les bouchons du golfe.",
    panels: [
      {
        title: "De l'aéroport de Nice à Saint-Tropez",
        text: `Le trajet fait environ 110 kilomètres et dure une heure et demie à deux heures, davantage en juillet et en août. Votre chauffeur vous attend aux arrivées et prend vos bagages. En Mercedes Classe E, un [transfert de l'aéroport de Nice à Saint-Tropez](${frLink("/our-services/transfers/saint-tropez-transfer")}) coûte à partir de ${eur(E_CLASS.prices["st-tropez"].transfer)}, première heure d'attente incluse.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure à Saint-Tropez",
        text: `En été, réserver un [chauffeur à l'heure à Saint-Tropez](${frLink("/our-services/hourly-chauffeur/saint-tropez")}) est souvent plus simple que trouver un taxi. Il coûte ${eur(E_CLASS.prices["st-tropez"].hourly)} de l'heure, ou ${eur(E_CLASS.prices["st-tropez"].fullDay)} la journée. Votre chauffeur vous dépose au Club 55 ou au Nikki Beach et revient à la fin du déjeuner.`,
        theme: "light",
      },
    ],
    story: {
      title: "Saint-Tropez avec un chauffeur, de jour comme de nuit",
      paragraphs: [
        "Saint-Tropez est petite, et une seule route dessert toute la presqu'île. En pleine saison, la route du golfe peut rester bloquée. Votre chauffeur sait quand partir et par où passer. Quand la circulation est au plus fort, nous vous conduisons à Sainte-Maxime et organisons la traversée du golfe en bateau jusqu'au port.",
        "La plupart de nos clients séjournent dans un hôtel ou une villa hors du vieux village. Nous venons vous chercher au Byblos, près de la place des Lices, à La Réserve Ramatuelle ou au Château de la Messardière. De là, votre chauffeur vous emmène aux clubs de plage de Pampelonne et vous ramène.",
        `Beaucoup de clients arrivent par la mer ou passent leurs journées sur un yacht. Votre chauffeur vous attend sur le quai du vieux port. Nous proposons aussi un [transfert yacht à Saint-Tropez](${frLink("/our-services/yacht-transfers/saint-tropez")}) depuis l'aéroport de Nice. Chaque année, fin septembre et début octobre, Les Voiles de Saint-Tropez remplissent le golfe de voiliers classiques et modernes.`,
        `Une [excursion privée au départ de Saint-Tropez](${frLink("/our-services/private-tours/saint-tropez")}) vous emmène dans les villages de Ramatuelle et de Gassin, ou le long de la côte jusqu'à Port-Grimaud. À la fin de votre séjour, nous vous ramenons à l'aéroport de Nice, ou nous vous conduisons à Cannes ou à Monaco.`,
      ],
    },
    practicalTitle: "Où nous vous prenons en charge à Saint-Tropez",
    practicalDescription: "Voici les adresses que nos clients demandent le plus, au bout de la presqu'île, à 110 kilomètres environ de l'aéroport de Nice.",
    practicalDetails: [
      { title: "Le vieux port", text: "Nous vous accueillons sur le quai, devant les yachts et les cafés du port." },
      { title: "Le Byblos et la place des Lices", text: "Nous vous prenons en charge à l'hôtel, à quelques pas de la place, au cœur du village." },
      { title: "Pampelonne", text: "Nous vous déposons à la porte de votre club de plage et revenons vous chercher quand vous êtes prêt." },
      { title: "Ramatuelle et Gassin", text: "Nous vous conduisons dans les villages au-dessus de la baie, pour un déjeuner ou un dîner au coucher du soleil." },
      { title: "Sainte-Maxime", text: "Quand la route du golfe est bloquée, nous vous attendons à l'embarcadère de Sainte-Maxime." },
      { title: "L'aéroport de La Môle", text: "Nous accueillons les vols privés à l'aéroport de La Môle-Saint-Tropez et vous conduisons à votre villa." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur à Saint-Tropez",
    audienceDescription: "Les journées d'été finissent tard et les routes sont lentes : un seul chauffeur pour tout le séjour vous fait gagner des heures.",
    audienceCards: [
      {
        title: "Séjours en villa",
        text: "Vous séjournez dans une villa au-dessus de la baie. Votre chauffeur vous emmène au vieux port, à la plage et au restaurant, puis vous ramène après le dîner.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Icône des séjours en villa",
      },
      {
        title: "Familles et groupes",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. Sur la longue route depuis l'aéroport de Nice, tout le monde voyage dans la même voiture.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Icône des familles et des groupes",
      },
      {
        title: "Yachts et régates",
        text: "Nous vous accueillons sur le quai du vieux port, et nous organisons les journées des Voiles en fonction de la foule.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Icône des yachts et des régates",
      },
    ],
    localLinksTitle: "Nos services à Saint-Tropez",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/transfers/saint-tropez-transfer"),
        label: "Transfert de l'aéroport de Nice à Saint-Tropez",
        description: `Aller simple dès ${eur(E_CLASS.prices["st-tropez"].transfer)}, par la route ou avec un bateau depuis Sainte-Maxime.`,
      },
      {
        href: frLink("/our-services/hourly-chauffeur/saint-tropez"),
        label: "Chauffeur privé à l'heure à Saint-Tropez",
        description: `Dès ${eur(E_CLASS.prices["st-tropez"].hourly)} de l'heure ou ${eur(E_CLASS.prices["st-tropez"].fullDay)} la journée, pour les villas, les plages et les dîners.`,
      },
      {
        href: frLink("/our-services/private-tours/saint-tropez"),
        label: "Excursions privées au départ de Saint-Tropez",
        description: "Ramatuelle, Gassin, Port-Grimaud et la côte.",
      },
      {
        href: frLink("/our-services/yacht-transfers/saint-tropez"),
        label: "Transfert yacht à Saint-Tropez",
        description: "De l'aéroport de Nice au quai du vieux port.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé de l'aéroport de Nice à Saint-Tropez ?",
        answer: `Le prix commence à ${eur(E_CLASS.prices["st-tropez"].transfer)} l'aller simple en Mercedes Classe E. Comptez ${eur(V_CLASS.prices["st-tropez"].transfer)} en Classe V, ${eur(S_CLASS.prices["st-tropez"].transfer)} en Classe S et ${eur(MAYBACH.prices["st-tropez"].transfer)} en Maybach. Une heure d'attente aux arrivées est incluse, et nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport de Nice à Saint-Tropez ?",
        answer: "Comptez une heure et demie à deux heures par la route, pour environ 110 kilomètres. En juillet et en août, la circulation autour du golfe peut rallonger nettement le trajet. Nous choisissons l'heure de départ pour éviter le pire.",
      },
      {
        question: "Existe-t-il un trajet plus rapide que la route en été ?",
        answer: "Oui. Nous pouvons vous conduire à Sainte-Maxime et organiser la traversée du golfe en bateau jusqu'au port. Le bateau évite les bouchons de l'été.",
      },
      {
        question: "Puis-je garder le même chauffeur toute la journée à Saint-Tropez ?",
        answer: `Oui. Le prix est de ${eur(E_CLASS.prices["st-tropez"].hourly)} de l'heure en Mercedes Classe E, pour quatre heures au minimum, ou de ${eur(E_CLASS.prices["st-tropez"].fullDay)} pour une journée de huit heures. Votre chauffeur vous emmène à la plage, au port et au dîner, et attend entre deux trajets.`,
      },
      {
        question: "Accueillez-vous les vols à l'aéroport de La Môle ?",
        answer: "Oui. Nous accueillons les vols privés à l'aéroport de La Môle-Saint-Tropez et vous conduisons à votre hôtel ou à votre villa. Nous vous donnons le prix à la réservation.",
      },
      {
        question: "Quelle voiture choisir pour le long trajet depuis Nice ?",
        answer: `La Classe E et la Classe S accueillent chacune jusqu'à ${E_CLASS.passengers} passagers. La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages, ce qui convient aux familles et aux groupes. La Maybach est la plus confortable pour tout le trajet.`,
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé à Saint-Tropez",
      description: "Indiquez-nous votre vol et votre adresse à Saint-Tropez. Nous confirmons la voiture, l'itinéraire et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
  "chauffeur-prive-a-saint-jean-cap-ferrat": {
    slug: "chauffeur-prive-a-saint-jean-cap-ferrat",
    path: "/fr/chauffeur-prive-a-saint-jean-cap-ferrat",
    enPath: townPages["saint-jean-cap-ferrat"].path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Saint-Jean-Cap-Ferrat | Kokolimo",
      description: `Chauffeur privé à Saint-Jean-Cap-Ferrat. Aéroport de Nice dès ${eur(capFerrat("mercedes-e"))}, à l'heure dès ${eur(HOURLY)}. Villas, Grand-Hôtel, port de Saint-Jean. Mercedes, 24 h/24.`,
      keywords: [
        "chauffeur privé Saint-Jean-Cap-Ferrat",
        "chauffeur privé Cap Ferrat",
        "chauffeur Cap Ferrat",
        "transfert aéroport Nice Cap Ferrat chauffeur",
        "chauffeur villa Cap Ferrat",
      ],
    },
    serviceLabel: "Cap-Ferrat",
    heroTitle: "Chauffeur privé à Saint-Jean-Cap-Ferrat",
    heroDescription:
      "Saint-Jean-Cap-Ferrat est à 25 minutes environ à l'est de l'aéroport Nice Côte d'Azur, après Villefranche. La presqu'île est calme et résidentielle, avec ses villas derrière leurs grilles, quelques hôtels et des yachts au mouillage dans ses baies. Nous vous conduisons jusqu'à la porte, en toute discrétion.",
    heroImageSrc: townPages["saint-jean-cap-ferrat"].heroImageSrc,
    heroImageAlt: "Service de chauffeur privé sur la presqu'île du cap Ferrat",
    introTitle: "Un chauffeur discret sur la presqu'île du cap Ferrat",
    introDescription:
      "La plupart de nos clients au cap Ferrat séjournent dans une villa privée ou dans l'un des hôtels de la presqu'île. Nous vous accueillons à l'aéroport et vous conduisons par la côte. Nous restons ensuite avec vous à l'heure, pour un déjeuner à Beaulieu, un dîner à Villefranche ou une journée à Monaco.",
    panels: [
      {
        title: "De l'aéroport de Nice au cap Ferrat",
        text: `Le trajet dure 25 minutes environ par la côte, après Villefranche. Votre chauffeur vous attend aux arrivées et porte vos bagages jusqu'à la voiture. Un [transfert de l'aéroport de Nice au cap Ferrat](${frLink("/our-services/transfers/saint-jean-cap-ferrat-transfer")}) coûte à partir de ${eur(capFerrat("mercedes-e"))} en Mercedes Classe E, ou ${eur(capFerrat("mercedes-v"))} en Classe V pour ${V_CLASS.passengers} passagers au plus.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure depuis le cap Ferrat",
        text: `Monaco, Èze et Nice sont tout près de la presqu'île. Un [chauffeur privé à l'heure](${frLink("/our-services/hourly-chauffeur")}) coûte ${eur(HOURLY)} de l'heure, ou ${eur(FULL_DAY)} la journée. Votre chauffeur attend pendant votre déjeuner, vos achats ou vos visites, puis vous ramène.`,
        theme: "light",
      },
    ],
    story: {
      title: "Se déplacer au cap Ferrat",
      paragraphs: [
        "Les routes de la presqu'île sont étroites, et il y a très peu de places pour se garer. La plupart des villas se trouvent derrière une grille, souvent au bout d'un chemin tranquille. Votre chauffeur connaît le chemin et s'arrête devant votre portail : vous n'attendez jamais au bord de la route.",
        "Nous venons vous chercher au Grand-Hôtel du Cap-Ferrat, à La Voile d'Or au-dessus du petit port de Saint-Jean, ou à votre villa. La villa Ephrussi de Rothschild et ses jardins sont à quelques minutes.",
        `Beaucoup de yachts mouillent dans les baies autour de la presqu'île, ou dans la rade de Villefranche, juste à côté. Nous vous conduisons jusqu'au quai où vous attend votre annexe. Nos [transferts yacht](${frLink("/our-services/yacht-transfers")}) desservent tous les ports de la Côte d'Azur, de Monaco à Saint-Tropez.`,
        `Le cap Ferrat se trouve entre Nice et Monaco. Beaulieu-sur-Mer est juste à côté, [Villefranche-sur-Mer](${frLink("/our-services/transfers/villefranche-transfer")}) est de l'autre côté de la rade, et [Èze](${frLink("/our-services/transfers/eze-transfer")}) domine la côte depuis sa colline. Monte-Carlo est à courte distance vers l'est, et notre [chauffeur privé à Monaco](${frLink("/private-driver/monaco")}) peut vous y accompagner pour la journée.`,
      ],
    },
    practicalTitle: "Où nous vous prenons en charge au cap Ferrat",
    practicalDescription: "La presqu'île est petite, et chacune de ces adresses est à 25 minutes environ de l'aéroport de Nice.",
    practicalDetails: [
      { title: "Le Grand-Hôtel du Cap-Ferrat", text: "Nous vous attendons à l'entrée de l'hôtel, au-dessus de la mer." },
      { title: "La Voile d'Or et le port de Saint-Jean", text: "Nous vous prenons en charge à l'hôtel ou sur le quai du petit port de Saint-Jean." },
      { title: "Les villas privées", text: "Nous montons jusqu'à votre portail et vous aidons avec les bagages, où que soit votre villa sur la presqu'île." },
      { title: "La villa Ephrussi de Rothschild", text: "Nous vous déposons à la villa pour visiter la maison et les jardins, et revenons vous chercher à la fin." },
      { title: "La plage de la Paloma", text: "Nous vous déposons près de la plage, à quelques pas du port de Saint-Jean." },
      { title: "Beaulieu-sur-Mer et Villefranche", text: "Nous venons aussi vous chercher dans les deux villes, de part et d'autre de la presqu'île." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur au cap Ferrat",
    audienceDescription: "Au cap Ferrat, nos clients veulent une arrivée discrète et un chauffeur qui connaît les petites routes.",
    audienceCards: [
      {
        title: "Propriétaires et invités de villas",
        text: "Vous arrivez dans une villa privée. Votre chauffeur vous accueille à l'aéroport, vous conduit jusqu'au portail et revient pour votre départ.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Icône des séjours en villa",
      },
      {
        title: "Familles et groupes",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. Dès ${eur(capFerrat("mercedes-v"))}, toute la famille vient de l'aéroport de Nice dans la même voiture.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Icône des familles et des groupes",
      },
      {
        title: "Hôtels et yachts",
        text: "Nous vous conduisons au Grand-Hôtel, à La Voile d'Or ou au quai où vous attend votre annexe.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Icône des hôtels et des yachts",
      },
    ],
    localLinksTitle: "Nos services autour du cap Ferrat",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/transfers/saint-jean-cap-ferrat-transfer"),
        label: "Transfert de l'aéroport de Nice au cap Ferrat",
        description: `Aller simple dès ${eur(capFerrat("mercedes-e"))}. Le trajet dure 25 minutes environ par la côte.`,
      },
      {
        href: frLink("/our-services/transfers/villefranche-transfer"),
        label: "Transfert de l'aéroport de Nice à Villefranche",
        description: "La ville et sa rade, à côté de la presqu'île.",
      },
      {
        href: frLink("/our-services/transfers/eze-transfer"),
        label: "Transfert de l'aéroport de Nice à Èze",
        description: "Le village perché au-dessus du cap Ferrat.",
      },
      {
        href: frLink("/our-services/hourly-chauffeur"),
        label: "Chauffeur privé à l'heure",
        description: `Dès ${eur(HOURLY)} de l'heure ou ${eur(FULL_DAY)} la journée, avec le même chauffeur.`,
      },
      {
        href: frLink("/our-services/private-tours/monaco"),
        label: "Excursion privée à Monaco et Èze",
        description: "Une journée à courte distance vers l'est, avec le même chauffeur.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé de l'aéroport de Nice au cap Ferrat ?",
        answer: `Le prix commence à ${eur(capFerrat("mercedes-e"))} l'aller simple en Mercedes Classe E, ou ${eur(capFerrat("mercedes-v"))} en Classe V pour ${V_CLASS.passengers} passagers au plus. Une heure d'attente aux arrivées est incluse, et nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport de Nice au cap Ferrat ?",
        answer: "Comptez 25 minutes environ par la côte, après Villefranche. En été, prévoyez un peu plus de temps.",
      },
      {
        question: "Pouvez-vous nous conduire jusqu'à notre villa ?",
        answer: "Oui. Nous montons jusqu'à votre portail, où que soit votre villa sur la presqu'île, et nous vous aidons avec les bagages.",
      },
      {
        question: "Puis-je garder le chauffeur toute une journée ?",
        answer: `Oui. Le prix est de ${eur(HOURLY)} de l'heure en Mercedes Classe E, pour quatre heures au minimum, ou de ${eur(FULL_DAY)} pour une journée de huit heures. Beaucoup de clients s'en servent pour une journée à Monaco ou à Èze.`,
      },
      {
        question: "Conduisez-vous les passagers jusqu'aux yachts au mouillage ?",
        answer: "Oui. Nous vous conduisons jusqu'au quai où vous attend votre annexe, au cap Ferrat ou à Villefranche.",
      },
      {
        question: "Quelle voiture réserver pour le cap Ferrat ?",
        answer: `La Classe E accueille jusqu'à ${E_CLASS.passengers} passagers, et la Classe V jusqu'à ${V_CLASS.passengers} avec leurs bagages. Demandez-nous si vous souhaitez la Classe S ou la Maybach.`,
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé au cap Ferrat",
      description: "Indiquez-nous votre vol et le nom de votre villa ou de votre hôtel. Nous confirmons la voiture et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
  "chauffeur-prive-a-nice": {
    slug: "chauffeur-prive-a-nice",
    path: "/fr/chauffeur-prive-a-nice",
    enPath: townPages.nice.path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Nice | Kokolimo",
      description: `Chauffeur privé à Nice. De l'aéroport au centre dès ${eur(E_CLASS.prices.nice.transfer)}, à l'heure dès ${eur(E_CLASS.prices.nice.hourly)}. Hôtels de la Promenade des Anglais, vieux Nice, excursions. Mercedes, 24 h/24.`,
      keywords: [
        "chauffeur privé Nice",
        "chauffeur Nice",
        "chauffeur privé aéroport Nice",
        "chauffeur à l'heure Nice",
      ],
    },
    serviceLabel: "Nice",
    heroTitle: "Chauffeur privé à Nice",
    heroDescription:
      "L'aéroport Nice Côte d'Azur est en bord de mer, à 7 kilomètres environ à l'ouest du centre-ville. Votre chauffeur vous attend aux arrivées et vous conduit par la Promenade des Anglais jusqu'à votre hôtel ou votre appartement. Ensuite, le même chauffeur peut vous emmener partout sur la Côte d'Azur.",
    heroImageSrc: townPages.nice.heroImageSrc,
    heroImageAlt: "Service de chauffeur privé sur la Promenade des Anglais à Nice",
    introTitle: "Votre chauffeur privé à Nice, de l'aéroport au vieux Nice",
    introDescription:
      "Nice est la porte d'entrée de la Côte d'Azur, et la plupart de nos trajets commencent ici. Nous assurons le court trajet depuis l'aéroport, restons avec vous à l'heure en ville, vous emmenons en excursion le long de la côte et accueillons les vols tardifs.",
    panels: [
      {
        title: "De l'aéroport de Nice à votre hôtel",
        text: `Le trajet jusqu'au centre fait 7 kilomètres environ par le bord de mer. En dehors des heures de pointe, comptez 15 à 20 minutes. Votre chauffeur suit votre vol et vous attend dans le hall des arrivées du terminal 1 ou 2. En Mercedes Classe E, un [transfert depuis l'aéroport de Nice](${frLink("/our-services/transfers/nice-airport-transfer")}) jusqu'en ville coûte à partir de ${eur(E_CLASS.prices.nice.transfer)}, première heure d'attente incluse.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure à Nice",
        text: `Un [chauffeur à l'heure à Nice](${frLink("/our-services/hourly-chauffeur/nice")}) coûte ${eur(E_CLASS.prices.nice.hourly)} de l'heure, ou ${eur(E_CLASS.prices.nice.fullDay)} la journée. Il convient aux rendez-vous, au shopping avenue Jean-Médecin et aux dîners dans le vieux Nice. Votre chauffeur attend tout près entre deux arrêts.`,
        theme: "light",
      },
    ],
    story: {
      title: "Une journée à Nice avec un chauffeur",
      paragraphs: [
        "La plupart des grands hôtels de Nice bordent la Promenade des Anglais. Nous vous déposons à la porte du Negresco et de sa coupole rose, ou de n'importe quel hôtel du front de mer. Il est difficile de se garer dans le centre : votre chauffeur attend tout près ou revient dès que vous l'appelez.",
        "Le vieux Nice est un dédale de ruelles, en grande partie fermées aux voitures. Nous vous déposons à son entrée, près du cours Saleya et de ses marchés, et revenons vous y chercher après le déjeuner. Le port Lympia est à quelques minutes à pied, vers l'est.",
        "Nice a ses grands rendez-vous. Le Carnaval de Nice anime la ville en février, et le Nice Jazz Festival arrive en juillet. Nous prévoyons chaque prise en charge en fonction des rues fermées.",
        `Beaucoup de clients font de Nice leur point de départ. Une [excursion privée au départ de Nice](${frLink("/our-services/private-tours/nice")}) vous emmène pour la journée à Èze et à [Monaco](${frLink("/private-driver/monaco")}), ou à Saint-Paul-de-Vence. Nous vous conduisons aussi à [Cannes](${frLink("/private-driver/cannes")}) et tout le long de la côte. Nos chauffeurs accueillent aussi les vols qui atterrissent tard.`,
      ],
    },
    practicalTitle: "Où nous vous prenons en charge à Nice",
    practicalDescription: "Nice est compacte, et chacune de ces adresses est à courte distance de l'aéroport.",
    practicalDetails: [
      { title: "L'aéroport Nice Côte d'Azur", text: "Nous vous attendons dans le hall des arrivées du terminal 1 ou 2, avec une pancarte à votre nom." },
      { title: "La Promenade des Anglais", text: "Nous vous prenons en charge au Negresco ou dans n'importe quel hôtel du front de mer." },
      { title: "Le vieux Nice et le cours Saleya", text: "Nous vous attendons à l'entrée du vieux Nice, là où les voitures peuvent encore s'arrêter." },
      { title: "Le port Lympia", text: "Nous vous accueillons au port quand vous arrivez en yacht ou en ferry." },
      { title: "La gare Nice-Ville", text: "Nous vous attendons à la gare principale, en centre-ville." },
      { title: "Les collines de Nice", text: "Nous venons vous chercher dans les villas et les résidences des collines autour de la ville." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur à Nice",
    audienceDescription: "La plupart des séjours sur la Côte d'Azur commencent à Nice, et un chauffeur rend la première heure facile.",
    audienceCards: [
      {
        title: "Vols tardifs et matinaux",
        text: "Votre vol atterrit à minuit ou part à l'aube. Votre chauffeur est là, et nous suivons le vol si l'horaire change.",
        icon: "/assets/icons/services/clock.webp",
        iconAlt: "Icône des vols tardifs",
      },
      {
        title: "Familles et groupes",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages. De l'aéroport au centre, elle coûte à partir de ${eur(V_CLASS.prices.nice.transfer)}.`,
        icon: "/assets/icons/services/hand.webp",
        iconAlt: "Icône des familles et des groupes",
      },
      {
        title: "Voyages d'affaires",
        text: "Vous avez des rendez-vous en ville ou à Sophia Antipolis. Un seul chauffeur vous conduit partout, puis vous ramène à l'aéroport.",
        icon: "/assets/icons/services/suit-case.webp",
        iconAlt: "Icône des voyages d'affaires",
      },
    ],
    localLinksTitle: "Nos services à Nice",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/transfers/nice-airport-transfer"),
        label: "Transfert depuis l'aéroport de Nice",
        description: `Jusqu'au centre dès ${eur(E_CLASS.prices.nice.transfer)}, avec accueil aux arrivées.`,
      },
      {
        href: frLink("/our-services/hourly-chauffeur/nice"),
        label: "Chauffeur privé à l'heure à Nice",
        description: `Dès ${eur(E_CLASS.prices.nice.hourly)} de l'heure ou ${eur(E_CLASS.prices.nice.fullDay)} la journée, avec le même chauffeur.`,
      },
      {
        href: frLink("/our-services/private-tours/nice"),
        label: "Excursions privées au départ de Nice",
        description: "Èze et Monaco, Saint-Paul-de-Vence et la côte.",
      },
      {
        href: frLink("/our-services/yacht-transfers/nice-airport"),
        label: "Transferts yacht depuis l'aéroport de Nice",
        description: "De votre vol jusqu'au quai de n'importe quel port de la Côte d'Azur.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé de l'aéroport de Nice au centre-ville ?",
        answer: `Le prix commence à ${eur(E_CLASS.prices.nice.transfer)} l'aller simple en Mercedes Classe E. Comptez ${eur(V_CLASS.prices.nice.transfer)} en Classe V, ${eur(S_CLASS.prices.nice.transfer)} en Classe S et ${eur(MAYBACH.prices.nice.transfer)} en Maybach. Une heure d'attente aux arrivées est incluse, et nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport au centre de Nice ?",
        answer: "Il fait 7 kilomètres environ par le bord de mer. En dehors des heures de pointe, comptez 15 à 20 minutes.",
      },
      {
        question: "Puis-je réserver un chauffeur pour toute une journée à Nice ?",
        answer: `Oui. Le prix est de ${eur(E_CLASS.prices.nice.hourly)} de l'heure en Mercedes Classe E, pour quatre heures au minimum, ou de ${eur(E_CLASS.prices.nice.fullDay)} pour une journée de huit heures. Votre chauffeur vous attend entre vos rendez-vous, vos achats et vos restaurants.`,
      },
      {
        question: "Accueillez-vous les vols qui arrivent tard le soir ?",
        answer: "Oui. Nous suivons votre vol, et votre chauffeur vous attend aux arrivées quelle que soit l'heure. Une heure d'attente est incluse.",
      },
      {
        question: "Pouvez-vous nous emmener de Nice à Monaco ou à Cannes pour la journée ?",
        answer: "Oui. Réservez un chauffeur à l'heure, ou une excursion privée qui vous emmène le long de la côte et vous ramène à votre hôtel à Nice.",
      },
      {
        question: "Quelle voiture choisir à Nice ?",
        answer: `La Classe E et la Classe S accueillent chacune jusqu'à ${E_CLASS.passengers} passagers. La Classe V accueille jusqu'à ${V_CLASS.passengers} passagers avec leurs bagages, ce qui convient aux familles et aux groupes. La Maybach est réservée aux grandes occasions.`,
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé à Nice",
      description: "Indiquez-nous votre vol et votre adresse à Nice. Nous confirmons la voiture et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
  "chauffeur-prive-a-chamonix": {
    slug: "chauffeur-prive-a-chamonix",
    path: "/fr/chauffeur-prive-a-chamonix",
    enPath: townPages.chamonix.path,
    locale: "fr",
    metadata: {
      title: "Chauffeur privé à Chamonix | Kokolimo",
      description: `Chauffeur privé à Chamonix dès ${eur(HOURLY)} de l'heure ou ${eur(FULL_DAY)} la journée : hôtel, chalet, remontées mécaniques et Megève. Prix fixe avant la réservation.`,
      keywords: [
        "chauffeur privé Chamonix",
        "chauffeur Chamonix",
        "chauffeur privé Mont-Blanc",
        "Nice Chamonix avec chauffeur",
        "chauffeur ski Chamonix",
      ],
    },
    serviceLabel: "Chamonix",
    heroTitle: "Chauffeur privé à Chamonix",
    heroDescription:
      "Votre chauffeur privé vous conduit à votre hôtel, à votre chalet ou au pied des remontées mécaniques. Vous pouvez garder le même chauffeur quelques heures ou toute la journée.",
    heroImageSrc: townPages.chamonix.heroImageSrc,
    heroImageAlt: "Service de chauffeur privé à Chamonix",
    introTitle: "Ce que fait votre chauffeur à Chamonix",
    introDescription:
      "Nous vous conduisons depuis la Côte d'Azur, restons avec vous à l'heure et vous emmenons dans les villages autour du Mont-Blanc. Vous n'avez ni à conduire sur la neige, ni à chercher une place.",
    panels: [
      {
        title: "De Nice à Chamonix",
        text: `Le trajet depuis l'aéroport de Nice dure environ cinq à six heures, selon la circulation et la neige. C'est un [transfert longue distance](${frLink("/our-services/transfers/long-distance-transfer")}) avec un seul chauffeur, sans changement en route. Envoyez-nous vos dates : nous vous donnons un prix fixe avant la réservation.`,
        theme: "dark",
      },
      {
        title: "Un chauffeur à l'heure à Chamonix",
        text: `Un [chauffeur à l'heure à Chamonix](${frLink("/our-services/hourly-chauffeur/chamonix")}) coûte à partir de ${eur(HOURLY)} de l'heure, ou ${eur(FULL_DAY)} pour une journée de huit heures. Votre chauffeur vous attend pendant le ski, le repas ou les achats.`,
        theme: "light",
      },
    ],
    story: {
      title: "Se déplacer à Chamonix avec un chauffeur privé",
      paragraphs: [
        "En hiver, les routes peuvent être verglacées et les parkings se remplissent tôt. Nos voitures sont équipées pour les routes de montagne en hiver. Votre chauffeur vous dépose près des remontées et revient quand vous avez fini.",
        `Chamonix est aussi un bon point de départ pour une excursion. Une [excursion privée à Chamonix](${frLink("/our-services/private-tours/chamonix")}) passe par les points de vue sur le Mont-Blanc ou continue jusqu'à Annecy. Vous pouvez aussi visiter [Megève](${frLink("/our-services/hourly-chauffeur/megeve")}) ou [Courchevel](${frLink("/our-services/hourly-chauffeur/courchevel")}) avec le même chauffeur.`,
      ],
    },
    practicalTitle: "Où nous vous conduisons à Chamonix",
    practicalDescription: "Voici les lieux que les visiteurs demandent le plus.",
    practicalDetails: [
      { title: "Votre hôtel ou votre chalet", text: "Nous venons vous chercher à la porte et nous portons vos bagages et vos skis." },
      { title: "L'aiguille du Midi", text: "Nous vous déposons au téléphérique et nous vous y retrouvons à la descente." },
      { title: "La Mer de Glace", text: "Nous vous conduisons à la gare du petit train qui monte au glacier." },
      { title: "Le centre-ville", text: "Nous vous laissons près des boutiques et des restaurants, puis nous vous ramenons après le dîner." },
    ],
    audienceTitle: "Ils réservent",
    audienceAccent: "un chauffeur à Chamonix",
    audienceDescription: "Un chauffeur est surtout utile quand vous voyagez avec des skis, des enfants ou un groupe.",
    audienceCards: [
      {
        title: "Vacances au ski",
        text: `La Classe V accueille jusqu'à ${V_CLASS.passengers} personnes avec leurs skis et leurs bagages.`,
        icon: "/assets/icons/services/mountain.webp",
        iconAlt: "Icône des vacances au ski",
      },
      {
        title: "Familles",
        text: "Tout le monde voyage ensemble, et personne n'a à conduire après une longue journée dans la neige.",
        icon: "/assets/icons/services/multiple-suit-case.webp",
        iconAlt: "Icône des voyages en famille",
      },
      {
        title: "Soirées",
        text: "Votre chauffeur vous attend pendant le dîner à Chamonix ou à Megève, puis vous ramène.",
        icon: "/assets/icons/services/star.webp",
        iconAlt: "Icône des soirées",
      },
    ],
    localLinksTitle: "Nos services à Chamonix",
    localLinksDescription: "Chaque service a sa page, avec ses prix et ses détails.",
    localLinks: [
      {
        href: frLink("/our-services/hourly-chauffeur/chamonix"),
        label: "Chauffeur privé à l'heure à Chamonix",
        description: `Dès ${eur(HOURLY)} de l'heure ou ${eur(FULL_DAY)} la journée, avec le même chauffeur.`,
      },
      {
        href: frLink("/our-services/private-tours/chamonix"),
        label: "Excursion privée à Chamonix",
        description: "Découvrez les points de vue sur le Mont-Blanc et les villages autour de Chamonix.",
      },
      {
        href: frLink("/our-services/transfers/long-distance-transfer"),
        label: "Transfert longue distance",
        description: "Voyagez de l'aéroport de Nice aux Alpes avec un seul chauffeur.",
      },
      {
        href: frLink("/our-services/hourly-chauffeur/megeve"),
        label: "Chauffeur privé à l'heure à Megève",
        description: "Gardez un chauffeur pendant votre séjour à Megève.",
      },
    ],
    faq: [
      {
        question: "Combien coûte un chauffeur privé à Chamonix ?",
        answer: `Une Mercedes Classe E coûte ${eur(HOURLY)} de l'heure, pour quatre heures au minimum, ou ${eur(FULL_DAY)} pour une journée de huit heures. Nous confirmons le prix par écrit avant la réservation.`,
      },
      {
        question: "Combien de temps dure le trajet de l'aéroport de Nice à Chamonix ?",
        answer: "Comptez environ cinq à six heures par la route. Cela dépend de l'itinéraire, de la circulation et de la neige.",
      },
      {
        question: "Pouvez-vous venir me chercher dans un autre aéroport ?",
        answer: "Envoyez-nous votre vol et votre adresse à Chamonix. Nous vous disons si c'est possible et nous vous donnons un prix fixe avant la réservation.",
      },
      {
        question: "Pouvons-nous emporter nos skis ?",
        answer: `Oui. La Classe V transporte jusqu'à ${V_CLASS.passengers} passagers avec leurs skis et leurs bagages. Dites-nous combien de paires vous avez.`,
      },
      {
        question: "Puis-je annuler ma réservation ?",
        answer: "Oui. L'annulation est sans frais jusqu'à cinq jours avant la prise en charge. Passé ce délai, le prix total est dû.",
      },
    ],
    cta: {
      title: "Réservez votre chauffeur privé à Chamonix",
      description: "Indiquez-nous vos dates et votre adresse à Chamonix. Nous confirmons la voiture et le prix fixe avant la réservation.",
      buttonText: "Obtenir mon devis",
      buttonHref: "/fr#book",
    },
    bookingReasons: true,
  },
});
