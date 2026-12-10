import type { Metadata } from "next";

import { pageMetadata } from "@/app/data/page-metadata";
import { yachtTransfersPage } from "@/app/data/service-pages";
import { siteUrl } from "@/app/data/site-config";
import ServicePageTemplate from "@/app/our-services/service-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";

export const metadata: Metadata = pageMetadata({
  title: yachtTransfersPage.metadata.title,
  description: yachtTransfersPage.metadata.description,
  path: yachtTransfersPage.path,
  image: yachtTransfersPage.heroImageSrc,
  imageAlt: yachtTransfersPage.heroImageAlt,
});

export default function YachtTransfersPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Yacht Transfers", url: `${siteUrl}${yachtTransfersPage.path}` },
        ]}
      />
      <ServicePageTemplate config={yachtTransfersPage} />
    </>
  );
}
