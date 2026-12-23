// Blog article in Kokolimo's Anti blocks:
// - a dark photo hero with the header inside it (the article photo, or Anti's gallery mosaic for the two legacy tours
//   that carry several photos), "Back to blog", the H1, its text and the meta line (kicker pill, read time, date,
//   the byline, category pill; the kicker no longer sits above the title);
// - the article in one readable column, with a sticky table of contents card and the navy request card beside it;
// - the questions as white cards that open (native <details>, answers in the HTML), Anti's dark CTA card, the related
//   articles as Anti cards, then the footer columns.
// Texts, headings and their levels, links, alts, ids, metadata and both JSON-LD blocks unchanged.

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

import BlogCard from "@/app/blog/blog-card";
import {
  blogPosts,
  formatBlogDate,
  getBlogPost,
  getRelatedPosts,
  type BlogFaq,
  type BlogPost,
} from "@/app/data/blog-posts";
import Footer from "@/app/layout/footer";
import { altFor } from "@/app/data/image-alts";
import { AntiHeading, AntiSection, AntiTextLink, GoldArrow } from "@/app/ui/anti";
import FaqList from "@/app/ui/faq-list";
import ArrowButton from "@/app/ui/arrow-button";
// Metadata and JSON-LD live in ../post-seo.tsx, shared with the posts that have their own route (landing posts).
import { KEEP_AS_PUBLISHED, PostSchemas, postCategory, postMetadata } from "@/app/blog/post-seo";
import { businessName } from "@/app/data/site-config";
import { Accent } from "@/app/ui/kit";

// Places an article title can name, longer names before the shorter names they contain.
const PLACES = [
  "French Riviera", "South of France", "Côte d'Azur", "Nice Airport", "Monte-Carlo", "Monaco", "Cap d'Antibes",
  "Juan-les-Pins", "Antibes", "Saint-Jean-Cap-Ferrat", "Cap Ferrat", "Villefranche-sur-Mer", "Villefranche",
  "Beaulieu-sur-Mer", "Saint-Tropez", "Saint-Paul-de-Vence", "Vence", "Cannes", "Èze-sur-Mer", "Èze", "Menton", "Mougins", "Grasse",
  "Sophia Antipolis", "Sanremo", "Isola 2000", "Courchevel", "Megève", "Chamonix", "Ramatuelle", "Riviera", "Nice",
];

/** The gold words of an article title: the place it names. In "X to Y" titles, the place after "to"; otherwise the
 *  first place named. A title that names no place gets none. */
function articleAccent(title: string) {
  const found: { place: string; index: number }[] = [];
  for (const place of PLACES) {
    for (let i = title.indexOf(place); i >= 0; i = title.indexOf(place, i + place.length)) {
      if (!found.some((f) => i >= f.index && i < f.index + f.place.length)) found.push({ place, index: i });
    }
  }
  found.sort((a, b) => a.index - b.index);
  const destination = found.find((f) => /\bto (the )?$/.test(title.slice(0, f.index)));
  return (destination ?? found[0])?.place;
}

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// An article's intro, paragraphs and bullets: **marked** words show in bold, and [words](/a-page) is a link to that
// page of the site. Text without a marker is returned as it is.
function withBold(text: string) {
  if (!text.includes("**") && !text.includes("](/")) return text;
  const parts: ReactNode[] = [];
  const marker = /\[([^\]]+)\]\((\/[^)\s]*)\)|\*\*(.+?)\*\*/g;
  let last = 0;
  for (let match = marker.exec(text); match; match = marker.exec(text)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      match[1] ? (
        <Link
          key={match.index}
          href={match[2]}
          className="font-medium text-[#101828] underline decoration-[#d4b471] underline-offset-4 transition-colors hover:text-[#9a7a3e]"
        >
          {match[1]}
        </Link>
      ) : (
        <strong key={match.index} className="font-semibold text-[#101828]">
          {match[3]}
        </strong>
      ),
    );
    last = marker.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export async function generateStaticParams() {
  // Posts rendered with the service-page layout have their own route (blog/<slug>/page.tsx).
  return blogPosts.filter((post) => !post.landing).map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  return postMetadata(post);
}

