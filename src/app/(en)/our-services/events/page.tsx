import type { Metadata } from "next";

import { pageMetadata } from "@/app/data/page-metadata";
import { eventsPage } from "@/app/data/service-pages";
import { siteUrl } from "@/app/data/site-config";
import ServicePageTemplate from "@/app/our-services/service-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";

export const metadata: Metadata = pageMetadata({
  title: eventsPage.metadata.title,
  description: eventsPage.metadata.description,
  path: eventsPage.path,
  image: eventsPage.heroImageSrc,
  imageAlt: eventsPage.heroImageAlt,
});

export default function EventsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Event Transport", url: `${siteUrl}${eventsPage.path}` },
        ]}
      />
      <ServicePageTemplate config={eventsPage} />
    </>
  );
}
