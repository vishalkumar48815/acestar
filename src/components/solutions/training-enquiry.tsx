"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FormNotice, Honeypot, SelectField, TextArea, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Lock, Send } from "@/components/ui/icons";
import { EMAIL_RE, PHONE_RE, deliverForm } from "@/lib/forms";

export type InterestGroup = { label: string; options: { key: string; label: string }[] };

type Key = "name" | "company" | "email" | "phone" | "interest";
type Errors = Partial<Record<Key, string>>;
type Status = { tone: "success" | "error" | "info"; text: string } | null;

/**
 * The page's single enquiry form (Training & Certification). Every main button links here:
 * "#enquire" scrolls to it, and "#enquire-<key>" also pre-selects that programme or session
 * (also when the page is opened with such a hash, e.g. from the certification catalogue).
 */
export function TrainingEnquiry({
  id = "enquire",
  groups,
  to,
  content,
}: {
  id?: string;
  groups: InterestGroup[];
  /** Shown if the visitor's own email app has to be used instead (email not configured). */
  to: string;
  content: { eyebrow: string; title: string; body: string; privacy: string; privacyHref: string; success: string };
}) {
  const uid = useId();
  const ref = useRef<HTMLElement>(null);
  const [interest, setInterest] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>(null);
  const [pending, setPending] = useState(false);
  const options = groups.flatMap((g) => g.options);
  const label = options.find((o) => o.key === interest)?.label ?? "";

  useEffect(() => {
    const keys = new Set(groups.flatMap((g) => g.options.map((o) => o.key)));
    /** Handles "#enquire" and "#enquire-<key>"; returns false for any other hash. */
    const openFor = (hash: string, smooth: boolean) => {
      if (hash !== id && !hash.startsWith(`${id}-`)) return false;
      const key = hash.slice(id.length + 1);
      if (keys.has(key)) setInterest(key);
      ref.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      window.setTimeout(() => ref.current?.querySelector<HTMLElement>("[name=name]")?.focus({ preventScroll: true }), smooth ? 500 : 0);
      return true;
    };
    // Same-page links don't fire "hashchange" in the App Router, so catch the clicks themselves.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !openFor(url.hash.slice(1), true)) return;
      e.preventDefault();
      window.history.replaceState(null, "", `#${id}`);
    };
    const onHash = () => openFor(window.location.hash.slice(1), true);
    const t = window.setTimeout(() => openFor(window.location.hash.slice(1), false), 0);
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, [id, groups]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (n: string) => String(data.get(n) ?? "").trim();
    const next: Errors = {};
    if (get("name").length < 2) next.name = "Please enter your name.";
    if (get("company").length < 2) next.company = "Please enter your company or institution.";
    if (!EMAIL_RE.test(get("email"))) next.email = "Please enter a valid work email, e.g. name@company.com.";
    if (!PHONE_RE.test(get("phone"))) next.phone = "Please enter a valid contact number, e.g. 012-345 6789.";
    if (!get("interest")) next.interest = "Please choose the training or certification you're interested in.";
    setErrors(next);
    setStatus(null);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      return;
    }
    setPending(true);
    data.set("interestLabel", label);
    const result = await deliverForm("training", data, {
      to,
      subject: `Training enquiry: ${label} (${get("company")})`,
      fields: [
        ["Training / certification", label],
        ["Name", get("name")],
        ["Company / institution", get("company")],
        ["Work email", get("email")],
        ["Contact number", get("phone")],
        ["Message", get("message")],
      ],
    });
    setPending(false);
    if (!result.ok) setStatus({ tone: "error", text: `${result.message} You can also email us at ${to}.` });
    else if (result.via === "email")
      setStatus({
        tone: "info",
        text: `Your email app should now be open with your enquiry ready. Press send to reach us. If nothing opened, email ${to}.`,
      });
    else {
      setStatus({ tone: "success", text: content.success });
      form.reset();
      setInterest("");
    }
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <section
        ref={ref}
        id={id}
        aria-labelledby={`${uid}-title`}
        className="relative mx-auto max-w-4xl scroll-mt-24 rounded-[1.75rem] border border-white/90 bg-white/80 p-6 shadow-[0_1px_2px_rgb(30_40_90/0.05),0_40px_80px_-50px_rgb(40_50_120/0.45)] sm:p-8 lg:p-10 dark:border-white/[0.08] dark:bg-white/[0.03]"
      >
        <p className="text-[0.6875rem] font-bold tracking-[0.34em] text-eyebrow-ink uppercase sm:text-xs">
          {content.eyebrow}
        </p>
        <h2
          id={`${uid}-title`}
          className="mt-3 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-tight font-bold tracking-[-0.03em] text-ink"
        >
          {content.title}
        </h2>
        <p className="mt-2 text-fg-muted">{content.body}</p>

        <form noValidate onSubmit={onSubmit} className="relative mt-8 grid gap-5">
          <Honeypot />
          <SelectField
            id={`${uid}-interest`}
            name="interest"
            label="Training / certification interest"
            required
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            error={errors.interest}
          >
            <option value="" disabled>
              Choose a programme…
            </option>
            {groups
              .filter((g) => g.options.length)
              .map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
          </SelectField>

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              id={`${uid}-name`}
              name="name"
              label="Name"
              required
              autoComplete="name"
              placeholder="Your full name"
              error={errors.name}
            />
            <TextField
              id={`${uid}-company`}
              name="company"
              label="Company / institution"
              required
              autoComplete="organization"
              placeholder="e.g. Acme Sdn Bhd"
              error={errors.company}
            />
            <TextField
              id={`${uid}-email`}
              name="email"
              type="email"
              label="Work email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="name@company.com"
              error={errors.email}
            />
            <TextField
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              label="Contact number"
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="012-345 6789"
              error={errors.phone}
            />
          </div>

          <TextArea
            id={`${uid}-message`}
            name="message"
            label="Message"
            rows={4}
            placeholder="Number of participants, preferred dates, questions…"
          />

          {status ? <FormNotice tone={status.tone}>{status.text}</FormNotice> : null}

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-md items-start gap-2 text-[0.8125rem] leading-relaxed text-fg-subtle">
              <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>
                {content.privacy}{" "}
                <Link href={content.privacyHref} className="font-semibold text-brand-ink underline-offset-2 hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </p>
            <Button type="submit" variant="gradient" size="lg" disabled={pending} className="shrink-0 px-8">
              {pending ? "Sending…" : "Send enquiry"}
              <Send aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
