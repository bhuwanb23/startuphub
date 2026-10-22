"use client";

import {
  ArrowRight,
  CheckCircle2,
  Clipboard,
  MessageSquare,
  Plus,
  Target,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Badge, Card, PageHeader, Progress, Spark, Stat } from "@/components/app/widgets";
import {
  credibilityScore,
  responseChannels,
  responseRate,
  responseTrend,
  segmentProgressTone,
  segmentTone,
  segments,
  surveyTone,
  surveys,
  totalResponses,
  totalSent,
  uncoveredExperiments,
} from "@/users/startup/constants/customer-data";

const segmentName = (id: string) => segments.find((s) => s.id === id)?.name ?? id;

export function CustomerSurveys() {
  const liveSurveys = surveys.filter((s) => s.status === "Live");

  return (
    <div className="space-y-5">
      <PageHeader
        title="Surveys"
        desc="The survey program — who each survey asked, what it proved, and which hypothesis is still unanswered."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-[10px] bg-accent px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-accent-deep">
            <Plus className="h-3.5 w-3.5" /> New survey
          </button>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={Clipboard}
          label="Surveys run"
          value={String(surveys.length)}
          delta={`${liveSurveys.length} still live`}
          tone="default"
        />
        <Stat
          icon={Users}
          label="Responses"
          value={String(totalResponses)}
          delta={`of ${totalSent} sent`}
          tone="good"
        />
        <Stat
          icon={Target}
          label="Response rate"
          value={`${responseRate}%`}
          delta="+26 points since v1"
          tone="good"
        />
        <Stat
          icon={CheckCircle2}
          label="Credibility score"
          value={String(credibilityScore)}
          hint="sample quality"
          tone="default"
        />
      </div>

      {/* 2 — Portfolio */}
      <Card title="Survey portfolio" action={<Badge tone="accent">{surveys.length} surveys</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {surveys.map((s) => {
            const completion = Math.round((s.responses / s.sent) * 100);
            return (
              <li key={s.id} className="px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-semibold text-ink">{s.name}</p>
                    <p className="mt-0.5 text-[11.5px] text-slate-400">
                      Asked {segmentName(s.segmentId)} · closes {s.closes}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={s.status === "Live" ? "accent" : "default"}>{s.status}</Badge>
                    <Badge tone={surveyTone(s.positive)}>{s.positive}% positive</Badge>
                  </div>
                </div>

                <p className="mt-2 text-[12.5px] font-medium leading-snug text-slate-600">“{s.question}”</p>

                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <div className="min-w-[160px] flex-1">
                    <Progress value={completion} tone="accent" className="w-full" />
                  </div>
                  <span className="w-40 text-[11.5px] text-slate-500">
                    {s.responses} of {s.sent} answered · {completion}%
                  </span>
                </div>

                <p className="mt-2 text-[11.5px] leading-snug text-slate-400">
                  <span className="font-semibold text-ink">Proved:</span> {s.proves}
                </p>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* 3 — Coverage of hypotheses */}
      <Card
        title="Hypothesis coverage"
        action={
          <Badge tone={uncoveredExperiments.length ? "warn" : "good"}>
            {uncoveredExperiments.length} unanswered
          </Badge>
        }
        pad={false}
      >
        <ul className="divide-y divide-line">
          {uncoveredExperiments.map((e) => (
            <li key={e.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] font-semibold text-ink">{e.hypothesis}</p>
                <Badge tone="warn">No survey covers this</Badge>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">
                {e.metric} · {e.owner} · due {e.due}. Until a survey asks it, this stays an assumption.
              </p>
            </li>
          ))}
        </ul>
        {uncoveredExperiments.length === 0 && (
          <p className="px-5 py-8 text-center text-[12.5px] text-slate-400">
            Every open hypothesis has a survey behind it.
          </p>
        )}
      </Card>

      {/* 4 — Channels + trend */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Where responses come from" action={<MessageSquare className="h-4 w-4 text-slate-300" />}>
          <div className="space-y-3.5">
            {responseChannels.map((c) => {
              const share = Math.round((c.responses / totalResponses) * 100);
              return (
                <div key={c.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12.5px] font-medium text-slate-600">{c.label}</span>
                    <span className="text-[11.5px] text-slate-400">
                      <span className="font-semibold tabular-nums text-ink">{c.responses}</span> · {share}%
                    </span>
                  </div>
                  <Progress value={share} tone="accent" className="mt-1.5" />
                  <p className="mt-1 text-[11px] text-slate-400">{c.note}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 border-t border-line pt-4 text-[11.5px] leading-relaxed text-slate-400">
            Direct outreach still carries the majority of responses but is the most expensive channel per
            completed survey. The FPO network is the cheapest credible one.
          </p>
        </Card>

        <Card title="Response rate trend" action={<Badge tone="good">+26 since v1</Badge>}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-4xl font-semibold tracking-tight text-ink tabular-nums">
                {responseRate}%
              </span>
              <p className="mt-1 text-[12px] text-slate-400">
                Aggregate completion across the whole program
              </p>
            </div>
            <Spark points={responseTrend} good className="h-12 w-40" />
          </div>
          <p className="mt-5 border-t border-line pt-4 text-[11.5px] leading-relaxed text-slate-400">
            The trend is the whole program&apos;s completion rate, not one survey. It has climbed every
            quarter since v1 — the survey copy, not the audience, is what changed.
          </p>
        </Card>
      </div>

      {/* 5 — Segment coverage */}
      <Card title="Which segment got asked" action={<Badge tone="default">{segments.length} segments</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {segments.map((s) => {
            const targeted = surveys.filter((x) => x.segmentId === s.id);
            const responses = targeted.reduce((sum, x) => sum + x.responses, 0);
            return (
              <li key={s.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-ink">{s.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-slate-400">
                    {targeted.length} survey{targeted.length === 1 ? "" : "s"} · {responses} responses
                    {targeted.length === 0 ? " · never asked" : ""}
                  </p>
                </div>
                <Progress
                  value={Math.min(100, (responses / Math.max(...surveys.map((x) => x.responses))) * 100)}
                  tone={segmentProgressTone[s.status]}
                  className="w-32"
                />
                <Badge tone={segmentTone[s.status]}>{s.status}</Badge>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* 6 — Where to go next */}
      <Card title="Where to go next">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Customers Overview",
              href: "/founder/customers",
              body: "The validation dashboard these surveys feed.",
            },
            {
              label: "Segments & Personas",
              href: "/founder/customers/segments",
              body: "Who each survey was aimed at.",
            },
            {
              label: "Feedback & Sentiment",
              href: "/founder/customers/feedback",
              body: "What customers said once the survey was over.",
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
