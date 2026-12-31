import type { Metadata } from "next";
import { connection } from "next/server";
import { NoDatabase, PageHeader } from "@/components/admin/ui";
import { hasDatabase } from "@/server/db";
import { TrainingForm } from "../training-form";

export const instant = false;
export const metadata: Metadata = { title: "Add training session" };

export default async function NewTrainingPage() {
  await connection(); // "today" must be computed per request, not at build time
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHeader
        title="Add a training session"
        description="A course date shown under Upcoming Training on the Training & Certification page."
        back={{ href: "/admin/training", label: "All training" }}
      />
      {hasDatabase ? (
        <TrainingForm
          values={{
            title: "",
            startsOn: today,
            endsOn: null,
            dateLabel: "",
            schedule: "",
            category: "",
            location: "",
            description: "",
            hrdClaimable: false,
            ctaLabel: "Register Interest",
            status: "published",
          }}
        />
      ) : (
        <NoDatabase />
      )}
    </>
  );
}
