// "Where we drive": one line and one link for each town that has its own private driver page, with the drive time from
// Nice Airport and the starting price (data/vehicles.tsx). The English home links to /private-driver, the page on how to
// book; the French home (/fr) passes locale="fr" and links to the French town pages and to its own booking steps.

import Link from "next/link";
import { frLink } from "../data/i18n/addresses";
import { eur } from "../data/i18n/fr-helpers";
import { routeStartingPrices, startingPrices } from "../data/vehicles";
import { AntiHeading, AntiSection, AntiTextLink, GoldArrow } from "../ui/anti";

const from = startingPrices.transfer;
const capFerrat = Math.min(...routeStartingPrices["cap-ferrat"].prices.map(p => p.transfer));

const TEXT = {
  en: {
    title: "Where we drive",
    intro: "Your driver can pick you up in any of these towns, or take you there from Nice Airport.",
    link: { text: "How to book a private driver", href: "/private-driver" },
    towns: [
      { href: "/private-driver/nice", label: "Private driver in Nice", text: `The city is 15 to 20 minutes from the airport. Prices start at €${from("nice")}.` },
      { href: "/private-driver/monaco", label: "Private driver in Monaco", text: `Monaco is 30 to 40 minutes from Nice Airport. Prices start at €${from("monaco")}.` },
      { href: "/private-driver/cannes", label: "Private driver in Cannes", text: `Cannes is about 30 minutes from Nice Airport. Prices start at €${from("cannes")}.` },
      { href: "/private-driver/saint-tropez", label: "Private driver in Saint-Tropez", text: `The drive from Nice Airport takes an hour and a half to two hours. Prices start at €${from("st-tropez")}.` },
      { href: "/private-driver/saint-jean-cap-ferrat", label: "Private driver in Saint-Jean-Cap-Ferrat", text: `The peninsula is about 25 minutes from Nice Airport. Prices start at €${capFerrat}.` },
      { href: "/private-driver/chamonix", label: "Private driver in Chamonix", text: `We drive you to your hotel, your chalet or the ski lifts. Prices start at €${startingPrices.hourly} an hour.` },
    ],
  },
  fr: {
    title: "Où nous vous conduisons",
    intro: "Votre chauffeur vient vous chercher dans chacune de ces villes, ou vous y conduit depuis l'aéroport de Nice.",
    link: { text: "Comment réserver un chauffeur privé", href: "/fr#steps-title" },
    towns: [
      { href: frLink("/private-driver/nice"), label: "Chauffeur privé à Nice", text: `La ville est à 15 ou 20 minutes de l'aéroport. Les prix commencent à ${eur(from("nice"))}.` },
      { href: frLink("/private-driver/monaco"), label: "Chauffeur privé à Monaco", text: `Monaco est à 30 ou 40 minutes de l'aéroport de Nice. Les prix commencent à ${eur(from("monaco"))}.` },
      { href: frLink("/private-driver/cannes"), label: "Chauffeur privé à Cannes", text: `Cannes est à environ 30 minutes de l'aéroport de Nice. Les prix commencent à ${eur(from("cannes"))}.` },
      { href: frLink("/private-driver/saint-tropez"), label: "Chauffeur privé à Saint-Tropez", text: `Le trajet depuis l'aéroport de Nice prend entre 1 h 30 et 2 heures. Les prix commencent à ${eur(from("st-tropez"))}.` },
      { href: frLink("/private-driver/saint-jean-cap-ferrat"), label: "Chauffeur privé à Saint-Jean-Cap-Ferrat", text: `La presqu'île est à environ 25 minutes de l'aéroport de Nice. Les prix commencent à ${eur(capFerrat)}.` },
      { href: frLink("/private-driver/chamonix"), label: "Chauffeur privé à Chamonix", text: `Nous vous conduisons à votre hôtel, à votre chalet ou aux remontées mécaniques. Les prix commencent à ${eur(startingPrices.hourly)} de l'heure.` },
    ],
  },
};

export default function Towns({ locale }: { locale?: "fr" }) {
  const t = TEXT[locale ?? "en"];
  return (
    <AntiSection tone="white" labelledBy="towns-title" innerClassName="!pt-0">
      <AntiHeading id="towns-title" title={t.title} intro={t.intro} action={<AntiTextLink href={t.link.href}>{t.link.text}</AntiTextLink>} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.towns.map(town => (
          <li key={town.href} className="group relative flex items-start justify-between gap-4 rounded-[10px] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_10px_30px_rgba(16,24,40,0.07)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(16,24,40,0.06),0_18px_44px_rgba(16,24,40,0.12)]">
            <div>
              <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#101828]">
                {/* The link covers the whole card. */}
                <Link href={town.href} className="transition-colors after:absolute after:inset-0 after:rounded-[10px] after:content-[''] group-hover:text-[#9a7a3e]">
                  {town.label}
                </Link>
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#667085]">{town.text}</p>
            </div>
            <GoldArrow />
          </li>
        ))}
      </ul>
    </AntiSection>
  );
}
