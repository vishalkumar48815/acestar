"use client";

import { AdminForm, SaveBar, SelectField, StatusField, TextAreaField, TextField } from "@/components/admin/form";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Card } from "@/components/admin/ui";
import { deleteTraining, saveTraining } from "@/server/admin/actions/training";

export type TrainingFormValues = {
  id?: string;
  title: string;
  startsOn: string;
  endsOn: string | null;
  dateLabel: string;
  schedule: string;
  category: string;
  location: string;
  description: string;
  hrdClaimable: boolean;
  ctaLabel: string;
  status: "draft" | "published";
};

/** Keep in sync with trainingCtaLabels in src/server/admin/validation.ts. */
const ctaLabels = [
  { value: "Register Interest", label: "Register Interest" },
  { value: "Enquire Now", label: "Enquire Now" },
  { value: "Enrol Now", label: "Enrol Now" },
] as const;

export function TrainingForm({ values }: { values: TrainingFormValues }) {
  return (
    <AdminForm action={saveTraining}>
      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Card>
          <div className="flex flex-col gap-5">
            <TextField
              name="title"
              label="Course title"
              defaultValue={values.title}
              placeholder="Microsoft 365 Copilot for Business Productivity"
              required
              maxLength={160}
            />
            <TextField
              name="category"
              label="Category"
              defaultValue={values.category}
              placeholder="Professional Certification Course"
              maxLength={80}
              hint="Optional. Small label above the title."
            />
            <TextAreaField
              name="description"
              label="Short description"
              defaultValue={values.description}
              rows={3}
              maxLength={400}
              required
              hint="One or two sentences shown on the card."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                name="schedule"
                label="Time or format"
                defaultValue={values.schedule}
                placeholder="9am to 5pm · 4 days"
                maxLength={80}
                hint="Optional."
              />
              <TextField
                name="location"
                label="Location"
                defaultValue={values.location}
                placeholder="Bangsar South, Kuala Lumpur"
                maxLength={120}
                hint="Optional."
              />
            </div>
            <SelectField
              name="ctaLabel"
              label="Button"
              defaultValue={values.ctaLabel}
              options={ctaLabels}
              hint="The button opens the enquiry form with this course already selected."
            />
          </div>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <div className="flex flex-col gap-5">
              <StatusField defaultValue={values.status} />
              <TextField name="startsOn" label="Date (first day)" type="date" defaultValue={values.startsOn} required />
              <TextField
                name="endsOn"
                label="Last day"
                type="date"
                defaultValue={values.endsOn ?? ""}
                hint="Only for courses longer than one day. The card disappears after this date."
              />
              <TextField
                name="dateLabel"
                label="Date text (optional)"
                defaultValue={values.dateLabel}
                placeholder="12 & 15 Feb 2027"
                maxLength={60}
                hint="Shown instead of the dates above, e.g. for separate days. The dates still decide when the card disappears."
              />
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3">
                <input
                  type="checkbox"
                  name="hrdClaimable"
                  defaultChecked={values.hrdClaimable}
                  className="mt-0.5 size-4 accent-[var(--accent-from)]"
                />
                <span>
                  <span className="block text-sm font-medium text-ink">HRD Corp Claimable</span>
                  <span className="block text-xs text-fg-subtle">
                    Tick only for courses confirmed as HRD Corp eligible. Adds the label and the claimability note.
                  </span>
                </span>
              </label>
            </div>
          </Card>
        </div>
      </div>
      <SaveBar
        label={values.id ? "Save changes" : "Create session"}
        extra={values.id ? <ConfirmButton onConfirm={() => deleteTraining(values.id!)} /> : null}
      />
    </AdminForm>
  );
}
