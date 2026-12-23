// The "Private driver in <town>" pages (data/town-pages.ts), built with the service page template: the page's metadata
// with its French twin (pageMetadata reads data/i18n/addresses.ts) and its breadcrumb markup: Home, /private-driver, the page.

import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { pageMetadata } from "@/app/data/page-metadata";
import { siteUrl } from "@/app/data/site-config";
import { townPages } from "@/app/data/town-pages";
import ServicePageTemplate from "@/app/our-services/service-page-template";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";

type TownPageProps = {
  params: Promise<{
    town: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(townPages).map((town) => ({ town }));
}

export async function generateMetadata({ params }: TownPageProps): Promise<Metadata> {
  const { town } = await params;
  const config = townPages[town];

  if (!config) {
    return {};
  }

  return pageMetadata({
    title: config.metadata.title,
    description: config.metadata.description,
    path: config.path,
    image: config.heroImageSrc,
    imageAlt: config.heroImageAlt,
  });
}

export default async function TownPage({ params }: TownPageProps) {
  const { town } = await params;
  const config = townPages[town];

  if (!config) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", url: siteUrl },
    { name: "Private driver", url: `${siteUrl}/private-driver` },
    { name: config.heroTitle, url: `${siteUrl}${config.path}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ServicePageTemplate config={config} />
    </>
  );
}
