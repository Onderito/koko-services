import { siteUrl } from "@/app/data/site-config";
import PartnersClientPage from "@/app/partners/partners-client-page";
import BreadcrumbJsonLd from "@/app/ui/schema/breadcrumb-json-ld";

export default function PartnersPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteUrl },
          { name: "Partners", url: `${siteUrl}/partners` },
        ]}
      />
      <PartnersClientPage />
    </>
  );
}
