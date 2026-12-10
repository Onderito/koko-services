// Addresses of the former site, koko-services.com (Webflow; 74 addresses read in the Wayback Machine, 10 Nov 2026).
// That domain redirects to kokolimo.com with the path kept (Vercel domain redirect); each old address then redirects
// here to the closest page of this site. None of these paths is a page of this site. The first match wins.
const oldSite: [string, string][] = [
  ["/contact-us", "/contact-me"],
  ["/pricing", "/blog/french-riviera-chauffeur-prices"],
  ["/service/transfer", "/our-services/transfers"],
  ["/service/hourly-services", "/our-services/hourly-chauffeur"],
  ["/service/private-tour", "/our-services/private-tours"],
  ["/service/:rest*", "/our-services"],
  ["/fleet/berline", "/cars/class-e"],
  ["/fleet/limousine", "/cars/class-s"],
  ["/fleet/van", "/cars/class-v"],
  ["/fleet/:rest*", "/cars"],
  ["/mentions-legales", "/legal-privacy"],
  ["/politique-de-confidentialite", "/legal-privacy"],
  ["/checkout", "/contact-me"],
  ["/paypal-checkout", "/contact-me"],
  ["/order-confirmation", "/contact-me"],
  // Old blog posts, by subject, then the blog.
  ["/post/:slug(.*french-riviera-beyond.*)", "/blog/most-beautiful-villages-french-riviera"],
  ["/post/:slug(.*cannes-lions.*)", "/blog/cannes-lions-chauffeur"],
  ["/post/:slug(.*cannes-yachting.*)", "/blog/cannes-yachting-festival-transfers"],
  ["/post/:slug(.*cannes-(?:film-)?festival.*)", "/blog/cannes-film-festival-chauffeur"],
  ["/post/:slug(.*monaco-yacht-show.*)", "/blog/monaco-yacht-show-transfers"],
  ["/post/:slug(.*grand-prix.*)", "/blog/monaco-grand-prix-chauffeur"],
  ["/post/:slug(.*les-voiles.*)", "/blog/les-voiles-de-saint-tropez"],
  ["/post/:slug(.*saint-tropez.*)", "/blog/best-things-to-do-in-saint-tropez"],
  ["/post/:slug(.*monaco.*)", "/blog/monaco-in-one-day"],
  ["/post/:slug(.*(?:ironman|nice-with).*)", "/blog/best-things-to-do-in-nice"],
  ["/post/:slug(.*antibes.*)", "/blog/antibes-juan-les-pins-guide"],
  ["/post/:slug(.*nice-airport.*)", "/blog/airport-transfer-service-explained"],
  ["/post/:slug(.*visit-cannes.*)", "/blog/best-things-to-do-in-cannes"],
  ["/post/:slug(.*(?:rugby|tfwa).*)", "/our-services/events"],
  ["/post/:rest*", "/blog"],
];

