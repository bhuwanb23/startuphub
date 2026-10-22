"use client";

import { ArrowUpRight, Plus, Wallet } from "lucide-react";
import Link from "next/link";
import { Badge, Card, GaugeRing, PageHeader, Progress, Stat } from "@/components/app/widgets";
import {
  activeInvestors,
  averageFit,
  dataRoomInsight,
  dataRoomSections,
  dataRoomWeighted,
  investorStatusTone,
  pipelineByStage,
  readinessNote,
  readinessScore,
  round,
  roundProgress,
  signedLakh,
  topMatch,
  weakestReadiness,
  weakestSection,
} from "@/users/startup/constants/funding-data";

const rupee = (lakh: number) => `₹${(lakh / 100).toFixed(1)} Cr`;

export function Funding() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Funding"
        desc="Capital as a managed pipeline — matches, meetings and a data room that never sleeps."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-[10px] bg-accent px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-accent-deep">
            <Plus className="h-3.5 w-3.5" /> Start a round
          </button>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={Wallet}
          label="Round"
          value={`${round.name} · ${rupee(round.targetLakh)}`}
          delta={`${roundProgress}% banked`}
          tone="good"
        />
        <Stat
          icon={ArrowUpRight}
          label="Banked so far"
          value={rupee(signedLakh)}
          hint="signed term sheets"
          tone="default"
        />
        <Stat
          icon={ArrowUpRight}
          label="Average investor fit"
          value={`${averageFit}%`}
          delta={`${activeInvestors.length} active threads`}
          tone="good"
        />
        <Stat
          icon={ArrowUpRight}
          label="Data room"
          value={`${dataRoomWeighted}%`}
          hint="weighted complete"
          tone="default"
        />
      </div>

      {/* 2 — Readiness + pipeline */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-4">
            <GaugeRing value={readinessScore} size={84} label="score" />
            <div>
              <p className="text-[14px] font-semibold text-ink">Readiness score</p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{readinessNote}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-amber-500">
                Weakest: {weakestReadiness.label}
              </p>
            </div>
          </div>
        </Card>
        <Card title="Investor pipeline" className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-4">
            {pipelineByStage.map((p) => (
              <div key={p.stage} className="rounded-xl border border-line p-4 text-center">
                <span className="text-2xl font-semibold text-ink tabular-nums">{p.count}</span>
                <p className="mt-1 text-[11.5px] leading-tight text-slate-400">{p.stage}</p>
                <Progress value={p.pct} className="mt-3" tone={p.count === 0 ? "warn" : "accent"} />
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11.5px] leading-relaxed text-slate-400">
            Every count is derived from the investor ledger — adding a fund in Discovery moves this
            funnel automatically.
          </p>
        </Card>
      </div>

      {/* 3 — Matches + data-room pulse */}
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Card
          title="AI investor matches"
          action={
            <Link href="/founder/funding/matching" className="text-[12px] font-semibold text-accent hover:text-accent-deep">
              See why →
            </Link>
          }
          pad={false}
        >
          <ul className="divide-y divide-line">
            {activeInvestors.map((m) => (
              <li key={m.id} className="flex items-center gap-4 px-5 py-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-[13px] font-bold text-accent">
                  {m.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-[14px] font-semibold text-ink">{m.name}</p>
                    <span className="text-[11px] text-slate-400">{m.ticket}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-slate-500">{m.why}</p>
                  <p className="mt-1 text-[11px] font-semibold text-accent">{m.status}</p>
                </div>
                <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-accent">{m.fit}%</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-line px-5 py-3.5 text-[11.5px] leading-relaxed text-slate-400">
            Best match is <span className="font-semibold text-ink">{topMatch.name}</span> at {topMatch.fit}% — {topMatch.why}.
          </p>
        </Card>

        <Card title="Data room completeness" action={<ArrowUpRight className="h-4 w-4 text-slate-400" />}>
          <ul className="space-y-4">
            {dataRoomSections.map((d) => (
              <li key={d.id}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-slate-600">{d.name} <span className="text-slate-300">· {d.docs} docs</span></span>
                  <span className="font-semibold tabular-nums text-ink">{d.completeness}%</span>
                </div>
                <Progress value={d.completeness} tone={d.completeness < 70 ? "warn" : "accent"} className="mt-2" />
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-accent-mist p-3.5 text-[12px] leading-relaxed text-slate-600">
            {dataRoomInsight}
          </p>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-amber-500">
            Weakest: {weakestSection.name}
          </p>
        </Card>
      </div>
    </div>
  );
}
