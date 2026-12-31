import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Flash } from "@/components/admin/flash";
import { PageHeader, StatusBadge } from "@/components/admin/ui";
import { getTrainingForEdit } from "@/server/admin/queries";
import { TrainingForm } from "../training-form";

export const instant = false;
export const metadata: Metadata = { title: "Edit training session" };

export default async function EditTrainingPage({ params }: PageProps<"/admin/training/[id]">) {
  const item = await getTrainingForEdit((await params).id);
  if (!item) notFound();
  return (
    <>
      <PageHeader
        title="Edit training session"
        description={<StatusBadge status={item.status} />}
        back={{ href: "/admin/training", label: "All training" }}
      />
      <Flash />
      <TrainingForm
        values={{
          id: item.id,
          title: item.title,
          startsOn: item.startsOn,
          endsOn: item.endsOn,
          dateLabel: item.dateLabel,
          schedule: item.schedule,
          category: item.category,
          location: item.location,
          description: item.description,
          hrdClaimable: item.hrdClaimable,
          ctaLabel: item.ctaLabel,
          status: item.status,
        }}
      />
    </>
  );
}
