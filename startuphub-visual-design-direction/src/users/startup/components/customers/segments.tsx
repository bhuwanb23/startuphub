"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  MapPin,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Badge, Card, PageHeader, Progress, Stat } from "@/components/app/widgets";
import {
  addressableBase,
  averageFit,
  geographies,
  mappedShare,
  personas,
  personaSegments,
  rejectionReasons,
  segmentProgressTone,
  segmentSentiment,
  segmentTone,
  segments,
  testedSegments,
  unmappedShare,
} from "@/users/startup/constants/customer-data";

export function Segments() {
  const [openSegment, setOpenSegment] = useState<string>(segments[0].id);

  const open = segments.find((s) => s.id === openSegment)!;
  const openPersona = personas.find((p) => p.segmentId === open.id);
  const openSentiment = segmentSentiment.find((s) => s.segmentId === open.id);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Segments & Personas"
        desc="Who we sell to, who inside them actually decides, and the segment we refuse on purpose."
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={Target}
          label="Addressable base"
          value={`${Math.round(addressableBase / 1000)}K+`}
          delta="farms we can theoretically reach"
          tone="default"
        />
        <Stat
          icon={Users}
          label="Segments tested"
          value={String(testedSegments.length)}
          delta={`${segments.length} mapped in total`}
          tone="default"
        />
        <Stat
          icon={TrendingUp}
          label="Average segment fit"
          value={`${averageFit}%`}
          delta="across the tested segments"
          tone="warn"
        />
        <Stat
          icon={MapPin}
          label="Base mapped"
          value={`${mappedShare}%`}
          delta={`${unmappedShare}% unclassified`}
          tone="default"
        />
      </div>

      {/* 2 — Segment matrix */}
      <Card title="Segment matrix" action={<Badge tone="accent">{segments.length} segments</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {segments.map((s) => {
            const sentiment = segmentSentiment.find((x) => x.segmentId === s.id);
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setOpenSegment(s.id)}
                  className={`flex w-full flex-wrap items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-accent-mist/50 ${
                    openSegment === s.id ? "bg-accent-mist/40" : ""
                  }`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-[11px] font-bold text-accent">
                    {s.name.split(" ")[0].slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-semibold text-ink">{s.name}</p>
                    <p className="truncate text-[11.5px] text-slate-400">
                      {s.size} · {s.reachable} reachable farms · {s.share}% of base
                    </p>
                  </div>
                  <div className="w-32">
                    <Progress value={s.fit} tone={segmentProgressTone[s.status]} className="w-full" />
                    <p className="mt-1 text-right text-[10.5px] text-slate-400">{s.fit}% fit</p>
                  </div>
                  <span className="w-24 text-right text-[11.5px] text-slate-500">
                    {s.interviews ? `${s.interviews} interviews` : "not tested"}
                  </span>
                  <Badge tone={segmentTone[s.status]}>{s.status}</Badge>
                  <span className="w-16 text-right text-[12px] font-semibold text-ink tabular-nums">
                    {s.potential}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* 3 — Deep dive */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card title={open.name} className="lg:col-span-2" action={<Badge tone={segmentTone[open.status]}>{open.status}</Badge>}>
          <p className="text-[13px] leading-relaxed text-slate-600">{open.note}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-line p-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Buying unit
              </p>
              <p className="mt-1 text-[13px] font-semibold text-ink">{open.buyingUnit}</p>
            </div>
            <div className="rounded-xl border border-line p-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Sales cycle
              </p>
              <p className="mt-1 text-[13px] font-semibold text-ink">{open.cycle}</p>
            </div>
            <div className="rounded-xl border border-line p-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Potential
              </p>
              <p className="mt-1 text-[13px] font-semibold text-ink">{open.potential}</p>
            </div>
          </div>

          {openPersona ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                The decision-maker
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <p className="text-[13px] font-semibold text-ink">{openPersona.name}</p>
                <span className="text-[11.5px] text-slate-400">{openPersona.org}</span>
                <Badge tone={openPersona.tone === "good" ? "good" : openPersona.tone === "accent" ? "accent" : "bad"}>
                  {openPersona.stance}
                </Badge>
              </div>
              <p className="mt-2 border-l-2 border-accent-200 pl-3 text-[12.5px] italic leading-relaxed text-slate-600">
                “{openPersona.quote}”
              </p>
              <ul className="mt-3 space-y-1.5">
                {openPersona.pains.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-500">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-300" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11.5px] text-slate-400">
                Reads on {openPersona.channel} · {openPersona.adoption}% adoption ·{" "}
                {openPersona.budgetAuthority}
              </p>
            </div>
          ) : (
            <p className="mt-5 border-t border-line pt-4 text-[12.5px] leading-relaxed text-slate-500">
              No persona yet for this segment. It is mapped from the addressable base but nobody has
              actually spoken to it — treat the fit score as untested.
            </p>
          )}
        </Card>

        <Card title="How they talk about us" action={<Badge tone="default">sentiment</Badge>}>
          {openSentiment ? (
            <>
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-4xl font-semibold tracking-tight tabular-nums ${
                    openSentiment.score < 0 ? "text-red-500" : openSentiment.score < 20 ? "text-amber-600" : "text-emerald-600"
                  }`}
                >
                  {openSentiment.score > 0 ? `+${openSentiment.score}` : openSentiment.score}
                </span>
                <span className="text-[12px] text-slate-400">net sentiment</span>
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-[11.5px] text-slate-500">Positive</span>
                  <Progress
                    value={(openSentiment.positive / openSentiment.total) * 100}
                    tone="good"
                    className="flex-1"
                  />
                  <span className="w-8 text-right text-[11.5px] font-semibold tabular-nums text-ink">
                    {openSentiment.positive}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-[11.5px] text-slate-500">Negative</span>
                  <Progress
                    value={(openSentiment.negative / openSentiment.total) * 100}
                    tone="bad"
                    className="flex-1"
                  />
                  <span className="w-8 text-right text-[11.5px] font-semibold tabular-nums text-ink">
                    {openSentiment.negative}
                  </span>
                </div>
              </div>
              <p className="mt-4 text-[11.5px] leading-relaxed text-slate-400">
                Scored from {openSentiment.total} pieces of feedback attributed to this segment. A
                negative score here is a positioning problem, not a product problem.
              </p>
            </>
          ) : (
            <p className="py-8 text-center text-[12.5px] leading-relaxed text-slate-400">
              No feedback from this segment yet. That is the gap — nobody has spoken to them.
            </p>
          )}
        </Card>
      </div>

      {/* 4 — Persona coverage */}
      <Card
        title="Persona coverage"
        action={<Badge tone="accent">{personaSegments} of {segments.length} segments covered</Badge>}
        pad={false}
      >
        <ul className="divide-y divide-line">
          {personas.map((p) => {
            const s = segments.find((x) => x.id === p.segmentId)!;
            return (
              <li key={p.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[13px] font-semibold text-ink">{p.name}</p>
                    <span className="text-[11.5px] text-slate-400">{p.org}</span>
                    <Badge tone={segmentTone[s.status]}>{s.name}</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-slate-400">{p.reach}% of segment</span>
                    <Badge tone={p.tone === "good" ? "good" : p.tone === "accent" ? "accent" : "bad"}>
                      {p.stance}
                    </Badge>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <span className="w-20 shrink-0 text-[11px] text-slate-400">Adoption</span>
                  <Progress value={p.adoption} tone={segmentProgressTone[s.status]} className="flex-1" />
                  <span className="w-9 text-right text-[11.5px] font-semibold tabular-nums text-ink">
                    {p.adoption}%
                  </span>
                </div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500">
                  <span className="font-semibold text-ink">Would buy:</span> {p.buys.join(" · ")}
                </p>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* 5 — Rejected segment */}
      <Card
        title="Why smallholders are out of scope"
        action={<Badge tone="bad">Deliberate decision</Badge>}
        pad={false}
      >
        <div className="border-b border-line bg-red-50/40 px-5 py-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-red-500">
            Rejected segment
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600">
            Individual smallholders — service cost per acre is too high for the willingness to pay,
            and fragmented plots fall outside usable satellite revisit windows.
          </p>
        </div>
        <ul className="divide-y divide-line">
          {rejectionReasons.map((r) => (
            <li key={r.reason} className="px-5 py-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <div>
                  <p className="text-[12.5px] font-semibold text-ink">{r.reason}</p>
                  <p className="mt-0.5 text-[11.5px] text-slate-500">{r.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {/* 6 — Geography */}
      <Card title="Geographic spread" action={<MapPin className="h-4 w-4 text-slate-300" />} pad={false}>
        <ul className="divide-y divide-line">
          {geographies.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{g.region}</p>
                <p className="mt-0.5 text-[11.5px] text-slate-400">{g.note}</p>
              </div>
              <div className="w-40">
                <Progress
                  value={(g.interviews / Math.max(...geographies.map((x) => x.interviews))) * 100}
                  tone="accent"
                  className="w-full"
                />
              </div>
              <span className="w-20 text-right text-[12px] font-medium text-slate-600">
                {g.interviews} interviews
              </span>
              <span className="w-16 text-right text-[12px] font-semibold text-ink tabular-nums">
                {g.farms} farms
              </span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 7 — Where to go next */}
      <Card title="Where to go next">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Customers Overview",
              href: "/founder/customers",
              body: "The validation dashboard these segments feed.",
            },
            {
              label: "Surveys",
              href: "/founder/customers/surveys",
              body: "Which survey asked which segment what.",
            },
            {
              label: "Feedback & Sentiment",
              href: "/founder/customers/feedback",
              body: "What each segment actually says about us.",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border border-line p-4 transition-colors hover:border-accent"
            >
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                {link.label}
                <ArrowRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-0.5" />
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{link.body}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
