import type { Metadata } from "next";
import { PageHero } from "@/components/solutions/page-hero";
import { Section } from "@/components/solutions/primitives";
import { BrandsPartners, CertGrid } from "@/components/solutions/training-sections";
import { allCertificationsPage, brands, certifications, morePathways } from "@/content/solutions/training";

export const metadata: Metadata = {
  title: allCertificationsPage.meta.title,
  description: allCertificationsPage.meta.description,
  alternates: { canonical: "/solutions/training-certification/certifications/" },
};

/** "View All Certifications": the full catalogue. Each card opens the enquiry form on the main page. */
const enquireHref = "/solutions/training-certification/#enquire";

export default function AllCertificationsPage() {
  return (
    <>
      <PageHero hero={allCertificationsPage.hero} />
      <Section id="catalogue" className="pt-4 lg:pt-6">
        <CertGrid items={certifications.core.items} title={certifications.core.title} enquireHref={enquireHref} />
        <CertGrid
          items={certifications.ai.items}
          title={certifications.ai.title}
          body={certifications.ai.body}
          enquireHref={enquireHref}
          className="mt-12"
        />
        <CertGrid
          items={morePathways}
          title={allCertificationsPage.more.title}
          body={allCertificationsPage.more.body}
          enquireHref={enquireHref}
          className="mt-12"
        />
      </Section>
      <BrandsPartners content={brands} />
    </>
  );
}
