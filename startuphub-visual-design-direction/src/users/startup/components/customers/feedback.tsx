"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  MessageSquare,
  Sparkles,
  ThumbsUp,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { Badge, Card, PageHeader, Progress, Spark, Stat } from "@/components/app/widgets";
import {
  customerActions,
  detractors,
  feedback,
  feedbackThemes,
  netSentiment,
  positiveShare,
  segmentSentiment,
  segments,
  sentimentMix,
  sentimentTrend,
  themeTallies,
  worstTheme,
  type Sentiment,
} from "@/users/startup/constants/customer-data";

const sentimentTone: Record<Sentiment, "good" | "warn" | "bad"> = {
  positive: "good",
  neutral: "warn",
  negative: "bad",
};

const segmentName = (id: string) => segments.find((s) => s.id === id)?.name ?? id;
const themeName = (id: string) => feedbackThemes.find((t) => t.id === id)?.name ?? id;

const scoreTone = (score: number) => (score < 0 ? "bad" : score < 20 ? "warn" : "good");

type Filter = "all" | Sentiment;

export function Feedback() {
  const [filter, setFilter] = useState<Filter>("all");
  const [theme, setTheme] = useState<string>("all");

  const filtered = useMemo(
    () =>
      feedback.filter(
        (f) => (filter === "all" || f.sentiment === filter) && (theme === "all" || f.themeId === theme),
      ),
    [filter, theme],
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Feedback & Sentiment"
        desc="Every customer comment we have, scored, themed and turned into something we can act on."
        actions={
          <Link
            href="/founder/customers"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-4 py-2.5 text-[13px] font-semibold text-ink hover:border-slate-300"
          >
            Validation dashboard
          </Link>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={MessageSquare}
          label="Feedback analysed"
          value={String(feedback.length)}
          delta={`${feedbackThemes.length} themes tracked`}
          tone="default"
        />
        <Stat
          icon={TrendingUp}
          label="Net sentiment"
          value={`+${netSentiment}`}
          delta="up from −34 in January"
          tone="good"
        />
        <Stat
          icon={ThumbsUp}
          label="Positive share"
          value={`${positiveShare}%`}
          delta={`${sentimentMix.positive} of ${feedback.length} comments`}
          tone="good"
        />
        <Stat
          icon={AlertTriangle}
          label="Detractors"
          value={String(sentimentMix.negative)}
          delta="each one needs a reply"
          tone="bad"
        />
      </div>

      {/* 2 — Sentiment overview + by segment */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Sentiment mix" action={<Badge tone="warn">+{netSentiment} net</Badge>}>
          <div className="space-y-3.5">
            {[
              { label: "Positive", count: sentimentMix.positive, tone: "good" as const },
              { label: "Neutral", count: sentimentMix.neutral, tone: "accent" as const },
              { label: "Negative", count: sentimentMix.negative, tone: "bad" as const },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="w-20 shrink-0 text-[12px] font-medium text-slate-600">{row.label}</span>
                <Progress value={(row.count / feedback.length) * 100} tone={row.tone} className="flex-1" />
                <span className="w-14 text-right text-[12px] font-semibold tabular-nums text-ink">
                  {row.count} · {Math.round((row.count / feedback.length) * 100)}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
            <div>
              <span className="text-3xl font-semibold tracking-tight text-ink tabular-nums">
                +{netSentiment}
              </span>
              <p className="mt-1 text-[11.5px] text-slate-400">
                net sentiment — positive minus negative
              </p>
            </div>
            <Spark points={sentimentTrend} good={netSentiment >= 0} className="h-10 w-36" />
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-accent-mist p-3.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <p className="text-[12px] leading-relaxed text-slate-600">
              <span className="font-semibold text-ink">Copilot:</span> Sentiment is carried almost
              entirely by large-scale farms. Cooperatives are neutral, not unhappy — they are waiting
              for a billing model.
            </p>
          </div>
        </Card>

        <Card title="Sentiment by segment" action={<Badge tone="default">{segmentSentiment.length} segments</Badge>} pad={false}>
          <ul className="divide-y divide-line">
            {segmentSentiment.map((s) => {
              const name = segments.find((x) => x.id === s.segmentId);
              return (
                <li key={s.segmentId} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-[13px] font-semibold text-ink">{name?.name}</p>
                    <span
                      className={`text-[12px] font-bold tabular-nums ${
                        s.score < 0 ? "text-red-500" : s.score < 20 ? "text-amber-600" : "text-emerald-600"
                      }`}
                    >
                      {s.score > 0 ? `+${s.score}` : s.score}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <Progress
                      value={Math.abs(s.score)}
                      tone={s.score < 0 ? "bad" : s.score < 20 ? "warn" : "good"}
                      className="flex-1"
                    />
                    <span className="w-24 text-right text-[11px] text-slate-400">
                      {s.positive} positive · {s.negative} negative
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {s.total} comment{s.total === 1 ? "" : "s"} · {name?.buyingUnit} decides
                  </p>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-line px-5 py-3 text-[11.5px] leading-relaxed text-slate-400">
            A segment with no comments is a segment we have not asked — not a segment that is happy.
          </p>
        </Card>
      </div>

      {/* 3 — Theme analysis */}
      <Card
        title="Theme analysis"
        action={<Badge tone="bad">worst: {worstTheme.name}</Badge>}
        pad={false}
      >
        <ul className="divide-y divide-line">
          {themeTallies.map((t) => (
            <li key={t.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[13px] font-semibold text-ink">{t.name}</p>
                  <Badge>{t.area}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={scoreTone(t.score) === "good" ? "good" : scoreTone(t.score) === "warn" ? "warn" : "bad"}>
                    {t.score > 0 ? `+${t.score}` : t.score}
                  </Badge>
                  <span className="w-24 text-right text-[11px] text-slate-400">
                    {t.positive}+ / {t.neutral}– / {t.negative}–
                  </span>
                </div>
              </div>
              <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${(t.positive / t.total) * 100}%` }}
                />
                <div
                  className="h-full bg-accent"
                  style={{ width: `${(t.neutral / t.total) * 100}%` }}
                />
                <div
                  className="h-full bg-red-400"
                  style={{ width: `${(t.negative / t.total) * 100}%` }}
                />
              </div>
              <p className="mt-2 text-[11.5px] leading-snug text-slate-500">{t.action}</p>
            </li>
          ))}
        </ul>
      </Card>

      {/* 4 — Detractors */}
      <Card
        title="Detractors"
        action={<Badge tone="bad">{detractors.length} need a reply</Badge>}
        pad={false}
      >
        <ul className="divide-y divide-line">
          {detractors.map((f) => (
            <li key={f.id} className="px-5 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="min-w-0 flex-1 text-[12.5px] leading-relaxed text-slate-600">
                  “{f.quote}”
                </p>
                <Badge tone="bad">{f.score}</Badge>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                <span className="font-medium text-slate-500">{f.author}</span>
                <span>{f.source}</span>
                <span>{segmentName(f.segmentId)}</span>
                <span className="rounded-md bg-red-50 px-1.5 py-0.5 font-medium text-red-500">
                  {themeName(f.themeId)}
                </span>
                <span>{f.date}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {/* 5 — Full stream */}
      <Card
        title="Every comment"
        action={
          <div className="flex flex-wrap gap-1.5">
            {(["all", "positive", "neutral", "negative"] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                  filter === f
                    ? "bg-accent text-white"
                    : "border border-line bg-white text-slate-500 hover:border-slate-300 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
        pad={false}
      >
        <div className="flex flex-wrap gap-1.5 border-b border-line px-5 py-3">
          <button
            type="button"
            onClick={() => setTheme("all")}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              theme === "all"
                ? "bg-ink text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-ink"
            }`}
          >
            All themes
          </button>
          {feedbackThemes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                theme === t.id
                  ? "bg-ink text-white"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-ink"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-line">
          {filtered.map((f) => (
            <li key={f.id} className="px-5 py-3.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="min-w-0 flex-1 text-[12.5px] leading-relaxed text-slate-600">
                  “{f.quote}”
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge tone={sentimentTone[f.sentiment]}>{f.sentiment}</Badge>
                  <span className="w-8 text-right text-[12px] font-bold tabular-nums text-ink">
                    {f.score > 0 ? `+${f.score}` : f.score}
                  </span>
                </div>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400">
                {f.author} · {f.source} · {segmentName(f.segmentId)} · {themeName(f.themeId)} · {f.date}
              </p>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-[12.5px] text-slate-400">
            No feedback matches that filter.
          </p>
        )}
      </Card>

      {/* 6 — Actions */}
      <Card title="What we do about it" action={<Badge tone="accent">{customerActions.length} actions</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {customerActions.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-ink">{a.action}</p>
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  {a.owner} · due {a.due}
                  {a.themeId ? ` · ${themeName(a.themeId)}` : ""}
                </p>
              </div>
              <Badge tone={a.impact === "High" ? "bad" : a.impact === "Medium" ? "warn" : "default"}>
                {a.impact}
              </Badge>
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
              body: "The validation dashboard this sentiment feeds.",
            },
            {
              label: "Segments & Personas",
              href: "/founder/customers/segments",
              body: "Which segment is behind each score.",
            },
            {
              label: "Surveys",
              href: "/founder/customers/surveys",
              body: "The survey program behind the themes.",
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
