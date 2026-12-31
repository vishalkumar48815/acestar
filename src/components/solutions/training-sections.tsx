import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Section, SectionHead, toneCard, toneStyle } from "@/components/solutions/primitives";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Check,
  Clock,
  GraduationCap,
  Heart,
  ListFilter,
  MapPin,
  MonitorCheck,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
} from "@/components/ui/icons";
import type {
  audiences as Audiences,
  Brand,
  brands as Brands,
  Certification,
  certifications as Certifications,
  pathway as Pathway,
  training as Training,
  TrainingSession,
  upskilling as Upskilling,
  value as Value,
  valuePhotos as ValuePhotos,
} from "@/content/solutions/training";
import { cn } from "@/lib/utils";

/*
 * Training & Certification sections. Layout inspired by the client's reference sites
 * (certiport.pearsonvue.com, acestarsolution.com); all wording comes from the client brief.
 */

const card =
  "rounded-[1.375rem] border border-white bg-white shadow-[0_1px_2px_rgb(30_40_90/0.05),0_30px_60px_-40px_rgb(40_50_120/0.45)] dark:border-white/[0.08] dark:bg-white/[0.04]";
const delay = (i: number) => ({ "--reveal-delay": `${i * 70}ms` }) as CSSProperties;

/* ---------- C · Who it's for ---------- */
const audienceStyle = {
  corporate: {
    icon: Briefcase,
    ink: "text-[#3b63f3] dark:text-[#8fa7ff]",
    bg: "bg-[linear-gradient(160deg,#e7efff,#f1f5ff)] dark:bg-[linear-gradient(160deg,rgb(59_99_243/0.14),rgb(59_99_243/0.04))]",
  },
  education: {
    icon: GraduationCap,
    ink: "text-[#7b3df0] dark:text-[#c3a6ff]",
    bg: "bg-[linear-gradient(160deg,#f3e9ff,#faf5ff)] dark:bg-[linear-gradient(160deg,rgb(123_61_240/0.16),rgb(123_61_240/0.04))]",
  },
  individual: {
    icon: UserRound,
    ink: "text-[#d6458c] dark:text-[#ff9cc9]",
    bg: "bg-[linear-gradient(160deg,#ffeef3,#fff6ef)] dark:bg-[linear-gradient(160deg,rgb(226_88_157/0.14),rgb(226_88_157/0.04))]",
  },
} as const;

