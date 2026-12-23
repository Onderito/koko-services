// Home hero (Transfeero layout, Anti look): the V-Class on the corniche with the header inside the photo, the page's
// single H1 with no text under it, the booking bar, then the trust line with the live review widgets. The services,
// areas and starting prices are in the page's meta description (app/(en)/page.tsx, app/(fr)/fr/page.tsx).
// 21 Oct 2026, at the user's request: less sky and a shorter hero so the van shows, a shorter description built on
// the main keywords, and no "10 years of chauffeur experience" line. "Reserve my driver" (protected link) is kept.
// Photo: the coast road seen from above at sunset, open sea on the left for the text, the V-Class on the right.
// data-hero-tone lets the header start with light text before its scroll probe runs.
// 28 Oct 2026, at the user's request: "Get a quote" glides here and dims the hero for a moment around the bar
// (BookFocus: the veil sits over the hero, the bar above it).

import Image from "next/image";
import BookingBar from "../ui/booking/booking-bar";
import BookFocus from "../ui/booking/book-focus";
import LinkArrow from "../ui/link-arrow";
import ReviewBadges from "../ui/review-badges";
import { archivo } from "../fonts";
import { frLink } from "../data/i18n/addresses";

// The hero's words in each language; the French home (/fr) passes locale="fr". English is the home's own text. The H1
// names the service, the region, then the three towns in gold; no-break spaces keep "French Riviera" and "Côte d'Azur :"
// on one line.
const TEXT = {
  en: {
    alt: "Black Mercedes V-Class with a private driver on a coastal road above the Mediterranean at sunset",
    title: "Luxury Private Driver on the French Riviera: ",
    accent: "Nice, Cannes and Monaco",
    reserve: "Reserve my driver",
    reserveHref: "/contact-me",
    promises: "Fixed price before you book · Flight tracking and meet & greet · One hour of waiting included",
  },
  fr: {
    alt: "Mercedes Classe V noire avec chauffeur privé sur une route côtière au-dessus de la Méditerranée au coucher du soleil",
    title: "Chauffeur privé de luxe sur la Côte d'Azur : ",
    accent: "Nice, Cannes et Monaco",
    reserve: "Réserver mon chauffeur",
    reserveHref: frLink("/contact-me"),
    promises: "Prix fixe annoncé avant la réservation · Suivi de votre vol et accueil avec pancarte · Une heure d'attente incluse",
  },
};

export default function HomeHero({ locale }: { locale?: "fr" }) {
  const t = TEXT[locale ?? "en"];
  return (
    <section data-hero-tone="dark" data-nav-tone="dark" className={`relative isolate bg-[#0d1922] text-white ${archivo.className}`}>
      {/* Only the photo layer clips, so the address suggestions can open below the hero. */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Below the desktop width the photo is a quarter taller than the hero, so the car sits above the booking form. */}
        <div className="absolute inset-x-0 bottom-0 h-[125%] lg:h-full">
          <Image
            src="/assets/images/hero/home-hero-coast-road.webp"
            alt={t.alt}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 100vw, 250vw"
            className="object-cover object-[78%_50%] lg:object-[50%_50%]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,25,34,0.82)_0%,rgba(13,25,34,0.4)_36%,rgba(13,25,34,0)_58%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0d1922] to-transparent" />
      </div>
      <BookFocus />

      <div className="mx-auto flex max-w-[1240px] flex-col justify-end px-4 pb-10 pt-[calc(var(--header-h)+3rem)] md:px-6 md:pb-12 lg:min-h-[760px] lg:pt-[calc(var(--header-h)+3.5rem)]">
        <h1 className="max-w-[760px] text-[40px] font-bold leading-[1.04] tracking-[-0.025em] sm:text-[54px] lg:text-[64px]" style={{ textWrap: "balance" }}>
          {/* The three towns fade from the brand gold to a warm white; each line of a wrapped name gets the whole fade. */}
          {t.title}<span className="bg-[linear-gradient(90deg,#d4b471_0%,#ead3a2_45%,#fffaf1_100%)] bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone] lg:block lg:w-fit">{t.accent}</span>
        </h1>
        <div id="book" className="relative z-20 mt-9 scroll-mt-28">
          <BookingBar
            language={locale ?? "en"}
            aside={
              <LinkArrow href={t.reserveHref} tone="dark">
                {t.reserve}
              </LinkArrow>
            }
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[14px] text-white/80">
          <p>{t.promises}</p>
          <ReviewBadges tone="dark" locale={locale} />
        </div>
      </div>
    </section>
  );
}
