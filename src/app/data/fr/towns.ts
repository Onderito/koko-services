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
});