export function AudienceCards({ content, id = "audiences" }: { content: typeof Audiences; id?: string }) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead eyebrow={content.eyebrow} title={content.title} id={`${id}-title`} className="mb-10" />
      <ul className="grid gap-5 md:grid-cols-3">
        {content.items.map((a, i) => {
          const s = audienceStyle[a.key];
          const Icon = s.icon;
          return (
            <li
              key={a.key}
              data-reveal
              suppressHydrationWarning
              style={delay(i)}
              className={cn("flex flex-col rounded-[1.625rem] p-7 lg:p-8", s.bg)}
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-white shadow-[0_12px_26px_-16px_rgb(60_50_160/0.6)] dark:bg-white/10">
                <Icon aria-hidden="true" className={cn("size-7", s.ink)} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-ink">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{a.body}</p>
              <ul className="mt-5 mb-7 flex flex-col gap-3">
                {a.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 font-semibold text-ink">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white dark:bg-white/10">
                      <Check aria-hidden="true" className={cn("size-3.5", s.ink)} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={a.cta.href}
                className={cn(
                  "group/a mt-auto inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-white px-6 font-semibold shadow-[0_10px_24px_-16px_rgb(60_50_160/0.5)] transition-transform hover:-translate-y-0.5 dark:bg-white/10",
                  s.ink,
                )}
              >
                {a.cta.label}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/a:translate-x-1" />
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/* ---------- 01 · Featured certifications ---------- */

/** Logo plate: the card's own white in light mode, a white plate in dark mode so every logo stays legible. */
function LogoPlate({ logo, name, className }: { logo?: Certification["logo"]; name: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid min-w-0 place-items-center rounded-xl bg-white px-3 dark:bg-white dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.6)]",
        className,
      )}
    >
      {logo ? (
        <Image
          src={logo.src}
          alt={`${name} logo`}
          width={logo.width}
          height={logo.height}
          sizes="200px"
          className={cn(
            "w-auto object-contain",
            /* Fixed heights: a % height does not resolve inside the plate */
            logo.badge
              ? "h-[3.25rem] max-w-full sm:h-[5.25rem]"
              : "max-h-[2.25rem] max-w-[min(85%,10rem)] sm:max-h-[2.75rem]",
          )}
        />
      ) : (
        <span className="px-1 text-center font-display text-[0.9375rem] leading-tight font-bold tracking-[-0.01em] text-[#30364b]">
          {name}
        </span>
      )}
    </span>
  );
}

function CertCard({ c, i, enquireHref }: { c: Certification; i: number; enquireHref: string }) {
  return (
    <li
      data-reveal
      suppressHydrationWarning
      style={delay(i)}
      className={cn(
        card,
        "group/b grid grid-cols-[5.5rem_1fr] gap-x-4 p-4 sm:flex sm:flex-col sm:items-center sm:p-6 sm:text-center",
      )}
    >
      <LogoPlate
        logo={c.logo}
        name={c.name}
        className="row-span-4 h-16 self-start transition-transform duration-500 group-hover/b:-translate-y-1 sm:h-24 sm:w-full"
      />
      {c.comingSoon ? (
        <span className="justify-self-start rounded-full bg-[linear-gradient(135deg,#ffb35c,#f0607d)] px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.12em] text-white uppercase sm:mt-4 sm:text-[0.6875rem]">
          Coming soon
        </span>
      ) : null}
      <h4
        className={cn(
          "text-[0.9375rem] leading-snug font-bold text-balance text-ink sm:text-[1.0625rem]",
          c.comingSoon ? "mt-1.5 sm:mt-3" : "sm:mt-5",
        )}
      >
        {c.name}
      </h4>
      <p className="mt-1 text-[0.8125rem] leading-snug text-fg-muted sm:mt-2 sm:text-[0.875rem]">
        {c.detail}
        {c.comingSoon ? <span className="mt-1 block font-semibold text-ink">{c.comingSoon}</span> : null}
      </p>
      <Link
        href={`${enquireHref}-${c.key}`}
        className="group/l mt-3 inline-flex min-h-10 items-center gap-1.5 justify-self-start text-[0.875rem] font-semibold text-brand-ink sm:mt-auto sm:pt-4"
      >
        {c.comingSoon ? "Register Interest" : "Enquire Now"}
        <span className="sr-only"> about {c.name}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/l:translate-x-1" />
      </Link>
    </li>
  );
}

function GroupTitle({ title, body, className }: { title: string; body?: string; className?: string }) {
  return (
    <div className={cn("mb-5 flex flex-col gap-1 sm:mb-6", className)}>
      <div className="flex items-center gap-4">
        <h3 className="shrink-0 font-display text-[1.25rem] font-bold tracking-[-0.02em] text-ink sm:text-[1.375rem]">
          {title}
        </h3>
        <span aria-hidden="true" className="h-px flex-1 bg-[linear-gradient(90deg,var(--line),transparent)]" />
      </div>
      {body ? <p className="text-[0.9375rem] text-fg-muted">{body}</p> : null}
    </div>
  );
}

const certGrid = "grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5";

/**
 * A plain grid of certification cards (used on the catalogue page). `enquireHref` is the form's
 * anchor: each card links to "<enquireHref>-<key>" so the form opens with that programme selected.
 */
export function CertGrid({
  items,
  title,
  body,
  enquireHref = "#enquire",
  className,
}: {
  items: Certification[];
  title: string;
  body?: string;
  enquireHref?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <GroupTitle title={title} body={body} />
      <ul className={certGrid}>
        {items.map((c, i) => (
          <CertCard key={c.key} c={c} i={i} enquireHref={enquireHref} />
        ))}
      </ul>
    </div>
  );
}

export function FeaturedCertifications({
  content,
  id = "certifications",
}: {
  content: typeof Certifications;
  id?: string;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead
        align="center"
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        id={`${id}-title`}
        className="mb-10"
      />
      <CertGrid items={content.core.items} title={content.core.title} />
      <div className="mt-12">
        <GroupTitle title={content.ai.title} body={content.ai.body} />
        <ul className={certGrid}>
          {content.ai.items.map((c, i) => (
            <CertCard key={c.key} c={c} i={i} enquireHref="#enquire" />
          ))}
          <li
            data-reveal
            suppressHydrationWarning
            style={delay(content.ai.items.length)}
            className="flex flex-col items-center justify-center rounded-[1.375rem] bg-[linear-gradient(150deg,#eef2ff,#f4ecff)] p-7 text-center dark:bg-[linear-gradient(150deg,rgb(59_99_243/0.14),rgb(162_77_240/0.12))]"
          >
            <p className="font-display text-xl font-bold tracking-[-0.02em] text-ink">{content.viewAll.title}</p>
            <p className="mt-2 text-[0.9375rem] text-fg-muted">{content.viewAll.body}</p>
            <Link
              href={content.viewAll.cta.href}
              className="group/h mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[image:var(--btn-gradient)] px-5 font-semibold whitespace-nowrap text-white shadow-[var(--btn-gradient-shadow)] transition-transform hover:-translate-y-0.5"
            >
              {content.viewAll.cta.label}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/h:translate-x-1" />
            </Link>
          </li>
        </ul>
      </div>
    </Section>
  );
}

/* ---------- 02 · Training programmes ---------- */

const day = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-MY", { timeZone: "UTC", ...opts }).format(new Date(`${iso}T00:00:00Z`));

/** "21 Jan 2027", "9–10 Feb 2027", "28 Feb – 2 Mar 2027" */
export function formatSessionDates(startsOn: string, endsOn: string | null) {
  if (!endsOn || endsOn === startsOn) return day(startsOn, { day: "numeric", month: "short", year: "numeric" });
  const sameYear = startsOn.slice(0, 4) === endsOn.slice(0, 4);
  const sameMonth = sameYear && startsOn.slice(5, 7) === endsOn.slice(5, 7);
  const end = day(endsOn, { day: "numeric", month: "short", year: "numeric" });
  if (sameMonth) return `${day(startsOn, { day: "numeric" })}–${end}`;
  return `${day(startsOn, sameYear ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" })} – ${end}`;
}

function SessionCard({ s, i }: { s: TrainingSession; i: number }) {
  const meta = [s.schedule, s.location].filter(Boolean);
  return (
    <li data-reveal suppressHydrationWarning style={delay(i)} className={cn(card, "flex flex-col p-5 sm:p-6")}>
      <div className="flex items-start gap-4">
        <time
          dateTime={s.startsOn}
          className="grid w-[4.25rem] shrink-0 overflow-hidden rounded-2xl text-center shadow-[0_12px_26px_-18px_rgb(60_50_160/0.7)]"
        >
          <span className="bg-[image:var(--btn-gradient)] py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-white uppercase">
            {day(s.startsOn, { month: "short" })}
          </span>
          <span className="bg-white py-1.5 font-display text-[1.625rem] leading-none font-extrabold text-ink dark:bg-white/[0.08]">
            {day(s.startsOn, { day: "numeric" })}
          </span>
        </time>
        <div className="min-w-0">
          {s.hrdClaimable ? (
            <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[color-mix(in_oklab,var(--success)_14%,transparent)] px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.06em] text-success uppercase">
              <ShieldCheck aria-hidden="true" className="size-3.5" /> HRD Corp Claimable*
            </span>
          ) : null}
          {s.category ? (
            <p className="mb-1 text-[0.6875rem] font-bold tracking-[0.12em] text-eyebrow-ink uppercase">{s.category}</p>
          ) : null}
          <h4 className="text-[1.0625rem] leading-snug font-bold text-balance text-ink">{s.title}</h4>
          <p className="mt-1 text-[0.8125rem] font-semibold text-fg-muted">
            {s.dateLabel || formatSessionDates(s.startsOn, s.endsOn)}
          </p>
        </div>
      </div>
      {meta.length ? (
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-fg-muted">
          {s.schedule ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="size-3.5" /> {s.schedule}
            </span>
          ) : null}
          {s.location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-3.5" /> {s.location}
            </span>
          ) : null}
        </p>
      ) : null}
      <p className="mt-3 mb-5 text-[0.9375rem] leading-relaxed text-fg-muted">{s.description}</p>
      <Link
        href={`#enquire-training-${s.id}`}
        className="group/s mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-5 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-transparent hover:bg-[image:var(--btn-gradient)] hover:text-white"
      >
        {s.ctaLabel}
        <span className="sr-only"> for {s.title}</span>
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/s:translate-x-1" />
      </Link>
    </li>
  );
}

