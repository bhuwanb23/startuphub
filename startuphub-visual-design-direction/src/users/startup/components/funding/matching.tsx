"use client";

import { Badge, Card, PageHeader, Progress, Stat } from "@/components/app/widgets";
import { fitFactors, fitProfileScore, investorStatusTone, matchExplanations } from "@/users/startup/constants/funding-data";

export function InvestorMatching() {
  return (
    <div className="space-y-5">
      <PageHeader title="Investor Matching" desc="Not a contact list — explained, evidence-based matches." />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Fit profile score" value={`${fitProfileScore}`} hint="mean across six factors" tone="good" />
        <Stat label="Factors scored" value={String(fitFactors.length)} hint="model inputs" tone="default" />
        <Stat label="Explained matches" value={String(matchExplanations.length)} hint="best two, evidenced" tone="default" />
        <Stat
          label="Lowest factor"
          value={`${Math.min(...fitFactors.map((f) => f.score))}`}
          hint={fitFactors.reduce((a, b) => (a.score < b.score ? a : b)).label}
          tone="warn"
        />
      </div>

      {/* 2 — Fit profile + explanations */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Card title="Your fit profile">
          <ul className="space-y-4">
            {fitFactors.map((f) => (
              <li key={f.id} className="flex items-center gap-3">
                <span className="w-36 text-[12.5px] font-medium text-slate-600">{f.label}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${f.score}%` }} />
                </div>
                <span className="w-8 text-right text-[12.5px] font-semibold tabular-nums text-ink">{f.score}</span>
              </li>
            ))}
          </ul>
          {fitFactors.filter((f) => f.note).length > 0 && (
            <p className="mt-5 rounded-xl bg-accent-mist p-4 text-[12.5px] leading-relaxed text-slate-600">
              {fitFactors.find((f) => f.note)?.note}
            </p>
          )}
        </Card>

        <div className="space-y-5">
          {matchExplanations.map((e) => (
            <Card key={e.id} title={e.name} action={<Badge tone="accent">Why this match · {e.fit}%</Badge>}>
              <ul className="space-y-2.5">
                {e.reasons.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3.5">
                <Badge>{e.ticket}</Badge>
                <Badge>{e.stage}</Badge>
                <Badge tone={investorStatusTone[e.status]}>{e.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 3 — Where the model stands */}
      <Card title="How to sharpen the matches">
        <div className="grid gap-3 sm:grid-cols-3">
          {fitFactors
            .filter((f) => f.score < 95)
            .map((f) => (
              <div key={f.id} className="rounded-xl border border-line p-4">
                <p className="text-[13px] font-semibold text-ink">{f.label}</p>
                <p className="mt-1 text-[12px] text-slate-400">
                  {f.note ?? `At ${f.score} — improving this factor lifts every match.`}
                </p>
                <Progress value={f.score} className="mt-3" tone={f.score < 80 ? "warn" : "accent"} />
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
}
