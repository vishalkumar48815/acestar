import type { Metadata } from "next";
import { BriefOverview } from "@/components/solutions/brief-sections";
import { PageHero } from "@/components/solutions/page-hero";
import { TrainingEnquiry } from "@/components/solutions/training-enquiry";
import {
  BrandsPartners,
  CertValue,
  FeaturedCertifications,
  TrainingProgrammes,
} from "@/components/solutions/training-sections";
import { site } from "@/content/site";
import {
  brands,
  brief,
  certifications,
  enquiry,
  hero,
  training,
  upskilling,
  value,
  valuePhotos,
} from "@/content/solutions/training";
import { getUpcomingTraining } from "@/server/content/media";
import { interestGroups } from "./interest";

export const metadata: Metadata = {
  title: brief.meta.title,
  description: brief.meta.description,
  keywords: brief.meta.keywords,
  alternates: { canonical: "/solutions/training-certification/" },
};

/*
 * Order from the client's "Website edits" brief (30 Dec 2026), keeping the existing design:
 * Certifications → Training → Why Acestar → Brands & Partners → one enquiry form.
 * The closing call-to-action band is replaced by the enquiry form, which uses its wording.
 * AudienceCards, CertPathway and RelatedSolutions stay available in training-sections / blocks.
 */
export default async function TrainingCertificationPage() {
  const sessions = await getUpcomingTraining();
  return (
    <>
      <PageHero hero={hero} />
      <BriefOverview overview={brief.overview} showOfferings={false} align="center" />
      <FeaturedCertifications content={certifications} />
      <TrainingProgrammes content={training} sessions={sessions} upskilling={upskilling} />
      <CertValue content={value} photos={valuePhotos} />
      <BrandsPartners content={brands} />
      <TrainingEnquiry groups={interestGroups(sessions)} to={site.contact.email.support} content={enquiry} />
    </>
  );
}
