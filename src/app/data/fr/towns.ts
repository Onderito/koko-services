// The French "Chauffeur privé à <ville>" pages, twins of the English town pages (data/town-pages.ts), served at
// /fr/chauffeur-prive-a-<ville>. Same facts as the English page (times, places, events), in short, complete sentences;
// prices read from the price list (data/vehicles.tsx) and written the French way ("150 €"); links inside the text
// ("[mots](/chemin)") and the link cards go to the French pages (frLink), never to the English articles.

import { startingPrices } from "../vehicles";
import { townPages } from "../town-pages";
import type { ServicePageConfig } from "../service-pages";
import { frLink } from "../i18n/addresses";
import { eur, E_CLASS, V_CLASS, S_CLASS, MAYBACH, frenchSpacing } from "../i18n/fr-helpers";

const HOURLY = startingPrices.hourly;
const FULL_DAY = startingPrices.fullDay;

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
        `Le [Grand Prix de Monaco](${frLink("/our-services/events/monaco-grand-prix")}) en mai et le [Monaco Yacht Show](${frLink("/our-services/events/monaco-yacht-show")}) en septembre ferment des rues et remplissent les hôtels. Nous prévoyons chaque prise en charge en fonction des fermetures. Ces jours-là, mieux vaut garder le même chauffeur du matin au soir.`,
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
        description: "Chaque mois de mai, nous organisons vos journées autour des fermetures du circuit.",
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
});