const nextConfig = {
  // The live preview (next dev) can write to its own folder, so production builds can run beside it.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Every visitor, crawler or browser, gets the title, canonical and sharing tags in the page's <head>, including on
  // pages built on request (by default Next.js streams them into the body for user agents outside its short bot list).
  htmlLimitedBots: /.*/,
  // The site has one root layout per language (app/(en), app/(fr)); an unknown address gets the 404 page of
  // app/global-not-found.tsx, which carries the English layout.
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The project's own Vercel address serves the same site: it redirects to the domain, keeping the path. Deployment
      // addresses (previews) have other host names and are not affected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "koko-services.vercel.app" }],
        destination: "https://kokolimo.com/:path*",
        permanent: true,
      },
      // 13 Nov 2026: the Nice Airport article moved to an address that matches its new subject (our private driver
      // service, no taxi comparison). The first address, live one day, keeps working.
      {
        source: "/blog/nice-airport-taxi-vs-private-driver",
        destination: "/blog/nice-airport-private-driver",
        permanent: true,
      },
      // 18 Nov 2026: blog articles folded into the service page that sells the same ride (src/app/data/removed-posts.ts
      // lists the same moves for their Markdown twins; the gone articles answer 410 in the middleware).
      { source: "/blog/monaco-port-hercule-yacht-transfer", destination: "/our-services/yacht-transfers/monaco", statusCode: 301 },
      { source: "/blog/cap-dail-yacht-transfer", destination: "/our-services/yacht-transfers/monaco", statusCode: 301 },
      { source: "/blog/antibes-port-vauban-yacht-transfer", destination: "/our-services/yacht-transfers/antibes", statusCode: 301 },
      { source: "/blog/golfe-juan-yacht-transfer", destination: "/our-services/yacht-transfers/antibes", statusCode: 301 },
      { source: "/blog/mandelieu-la-napoule-yacht-transfer", destination: "/our-services/yacht-transfers/cannes", statusCode: 301 },
      { source: "/blog/saint-tropez-yacht-transfer", destination: "/our-services/yacht-transfers/saint-tropez", statusCode: 301 },
      { source: "/blog/pampelonne-beach-club-transfers", destination: "/our-services/yacht-transfers/saint-tropez", statusCode: 301 },
      { source: "/blog/yacht-charter-guest-transfers", destination: "/our-services/yacht-transfers", statusCode: 301 },
      { source: "/blog/cap-ferrat-yacht-villa-transfer", destination: "/our-services/yacht-transfers", statusCode: 301 },
      { source: "/blog/grand-hotel-cap-ferrat-transfer", destination: "/our-services/transfers/saint-jean-cap-ferrat-transfer", statusCode: 301 },
      { source: "/blog/hotel-belles-rives-transfer", destination: "/our-services/transfers/antibes-transfer", statusCode: 301 },
      { source: "/blog/la-reserve-beaulieu-transfer", destination: "/our-services/transfers/villefranche-transfer", statusCode: 301 },
      { source: "/blog/nice-airport-to-antibes", destination: "/our-services/transfers/antibes-transfer", statusCode: 301 },
      { source: "/blog/nice-airport-to-menton", destination: "/our-services/transfers/menton-transfer", statusCode: 301 },
      { source: "/blog/nice-airport-to-beaulieu-sur-mer", destination: "/our-services/transfers/nice-airport-transfer", statusCode: 301 },
      { source: "/blog/nice-to-monaco-transfer", destination: "/our-services/transfers/monaco-airport-transfer", statusCode: 301 },
      { source: "/blog/nice-to-cannes-transfer", destination: "/our-services/transfers/cannes-airport-transfer", statusCode: 301 },
      { source: "/blog/antibes-cannes-saint-paul-de-vence-private-tour", destination: "/our-services/private-tours/cannes", statusCode: 301 },
      { source: "/blog/saint-tropez-day-trip", destination: "/our-services/private-tours/saint-tropez", statusCode: 301 },
      { source: "/blog/eze-village-visitor-guide", destination: "/our-services/transfers/eze-transfer", statusCode: 301 },
      { source: "/blog/cap-dantibes-scenic-guide", destination: "/our-services/transfers/antibes-transfer", statusCode: 301 },
      { source: "/blog/saint-jean-cap-ferrat-luxury-guide", destination: "/our-services/transfers/saint-jean-cap-ferrat-transfer", statusCode: 301 },
      { source: "/blog/menton-day-trip-guide", destination: "/our-services/transfers/menton-transfer", statusCode: 301 },
      { source: "/blog/corporate-chauffeur-service", destination: "/our-services/hourly-chauffeur", statusCode: 301 },
      { source: "/blog/multi-day-chauffeur-hire", destination: "/our-services/hourly-chauffeur", statusCode: 301 },
      // The other articles taken off the blog on 18 Nov 2026, each to the live page closest to its subject.
      { source: "/blog/french-riviera-hidden-gems", destination: "/blog/most-beautiful-villages-french-riviera", statusCode: 301 },
      { source: "/blog/best-french-riviera-gardens", destination: "/blog/most-beautiful-villages-french-riviera", statusCode: 301 },
      { source: "/blog/best-beaches-french-riviera", destination: "/blog/best-things-to-do-in-saint-tropez", statusCode: 301 },
      { source: "/blog/french-riviera-with-kids-family", destination: "/blog/child-seats-family-transfers", statusCode: 301 },
      { source: "/blog/french-riviera-5-day-itinerary", destination: "/blog/french-riviera-3-day-itinerary", statusCode: 301 },
      { source: "/blog/how-to-plan-a-french-riviera-trip", destination: "/blog/french-riviera-3-day-itinerary", statusCode: 301 },
      { source: "/blog/best-time-to-visit-french-riviera", destination: "/blog/what-to-pack-french-riviera", statusCode: 301 },
      { source: "/blog/french-riviera-luxury-vs-budget", destination: "/blog/nice-cannes-monaco-where-to-stay", statusCode: 301 },
      { source: "/blog/french-riviera-michelin-dining", destination: "/blog/chevre-dor-eze-transfer", statusCode: 301 },
      { source: "/blog/chauffeur-vs-limousine-vs-taxi", destination: "/blog/chauffeur-vs-taxi-vs-rental-car-riviera", statusCode: 301 },
      { source: "/blog/cannes-taxi-vs-private-driver", destination: "/blog/private-chauffeur-cannes", statusCode: 301 },
      { source: "/blog/monaco-business-chauffeur", destination: "/private-driver/monaco", statusCode: 301 },
      ...oldSite.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    ];
  },
};

export default nextConfig;