export function TrainingProgrammes({
  content,
  sessions,
  upskilling,
  id = "training",
}: {
  content: typeof Training;
  sessions: TrainingSession[];
  upskilling: typeof Upskilling;
  id?: string;
}) {
  const anyHrd = sessions.some((s) => s.hrdClaimable);
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead
        align="center"
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        id={`${id}-title`}
        className="mb-10"
      />

      <GroupTitle title={content.upcoming.title} />
      {sessions.length ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {sessions.map((s, i) => (
            <SessionCard key={s.id} s={s} i={i} />
          ))}
        </ul>
      ) : (
        <div
          data-reveal
          suppressHydrationWarning
          className={cn(card, "flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between")}
        >
          <span className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-eyebrow-ink">
              <Calendar aria-hidden="true" className="size-6" />
            </span>
            <span>
              <span className="block font-bold text-ink">{content.upcoming.empty.title}</span>
              <span className="mt-0.5 block text-[0.9375rem] text-fg-muted">{content.upcoming.empty.body}</span>
            </span>
          </span>
          <Link
            href={content.ctas.secondary.href}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[image:var(--btn-gradient)] px-6 font-semibold text-white shadow-[var(--btn-gradient-shadow)]"
          >
            {content.ctas.secondary.label} <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      )}
      {anyHrd ? (
        <p className="mt-4 max-w-3xl text-[0.8125rem] leading-relaxed text-fg-subtle">* {content.hrd.disclaimer}</p>
      ) : null}

      {/* Corporate upskilling (existing content), now part of the training section */}
      <div
        data-reveal
        suppressHydrationWarning
        style={toneStyle("peach")}
        className={cn(toneCard, "mt-10 grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_1fr] lg:items-center lg:p-12")}
      >
        <div>
          <SectionHead eyebrow={upskilling.eyebrow} title={upskilling.title} body={upskilling.body} />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={content.ctas.primary.href}
              className="group/c inline-flex min-h-12 items-center gap-2 rounded-full bg-[image:var(--btn-gradient)] px-6 font-semibold text-white shadow-[var(--btn-gradient-shadow)] transition-transform hover:-translate-y-0.5"
            >
              {content.ctas.primary.label}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/c:translate-x-1" />
            </Link>
            <Link
              href={content.ctas.secondary.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white/70 px-6 font-semibold text-ink transition-colors hover:border-[var(--accent-from)] dark:bg-white/[0.04]"
            >
              {content.ctas.secondary.label}
            </Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {upskilling.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3.5 font-semibold text-ink shadow-[0_1px_2px_rgb(30_40_90/0.05)] dark:bg-white/[0.05]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[image:var(--btn-gradient)] text-white">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Real photos from Acestar training and certification sessions */}
      <div className="mt-10">
        <GroupTitle title={content.photosTitle} />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {content.photos.map((p, i) => (
            <li
              key={p.src}
              data-reveal
              suppressHydrationWarning
              style={delay(i)}
              className="relative aspect-[4/3] overflow-hidden rounded-[1.125rem] bg-brand-soft"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- 03 · Certification brands & partners ---------- */

const brandTile =
  "w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-5rem)/6)]";

function BrandTile({ b, i }: { b: Brand; i: number }) {
  return (
    <li data-reveal suppressHydrationWarning style={delay(i)} className={cn(card, brandTile, "flex flex-col p-2.5")}>
      <LogoPlate
        logo={b.logo}
        name={b.name}
        className={b.logo ? "h-[4.5rem] sm:h-20" : "min-h-[4.5rem] flex-1 sm:min-h-20"}
      />
      {b.logo ? (
        <span className="px-1 pt-2 pb-0.5 text-center text-[0.75rem] leading-tight font-semibold text-fg-muted">
          {b.name}
        </span>
      ) : null}
    </li>
  );
}

export function BrandsPartners({ content, id = "partners" }: { content: typeof Brands; id?: string }) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead
        align="center"
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        id={`${id}-title`}
        className="mb-10"
      />
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {content.priority.map((b, i) => (
          <BrandTile key={b.name} b={b} i={i} />
        ))}
      </ul>

      <h3 className="mt-10 mb-4 text-center text-[0.75rem] font-bold tracking-[0.24em] text-fg-subtle uppercase">
        {content.additionalTitle}
      </h3>
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {content.additional.map((b, i) => (
          <BrandTile key={b.name} b={b} i={i} />
        ))}
      </ul>

      <div
        data-reveal
        suppressHydrationWarning
        style={toneStyle("violet")}
        className={cn(toneCard, "mt-12 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-10")}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-eyebrow-ink uppercase dark:bg-white/[0.06]">
            <Sparkles aria-hidden="true" className="size-3.5" /> Newly signed
          </span>
          <h3 className="mt-4 font-display text-[1.5rem] font-bold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
            {content.ai.title}
          </h3>
          <p className="mt-2 leading-relaxed text-fg-muted">{content.ai.body}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {content.ai.items.map((b) => (
            <li
              key={b.name}
              className="flex items-center gap-4 rounded-2xl bg-white/85 p-4 shadow-[0_1px_2px_rgb(30_40_90/0.05)] dark:bg-white/[0.05]"
            >
              {b.logo ? (
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white dark:bg-white">
                  <Image src={b.logo.src} alt={`${b.name} logo`} width={28} height={28} className="size-7" />
                </span>
              ) : null}
              <span className="min-w-0">
                <span className="block font-bold text-ink">{b.name}</span>
                <span className="mt-1 inline-block rounded-full bg-[linear-gradient(135deg,#ffb35c,#f0607d)] px-2.5 py-0.5 text-[0.625rem] font-bold tracking-[0.12em] text-white uppercase">
                  {content.ai.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- B · Certification pathway ---------- */
const stepIcons = [ListFilter, GraduationCap, MonitorCheck, Award];

export function CertPathway({ content, id = "pathway" }: { content: typeof Pathway; id?: string }) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        align="center"
        id={`${id}-title`}
        className="mb-12"
      />
      <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute top-[2.875rem] right-[12%] left-[12%] hidden border-t-[3px] border-dashed border-[#c9c2ff] lg:block dark:border-white/15"
        />
        {content.steps.map((s, i) => {
          const Icon = stepIcons[i];
          return (
            <li
              key={s.title}
              data-reveal
              suppressHydrationWarning
              style={delay(i)}
              className="relative flex flex-col items-center px-2 text-center"
            >
              <span className="relative grid size-[5.75rem] place-items-center rounded-full bg-white shadow-[0_20px_40px_-22px_rgb(60_50_160/0.6)] dark:bg-[#141a33]">
                <Icon aria-hidden="true" className="size-9 text-eyebrow-ink" />
                <span className="absolute -top-1.5 -right-1.5 grid size-8 place-items-center rounded-full bg-[image:var(--btn-gradient)] text-sm font-extrabold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.015em] text-ink">{s.title}</h3>
              <p className="mt-2 max-w-[16rem] text-[0.9375rem] leading-relaxed text-fg-muted">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ---------- D · Why Acestar, beside real training photos ---------- */
const valueIcons = [
  { icon: Check, bg: "bg-[linear-gradient(135deg,#3b63f3,#6a5cf4)]" },
  { icon: ArrowUpRight, bg: "bg-[linear-gradient(135deg,#a24df0,#e2589d)]" },
  { icon: Star, bg: "bg-[linear-gradient(135deg,#22b8e6,#3b63f3)]" },
  { icon: Heart, bg: "bg-[linear-gradient(135deg,#ffb35c,#f0607d)]" },
];

export function CertValue({
  content,
  photos,
  id = "value",
}: {
  content: typeof Value;
  photos: typeof ValuePhotos;
  id?: string;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHead
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body.map((p, i) => (
          <span key={p.slice(0, 24)} className={i ? "mt-3 block" : "block"}>
            {p}
          </span>
        ))}
        id={`${id}-title`}
        align="center"
        className="mb-10"
      />
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Real photos from Acestar training sessions (replaces the certificate illustration) */}
        <div data-reveal suppressHydrationWarning className="grid grid-cols-2 gap-3 sm:gap-4">
          {photos.map((p, i) => (
            <div
              key={p.src}
              className={cn(
                "relative overflow-hidden rounded-[1.25rem] bg-brand-soft",
                i === 0 ? "col-span-2 aspect-[2/1]" : "aspect-[3/2]",
              )}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 520px, 100vw" : "(min-width: 1024px) 260px, 50vw"}
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div>
          {/* An odd count stacks in one column so the grid never has a gap. */}
          <ul className={cn("grid gap-4", content.items.length % 2 === 0 && "sm:grid-cols-2")}>
            {content.items.map((v, i) => {
              const { icon: Icon, bg } = valueIcons[i];
              return (
                <li
                  key={v.title}
                  data-reveal
                  suppressHydrationWarning
                  style={delay(i)}
                  className={cn(card, "flex items-start gap-4 p-5")}
                >
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl text-white", bg)}>
                    <Icon aria-hidden="true" className="size-5" strokeWidth={2.4} />
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{v.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-fg-muted">{v.body}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
