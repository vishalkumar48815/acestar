import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/admin/flash";
import { ListFilters } from "@/components/admin/list-filters";
import { button, EmptyState, NoDatabase, PageHeader, Pagination, StatusBadge } from "@/components/admin/ui";
import { formatSessionDates } from "@/components/solutions/training-sections";
import { Plus, ShieldCheck } from "@/components/ui/icons";
import { listTraining } from "@/server/admin/queries";
import { hasDatabase } from "@/server/db";

export const instant = false;
export const metadata: Metadata = { title: "Training" };

export default async function TrainingListPage({ searchParams }: PageProps<"/admin/training">) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const add = (
    <Link href="/admin/training/new" className={button("primary")}>
      <Plus aria-hidden="true" className="size-4" /> Add session
    </Link>
  );
  if (!hasDatabase)
    return (
      <>
        <PageHeader title="Training" />
        <NoDatabase />
      </>
    );

  const { rows, total, page, pages } = await listTraining({
    q: one(sp.q),
    status: one(sp.status),
    page: Number(one(sp.page)),
  });
  const href = (p: number) => {
    const next = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (typeof v === "string" ? [[k, v]] : [])));
    next.set("page", String(p));
    return `/admin/training?${next}`;
  };

  return (
    <>
      <PageHeader
        title="Training"
        description={`${total} ${total === 1 ? "session" : "sessions"} · Upcoming Training cards on /solutions/training-certification`}
        actions={add}
      />
      <Flash />
      <ListFilters placeholder="Search course titles or locations…" />
      {rows.length === 0 ? (
        <EmptyState
          title="No training sessions found"
          body="Add a course date and it appears under Upcoming Training once published."
          action={add}
        />
      ) : (
        <ul className="overflow-hidden rounded-2xl border border-line bg-white/85 dark:bg-white/[0.03]">
          {rows.map((r) => (
            <li key={r.id} className="border-b border-line last:border-0">
              <Link
                href={`/admin/training/${r.id}`}
                className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-brand-soft"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 truncate text-[0.9375rem] font-medium text-ink">
                    {r.hrdClaimable ? (
                      <ShieldCheck aria-label="HRD Corp Claimable" className="size-4 shrink-0 text-success" />
                    ) : null}
                    <span className="truncate">{r.title}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-fg-subtle">
                    {formatSessionDates(r.startsOn, r.endsOn)}
                    {r.location ? ` · ${r.location}` : ""}
                    {r.past ? " · ended, no longer shown" : ""}
                  </span>
                </span>
                <StatusBadge status={r.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={page} pages={pages} href={href} />
    </>
  );
}
