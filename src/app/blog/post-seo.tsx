// A blog post's metadata and structured data, shared by the article route (blog/[slug]) and by the posts that have their
// own route because they use the service-page layout (blog/private-chauffeur-cannes, 12 Nov 2026). Moved here unchanged
// from blog/[slug]/page.tsx so every post keeps exactly the same tags whichever route serves it.

import type { Metadata } from "next";

import { clusterById, siteUrl, type BlogPost } from "../data/blog-posts";
import { articleUpdatedAt } from "../data/page-dates";
import { businessName } from "../data/site-config";
import { cities, vehicles } from "../data/vehicles";
import BreadcrumbJsonLd from "../ui/schema/breadcrumb-json-ld";

// Posts whose structured data stays exactly as published: the protected terminals guide and the two test articles.
export const KEEP_AS_PUBLISHED = new Set(["nice-cote-dazur-airport-terminals-guide", "nice-airport-private-driver", "private-chauffeur-cannes"]);

// The protected terminals guide keeps its published head: the brand as "kokolimo" and its keywords tag.
const TERMINALS_GUIDE = "nice-cote-dazur-airport-terminals-guide";
const brandFor = (post: BlogPost) => (post.slug === TERMINALS_GUIDE ? "kokolimo" : businessName);

/** The article's category page, for the link in its hero and its breadcrumb; none on the articles kept as published. */
export const postCategory = (post: BlogPost) =>
  post.cluster && !KEEP_AS_PUBLISHED.has(post.slug) ? clusterById[post.cluster] : undefined;

/** The breadcrumb: Home, Blog, the category when the article has one, the article. */
function breadcrumbItems(post: BlogPost) {
  const category = postCategory(post);
  return [
    { name: "Home", url: siteUrl },
    { name: "Blog", url: `${siteUrl}/blog` },
    ...(category ? [{ name: category.label, url: `${siteUrl}/blog/category/${category.slug}` }] : []),
    { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
  ];
}

export function postMetadata(post: BlogPost): Metadata {
  return {
    title: `${post.title} | ${brandFor(post)}`,
    description: post.description,
    ...(post.slug === TERMINALS_GUIDE ? { keywords: post.keywords } : {}),
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: brandFor(post),
      type: "article",
      locale: "en_GB",
      publishedTime: post.publishedAt,
      // Shared as a 1200x630 JPEG made from the post's picture by the /og route (app/og/[...path]/route.ts).
      images: [
        {
          url: `${siteUrl}/og${post.imageUrl}.jpg`,
          alt: post.imageAlt,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

/**
 * For posts with booking calls to action (12 Nov 2026): the breadcrumb, and the service the post sells with its prices
 * from data/vehicles.tsx, its place and coordinates, the Kokolimo brand and the booking bar as the reservation entry
 * point. Other posts, including the protected terminals guide, keep their structured data unchanged.
 */
function bookingStructuredData(post: BlogPost) {
  if (!post.bookingCta) return null;
  const s = post.bookingCta.schema;
  const car = vehicles[0];
  const offers = !s
    ? []
    : s.kind === "hourly" && s.cityId
      ? vehicles.map((v) => ({
          "@type": "Offer",
          name: `${v.name} with chauffeur, per hour`,
          price: v.prices[s.cityId as string].hourly,
          priceCurrency: "EUR",
          description: `Starting price per hour, four-hour minimum, 20 km included per booked hour, up to ${v.passengers} passengers.`,
        }))
      : cities.map((c) => ({
          "@type": "Offer",
          name: `Nice Airport to ${c.displayName}, ${car.name}, one way`,
          price: car.prices[c.id].transfer,
          priceCurrency: "EUR",
          description: `Starting fixed price for up to ${car.passengers} passengers, one hour of waiting included.`,
        }));
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems(post).map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })),
    },
  ];
  if (s) {
    graph.push({
      "@type": "Service",
      name: s.serviceName,
      serviceType: s.kind === "hourly" ? "Hourly chauffeur service" : "Airport transfer",
      url: `${siteUrl}${post.ctaHref}`,
      provider: { "@id": `${siteUrl}#localbusiness` },
      brand: { "@type": "Brand", name: "Kokolimo" },
      areaServed: {
        "@type": "Place",
        name: s.place.name,
        geo: { "@type": "GeoCoordinates", latitude: s.place.latitude, longitude: s.place.longitude },
      },
      offers,
      potentialAction: {
        "@type": "ReserveAction",
        target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/#book`, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
      },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

/** The post's JSON-LD: Article, FAQPage, the breadcrumb and, for posts with booking calls to action, the service. */
export function PostSchemas({ post }: { post: BlogPost }) {
  const rich = post.bookingCta !== undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    // Posts with booking calls to action declare their image as an ImageObject and their language (12 Nov 2026).
    image: rich ? { "@type": "ImageObject", url: `${siteUrl}${post.imageUrl}`, caption: post.imageAlt } : `${siteUrl}${post.imageUrl}`,
    ...(rich ? { inLanguage: "en", keywords: post.keywords.join(", ") } : {}),
    datePublished: post.publishedAt,
    // The day the article's text last changed (data/page-dates.ts, 18 Nov 2026), else its publication.
    dateModified: articleUpdatedAt[post.slug] ?? post.publishedAt,
    author: {
      "@type": "Organization",
      name: KEEP_AS_PUBLISHED.has(post.slug) ? "kokolimo" : businessName,
    },
    publisher: {
      "@type": "Organization",
      name: KEEP_AS_PUBLISHED.has(post.slug) ? "kokolimo" : businessName,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const booking = bookingStructuredData(post);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      {booking ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(booking) }} />
      ) : null}
      {/* Posts without booking calls to action get the same breadcrumb as the others. */}
      {!booking && !KEEP_AS_PUBLISHED.has(post.slug) ? (
        <BreadcrumbJsonLd items={breadcrumbItems(post)} />
      ) : null}
    </>
  );
}
