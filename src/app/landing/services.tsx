// "What We Offer", laid out as Anti's "Find Your Perfect Ride" (IMG_8800): white section, heading on the left,
// photo cards with the picture inset, a gold arrow and a gold pill. The heading names the service and the towns, the
// intro the airport and the towns served, and each card its destinations and starting prices (data/vehicles.tsx).
// The French home (/fr) passes locale="fr": the same cards in French, linking to the French service pages.

import Link from "next/link";
import { homeServiceCards } from "../data/service-pages";
import { frLink } from "../data/i18n/addresses";
import { eur } from "../data/i18n/fr-helpers";
import { startingPrices } from "../data/vehicles";
import { AntiCard, AntiHeading, AntiSection, GoldArrow } from "../ui/anti";
import ArrowButton from "../ui/arrow-button";

const TEXT = {
  en: {
    title: "Private driver services in Nice, Monaco, Cannes and Saint-Tropez",
    intro: "From Nice Côte d'Azur Airport to Monaco, Cannes, Antibes and Saint-Tropez, in a Mercedes with your own driver, 24 hours a day.",
    cards: homeServiceCards,
    imageAlt: (title: string) => `${title}: luxury chauffeur service on the French Riviera`,
    imageLink: (title: string) => `open ${title} service details`,
    exploreLabel: (title: string) => `explore the ${title} service`,
    explore: "Explore more",
    exploreHidden: (title: string) => ` about ${title}`,
    book: "Book now",
    bookHref: "/contact-me",
    bookLabel: (title: string) => `request a quote for ${title}`,
  },
  fr: {
    title: "Nos services de chauffeur privé à Nice, Monaco, Cannes et Saint-Tropez",
    intro: "De l'aéroport Nice Côte d'Azur à Monaco, Cannes, Antibes et Saint-Tropez, en Mercedes avec votre chauffeur, 24 h/24.",
    cards: [
      {
        title: "Transferts aéroport",
        kicker: "Aéroport et longue distance",
        description: `Nous vous conduisons de l'aéroport Nice Côte d'Azur jusqu'à votre porte. Les prix commencent à ${eur(startingPrices.transfer("nice"))} pour Nice, ${eur(startingPrices.transfer("antibes"))} pour Antibes, ${eur(Math.min(startingPrices.transfer("cannes"), startingPrices.transfer("monaco")))} pour Cannes ou Monaco et ${eur(startingPrices.transfer("st-tropez"))} pour Saint-Tropez. Votre chauffeur suit votre vol et vous attend aux arrivées avec une pancarte à votre nom, et la première heure d'attente est incluse.`,
        image: homeServiceCards[0].image,
        link: frLink(homeServiceCards[0].link),
      },
      {
        title: "Chauffeur privé à l'heure",
        kicker: "À l'heure ou à la journée",
        description: `Votre chauffeur reste avec vous dès ${eur(startingPrices.hourly)} de l'heure ou ${eur(startingPrices.fullDay)} la journée à Nice, Cannes, Monaco et Saint-Tropez, pour vos rendez-vous, achats, déjeuners et plages privées. L'hiver, nous roulons aussi à Courchevel, Megève et Chamonix.`,
        image: homeServiceCards[1].image,
        link: frLink(homeServiceCards[1].link),
      },
      {
        title: "Excursions privées",
        kicker: "Côte d'Azur et Alpes",
        description: `Excursions à la journée avec votre chauffeur : Monaco et Èze, Cannes et Antibes, Saint-Paul-de-Vence ou Saint-Tropez ; quatre heures à Monaco ou une journée de huit heures à Monaco et Èze, dès ${eur(startingPrices.hourly)} de l'heure.`,
        image: homeServiceCards[2].image,
        link: frLink(homeServiceCards[2].link),
      },
    ],
    imageAlt: (title: string) => `${title} : chauffeur privé sur la Côte d'Azur`,
    imageLink: (title: string) => `ouvrir la page ${title}`,
    exploreLabel: (title: string) => `découvrir le service ${title}`,
    explore: "En savoir plus",
    exploreHidden: (title: string) => ` sur ${title}`,
    book: "Réserver",
    bookHref: frLink("/contact-me"),
    bookLabel: (title: string) => `demander un devis pour ${title}`,
  },
};

export default function Services({ locale }: { locale?: "fr" }) {
  const t = TEXT[locale ?? "en"];
  return (
    <AntiSection tone="white" labelledBy="services-title">
      <AntiHeading id="services-title" title={t.title} intro={t.intro} />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {t.cards.map(card => (
          <AntiCard
            key={card.title}
            href={card.link}
            image={card.image}
            imageAlt={t.imageAlt(card.title)}
            imageLinkLabel={t.imageLink(card.title)}
            imageSizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
          >
            <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#101828]">
              {/* The whole card opens the service page; "Book now" stays its own button above this link. */}
              <Link href={card.link} className="transition-colors after:absolute after:inset-0 after:rounded-[10px] after:content-[''] group-hover:text-[#9a7a3e]">
                {card.title}
              </Link>
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#667085]">{card.description}</p>
            <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-6">
              <Link href={card.link} aria-label={t.exploreLabel(card.title)} className="inline-flex items-center gap-3 text-[15px] font-semibold text-[#101828]">
                <GoldArrow />
                {t.explore}
                <span className="sr-only">{t.exploreHidden(card.title)}</span>
              </Link>
              <ArrowButton text={t.book} href={t.bookHref} size="sm" aria-label={t.bookLabel(card.title)} />
            </div>
          </AntiCard>
        ))}
      </div>
    </AntiSection>
  );
}
