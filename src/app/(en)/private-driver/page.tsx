// /private-driver (data/private-driver-page.ts), built with the service page template: its metadata and its breadcrumb
// markup. The town pages are under it, at /private-driver/<town>.

import type { Metadata } from "next";

import { pageMetadata } from "@/app/data/page-metadata";
import { privateDriverPage as page } from "@/app/data/private-driver-page";
import { siteUrl } from "@/app/data/site-config";
import ServicePageTemplate from "@/app/our-services/service-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";

export const metadata: Metadata = pageMetadata({
  title: page.metadata.title,
  description: page.metadata.description,
  path: page.path,
  image: page.heroImageSrc,
  imageAlt: page.heroImageAlt,
});

export default function PrivateDriverPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Private driver", url: `${siteUrl}${page.path}` },
        ]}
      />
      <ServicePageTemplate config={page} />
    </>
  );
}