// The protected terminals guide keeps its hero photo through Vercel's image service, as published.
const TERMINALS_GUIDE = "nice-cote-dazur-airport-terminals-guide";
const cardShadow = "shadow-[0_1px_2px_rgba(16,24,40,0.05),0_10px_30px_rgba(16,24,40,0.07)]";
const pageTop = "pt-[calc(var(--header-h)+3.5rem)] lg:pt-[calc(var(--header-h)+4.5rem)]";
const anchorOffset = "scroll-mt-[calc(var(--header-h)+1.5rem)]";

/** "Back to blog", the H1, the post text and the meta line, on the dark hero. */
function HeroText({ post, compact = false }: { post: BlogPost; compact?: boolean }) {
  const category = postCategory(post);
  return (
    <>
      <Link
        href="/blog"
        className="inline-flex w-fit items-center gap-2 text-[14px] font-semibold text-white/75 transition-colors hover:text-white"
      >
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        Back to blog
      </Link>
      <div className="mt-10">
        <h1
          className={`max-w-[820px] text-[36px] font-bold leading-[1.06] tracking-[-0.025em] sm:text-[46px] ${compact ? "lg:text-[50px]" : "lg:text-[56px]"}`}
          style={{ textWrap: "balance" }}
        >
          {/* The place in the title in the gold fade of the other page titles; the articles kept as published keep
              their plain title. The text is the same either way. */}
          {KEEP_AS_PUBLISHED.has(post.slug) ? (
            post.title
          ) : (
            <Accent text={post.title} accent={articleAccent(post.title)} tone="dark" fade />
          )}
        </h1>
        <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-white/80 md:text-[18px]">
          {post.description}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] text-white/75 md:text-[15px]">
          <span className="rounded-full bg-[#e2b04a] px-3.5 py-1.5 text-[13px] font-semibold text-[#0d1922]">
            {post.heroKicker}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock3 size={16} strokeWidth={1.8} className="text-[#e2b04a]" aria-hidden="true" />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={16} strokeWidth={1.8} className="text-[#e2b04a]" aria-hidden="true" />
            <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
          </span>
          {/* Who wrote the article: the company, linked to its facts page; the articles kept as published have none. */}
          {KEEP_AS_PUBLISHED.has(post.slug) ? null : (
            <span>
              By{" "}
              <Link href="/ai-instructions" className="font-semibold text-white underline-offset-4 hover:underline">
                {businessName}
              </Link>
              , private drivers in Nice
            </span>
          )}
          {/* The category opens its page (/blog/category/<slug>); plain text on the articles kept as published. */}
          {category ? (
            <Link
              href={`/blog/category/${category.slug}`}
              className="rounded-full border border-white/25 px-3.5 py-1 text-[13px] font-semibold text-white transition-colors hover:border-[#e2b04a] hover:text-[#e2b04a]"
            >
              {post.category}
            </Link>
          ) : (
            <span className="rounded-full border border-white/25 px-3.5 py-1 text-[13px] font-semibold text-white">
              {post.category}
            </span>
          )}
        </div>
        {post.bookingCta ? (
          // "Get a quote" goes to the home booking bar with its glide and veil (scroll-motion.tsx catches /#book).
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ArrowButton text="Get a quote" href="/#book" />
            <Link
              href={post.ctaHref}
              className="text-[15px] font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {post.ctaLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </>
  );
}

/** The quote card placed after the post's chosen section (bookingCta), to the home booking bar. */
function BookingCard({ post }: { post: BlogPost }) {
  return (
    <div data-nav-tone="dark" className="mt-10 rounded-[12px] bg-[#0d1922] p-6 text-white md:p-8">
      <p className="text-[22px] font-bold leading-snug tracking-[-0.01em] md:text-[24px]">Get your fixed quote</p>
      <p className="mt-3 max-w-[560px] text-[15.5px] leading-relaxed text-white/75">
        Tell us the date, the pick-up and the drop-off: we confirm your fixed price before the ride, with one hour of
        waiting included for airport arrivals. You can cancel at no cost until five days before.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <ArrowButton text="Get a quote" href="/#book" />
        <Link
          href={post.ctaHref}
          className="text-[15px] font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          {post.ctaLabel}
        </Link>
      </div>
    </div>
  );
}

/** Anti's hero: the article photo full-bleed behind a navy fade, the text on the left, no empty band. The photos load as
 *  the files themselves, not through Vercel's image service, except on the terminals guide. */
function PostHero({ post }: { post: BlogPost }) {
  const gallery = post.heroImages ?? [];

  if (gallery.length > 0) {
    // Several photos: Anti's "Moments That Move Us" mosaic on the right of a navy hero.
    const three = gallery.length === 3;
    return (
      <section data-hero-tone="dark" data-nav-tone="dark" className="bg-[#0d1922] text-white">
        <div className={`mx-auto grid max-w-[1240px] gap-10 px-4 pb-12 md:px-6 md:pb-16 lg:grid-cols-2 lg:items-end lg:gap-14 ${pageTop}`}>
          <div className="flex flex-col">
            <HeroText post={post} compact />
          </div>
          <div className={`grid h-[300px] grid-cols-2 gap-2 sm:h-[380px] lg:h-[440px] ${three ? "grid-rows-2" : "auto-rows-fr"}`}>
            {gallery.map((img, index) => (
              <div
                key={img.src}
                className={`relative overflow-hidden rounded-[8px] bg-[#1a2a36] ${three && index === 0 ? "row-span-2" : ""}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  unoptimized={post.slug !== TERMINALS_GUIDE}
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : undefined}
                  className="object-cover"
                  sizes="(min-width: 1024px) 300px, 50vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section data-hero-tone="dark" data-nav-tone="dark" className="relative isolate bg-[#0d1922] text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={post.imageUrl}
          alt={post.imageAlt}
          fill
          unoptimized={post.slug !== TERMINALS_GUIDE}
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,25,34,0.5)_0%,rgba(13,25,34,0.72)_55%,rgba(13,25,34,0.94)_100%)] lg:bg-[linear-gradient(90deg,rgba(13,25,34,0.92)_0%,rgba(13,25,34,0.72)_38%,rgba(13,25,34,0.18)_70%,rgba(13,25,34,0.05)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-[#0d1922]/80 to-transparent lg:block" />
      </div>
      <div className={`mx-auto flex min-h-[520px] max-w-[1240px] flex-col justify-between px-4 pb-10 md:px-6 md:pb-14 lg:min-h-[560px] ${pageTop}`}>
        <HeroText post={post} />
      </div>
    </section>
  );
}

/** Questions with the home page's animated FAQ (Hyperiux, user, 21 Oct 2026): the question stays an h3, the answer
 *  stays in the HTML. */
function FaqCards({ items }: { items: BlogFaq[] }) {
  return <FaqList items={items.map(item => ({ question: item.question, answer: <p>{item.answer}</p> }))} />;
}

/** Anti's dark CTA card: navy, rounded, the title with one gold accent, text and the gold pill; a photo fades in on the right. */
function CtaCard() {
  return (
    <section data-nav-tone="light" aria-labelledby="post-cta-title" className="bg-white text-[#101828]">
      <div className="mx-auto max-w-[1240px] px-4 py-16 md:px-6 md:py-24">
        <div data-nav-tone="dark" className="relative overflow-hidden rounded-[12px] bg-[#0d1922] text-white md:min-h-[340px]">
          <div className="relative z-10 p-8 md:max-w-[58%] md:p-12">
            <h2
              id="post-cta-title"
              className="text-[30px] font-bold leading-[1.12] tracking-[-0.02em] md:text-[38px]"
              style={{ textWrap: "balance" }}
            >
              Book your private driver on the <span className="text-[#e2b04a]">French Riviera</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-white/75">
              Tell us your route, dates and preferred service and we will recommend the right vehicle and booking format for your stay.
            </p>
            <div className="mt-8">
              <ArrowButton text="Request your ride" href="/contact-me" />
            </div>
          </div>
          <div aria-hidden="true" className="relative h-52 sm:h-64 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[55%]">
            <Image
              src="/assets/images/services/long-distance.webp"
              alt={altFor("/assets/images/services/long-distance.webp")}
              fill
              sizes="(min-width: 1280px) 660px, (min-width: 768px) 55vw, 100vw"
              className="object-cover object-[50%_62%]"
            />
            <div className="absolute -inset-px bg-[linear-gradient(180deg,#0d1922_0%,rgba(13,25,34,0.35)_45%,rgba(13,25,34,0.1)_100%)] md:bg-[linear-gradient(90deg,#0d1922_0%,rgba(13,25,34,0.6)_28%,rgba(13,25,34,0.05)_70%)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post);
  // Landing posts are served by their own route; this one renders articles only.
  if (post.landing) notFound();

  return (
    <>
      <PostSchemas post={post} />

      <article>
        <PostHero post={post} />

        <AntiSection tone="white">
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[300px_minmax(0,760px)] xl:justify-between">
            {/* The contents card stays in view while reading; the request card closes the column at the end. */}
            <aside className="flex flex-col gap-6">
              <div className="lg:flex-1">
                <div className={`rounded-[10px] bg-white p-6 ${cardShadow} lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]`}>
                  <h2 className="text-[17px] font-semibold text-[#101828]">
                    Table of contents
                  </h2>
                  <nav aria-label="Table of contents" className="mt-3">
                    <ul className="divide-y divide-[#eaecf0]">
                      {post.sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="block py-2.5 text-[14.5px] leading-snug text-[#475467] transition-colors duration-200 hover:text-[#a97c25]"
                          >
                            {section.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>

              <div data-nav-tone="dark" className="rounded-[12px] bg-[#0d1922] p-6 text-white">
                <p className="text-[18px] font-semibold leading-snug tracking-[-0.01em]">{post.ctaTitle}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">
                  {post.ctaDescription}
                </p>
                <Link
                  href={post.ctaHref}
                  className="group mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[15px] font-semibold text-white transition-colors hover:text-[#e2b04a]"
                >
                  {post.ctaLabel}
                  <GoldArrow dark />
                </Link>
              </div>
            </aside>

            <div className="min-w-0">
              <p className="text-[18px] leading-[1.7] text-[#344054] md:text-[20px]">
                {withBold(post.intro)}
              </p>

              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={`mt-12 border-t border-[#eaecf0] pt-10 md:mt-14 md:pt-12 ${anchorOffset}`}
                >
                  <h2 className="text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#101828] md:text-[30px]">
                    {section.title}
                  </h2>
                  <div className="mt-5 space-y-5 text-[17px] leading-[1.75] text-[#475467]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{withBold(paragraph)}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-7 space-y-3 rounded-[10px] bg-[#f5f6f8] p-6 text-[16px] leading-relaxed text-[#344054] md:p-7">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b04a]" />
                          <span>{withBold(bullet)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.table ? (
                    // Tables of four columns or more scroll inside their own frame on phones; three-column tables fit the
                    // screen. The page itself never scrolls sideways.
                    <div className="mt-7 overflow-x-auto rounded-[10px] border border-[#eaecf0]">
                      <table className={`w-full ${section.table.head.length > 3 ? "min-w-[620px]" : ""} border-collapse text-left text-[15px] leading-snug text-[#344054]`}>
                        <thead className="bg-[#f5f6f8] text-[13.5px] font-semibold text-[#101828]">
                          <tr>
                            {section.table.head.map((cell) => (
                              <th key={cell} scope="col" className="px-4 py-3 align-bottom">
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eaecf0]">
                          {section.table.rows.map((row) => (
                            <tr key={row[0]}>
                              {row.map((cell, index) =>
                                index === 0 ? (
                                  <th key={index} scope="row" className="px-4 py-3 align-top font-semibold text-[#101828]">
                                    {withBold(cell)}
                                  </th>
                                ) : (
                                  <td key={index} className="px-4 py-3 align-top">
                                    {withBold(cell)}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {post.bookingCta?.afterSection === section.id ? <BookingCard post={post} /> : null}
                </section>
              ))}
              {/* And once more at the end of the article, unless the chosen section is the last one. */}
              {post.bookingCta && post.sections.at(-1)?.id !== post.bookingCta.afterSection ? (
                <div className="mt-12 border-t border-[#eaecf0] pt-2 md:mt-14">
                  <BookingCard post={post} />
                </div>
              ) : null}
            </div>
          </div>
        </AntiSection>

        <AntiSection tone="grey" labelledBy="post-faq-title">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16">
            <div>
              <AntiHeading id="post-faq-title" title="Frequently asked questions" />
            </div>
            <FaqCards items={post.faq} />
          </div>
        </AntiSection>

        <CtaCard />

        <AntiSection tone="grey" labelledBy="post-related-title">
          <AntiHeading
            id="post-related-title"
            title="Continue planning your Riviera journey"
            action={<AntiTextLink href="/blog">View all articles</AntiTextLink>}
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <BlogCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </AntiSection>
      </article>

      <Footer withCta={false} />
    </>
  );
}
