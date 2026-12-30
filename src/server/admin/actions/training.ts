"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import type { FormState } from "@/lib/admin-form";
import { isUuid } from "@/server/admin/queries";
import { formObject, invalid, trainingSchema } from "@/server/admin/validation";
import { requireAdmin } from "@/server/auth/session";
import { contentTags } from "@/server/content/media";
import { getDb, schema } from "@/server/db";

const { trainingSessions } = schema;

export async function saveTraining(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id && !isUuid(id)) return { status: "error", message: "Unknown training session." };

  const parsed = trainingSchema.safeParse(formObject(formData));
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  let savedId: string;
  try {
    if (id) {
      const [row] = await getDb()
        .update(trainingSessions)
        .set(data)
        .where(eq(trainingSessions.id, id))
        .returning({ id: trainingSessions.id });
      if (!row) return { status: "error", message: "This training session no longer exists." };
      savedId = row.id;
    } else {
      const [row] = await getDb().insert(trainingSessions).values(data).returning({ id: trainingSessions.id });
      savedId = row.id;
    }
  } catch (error) {
    console.error("[admin] saveTraining", error);
    return { status: "error", message: "Couldn't save the training session. Please try again." };
  }

  updateTag(contentTags.training);
  if (!id) redirect(`/admin/training/${savedId}?created=1`);
  return { status: "success", message: "Training session saved." };
}

export async function deleteTraining(id: string) {
  await requireAdmin();
  if (!isUuid(id)) return;
  await getDb().delete(trainingSessions).where(eq(trainingSessions.id, id));
  updateTag(contentTags.training);
  redirect("/admin/training?deleted=1");
}
