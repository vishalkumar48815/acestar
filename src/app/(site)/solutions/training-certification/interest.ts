import type { InterestGroup } from "@/components/solutions/training-enquiry";
import { formatSessionDates } from "@/components/solutions/training-sections";
import { certifications, enquiry, morePathways, type TrainingSession } from "@/content/solutions/training";

/** Options for the enquiry form's "Training / certification interest" list. */
export function interestGroups(sessions: TrainingSession[]): InterestGroup[] {
  return [
    {
      label: "Upcoming training",
      options: sessions.map((s) => ({
        key: `training-${s.id}`,
        label: `${s.title} (${s.dateLabel || formatSessionDates(s.startsOn, s.endsOn)})`,
      })),
    },
    { label: "Core certifications", options: certifications.core.items.map((c) => ({ key: c.key, label: c.name })) },
    {
      label: "AI certifications",
      options: certifications.ai.items.map((c) => ({
        key: c.key,
        label: c.comingSoon ? `${c.name}, coming soon` : c.name,
      })),
    },
    { label: "More certifications", options: morePathways.map((c) => ({ key: c.key, label: c.name })) },
    { label: "General", options: enquiry.general },
  ];
}
