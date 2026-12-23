// "Why travellers book Kokolimo": four checkable reasons shown on the route pages that ask for them (bookingReasons in
// data/service-pages.ts): the ratings, the company that runs the service, the chauffeurs' languages and the booking
// terms. The ratings are the home page's live ones (lib/reviews/ratings.ts), with the same published fallback, so the
// two pages never disagree. The homes pass `home` for their own words on the booking terms. The French pages show the same four reasons in French. Server component; every text is in
// the HTML.

import type { ReactNode } from "react";

import { getRatings, type Rating } from "@/lib/reviews/ratings";
import { AntiHeading } from "./anti";
import { businessName, chauffeurLanguages, companyAddress, companyRcs, companyRegisteredOn } from "../data/site-config";

const SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.05),0_10px_30px_rgba(16,24,40,0.07)]";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const COUNT_WORDS = ["One", "Two", "Three", "Four", "Five", "Six"];
const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}` : items[0]);

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const NOMBRES = ["Une", "Deux", "Trois", "Quatre", "Cinq", "Six"];
const LANGUES: Record<string, string> = { English: "anglais", French: "français", Turkish: "turc", Russian: "russe" };
const liste = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}` : items[0]);
const note = (rating: number) => rating.toFixed(1).replace(".", ",");

function RatingLink({ rating, locale }: { rating: Rating; locale?: "fr" }) {
  const name = rating.source === "google" ? "Google" : "Tripadvisor";
  const className = "font-medium text-[#101828] underline decoration-[#d4b471] underline-offset-4 hover:text-[#9a7a3e]";
  if (locale === "fr") {
    return (
      <a href={rating.url} target="_blank" rel="noopener noreferrer" className={className}>
        {`${note(rating.rating)}/5 sur ${name}${rating.count ? ` (${rating.count} avis)` : ""}`}
      </a>
    );
  }
  return (
    <a href={rating.url} target="_blank" rel="noopener noreferrer" className={className}>
      {rating.rating.toFixed(1)} out of 5 on {name}
      {rating.count ? ` from ${rating.count} reviews` : ""}
    </a>
  );
}

/** The same four reasons in French, for the French pages. */
function frenchReasons(google: Rating, tripadvisor: Rating, year: number, month: number, home?: boolean) {
  return [
    {
      title: `Noté ${note(google.rating)} sur Google`,
      text: (
        <>
          <RatingLink rating={google} locale="fr" /> et <RatingLink rating={tripadvisor} locale="fr" />.
        </>
      ),
    },
    {
      title: `Une société niçoise depuis ${year}`,
      text: `${businessName}, ${companyAddress}, exploité par une société inscrite au registre du commerce de Nice depuis ${MOIS[month - 1]} ${year} (${companyRcs}).`,
    },
    {
      title: `${NOMBRES[chauffeurLanguages.length - 1] ?? chauffeurLanguages.length} langues`,
      text: `Nos chauffeurs parlent ${liste(chauffeurLanguages.map(language => LANGUES[language] ?? language))}.`,
    },
    home
      ? {
          title: "Votre prix est fixe",
          text: "Nous le confirmons par écrit avant la réservation. Vous pouvez annuler sans frais jusqu'à cinq jours avant la prise en charge.",
        }
      : {
          title: "Des conditions fixées à l'avance",
          text: "Votre prix fixe est confirmé avant la réservation. L'annulation est gratuite jusqu'à cinq jours avant la prise en charge.",
        },
  ];
}

export default async function BookingReasons({ locale, home }: { locale?: "fr"; home?: boolean } = {}) {
  const ratings = await getRatings();
  const google = ratings.find(r => r.source === "google")!;
  const tripadvisor = ratings.find(r => r.source === "tripadvisor")!;
  const [year, month] = companyRegisteredOn.split("-").map(Number);
  if (locale === "fr") {
    return <ReasonCards title="Pourquoi les voyageurs choisissent Kokolimo" reasons={frenchReasons(google, tripadvisor, year, month, home)} />;
  }
  const reasons = [
    {
      title: `Rated ${google.rating.toFixed(1)} on Google`,
      text: (
        <>
          We are rated <RatingLink rating={google} /> and <RatingLink rating={tripadvisor} />.
        </>
      ),
    },
    {
      title: `Based in Nice since ${year}`,
      text: `${businessName}, ${companyAddress}, is run by a company on the Nice trade register since ${MONTHS[month - 1]} ${year} (${companyRcs}).`,
    },
    {
      title: `${COUNT_WORDS[chauffeurLanguages.length - 1] ?? chauffeurLanguages.length} languages`,
      text: `Our chauffeurs speak ${list(chauffeurLanguages)}.`,
    },
    home
      ? {
          title: "Your price is fixed",
          text: "We confirm it in writing before you book. You can cancel at no cost until five days before the pickup.",
        }
      : {
          title: "Terms fixed in advance",
          text: "Your fixed price is confirmed before you book. Cancellation is free up to five days before the pickup.",
        },
  ];
  return <ReasonCards title="Why travellers book Kokolimo" reasons={reasons} />;
}

function ReasonCards({ title, reasons }: { title: string; reasons: { title: string; text: ReactNode }[] }) {
  return (
    <>
      <AntiHeading id="service-reasons-title" title={title} />
      <div className={`mt-10 grid gap-px overflow-hidden rounded-[10px] bg-[#eaecf0] md:grid-cols-2 xl:grid-cols-4 ${SHADOW}`}>
        {reasons.map(reason => (
          <article key={reason.title} className="bg-white p-6 md:p-7">
            <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] text-[#101828]">{reason.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#667085]">{reason.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}
