"use client";

import { Flag, Target, TrendingUp, Wallet } from "lucide-react";
import Link from "next/link";
import { Badge, Card, GaugeRing, PageHeader, Progress, Stat } from "@/components/app/widgets";
import {
  commitmentStatusTone,
  commitments,
  coveredLakh,
  coveredProgress,
  grantTopUpLakh,
  milestoneCostLakh,
  milestoneStatusTone,
  milestones,
  remainingLakh,
  round,
  roundProgress,
  signedLakh,
  useOfFunds,
  useOfFundsTotal,
  verbalLakh,
} from "@/users/startup/constants/funding-data";
import { investors } from "@/users/startup/constants/funding-data";

const rupee = (lakh: number) => `₹${(lakh / 100).toFixed(1)} Cr`;

export function Fundraising() {
  const investorName = (id: string) => investors.find((i) => i.id === id)?.name ?? id;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Fundraising"
        desc={`The live ${round.name} — target, commitments, where the money goes and what it has to prove.`}
        actions={
          <Link
            href="/founder/funding/data-room"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-line px-4 py-2.5 text-[13px] font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Open data room
          </Link>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={Target}
          label="Round target"
          value={rupee(round.targetLakh)}
          delta={`${round.runwayMonths} months runway`}
          tone="good"
        />
        <Stat
          icon={Wallet}
          label="Banked"
          value={rupee(signedLakh)}
          delta={`${roundProgress}% of target`}
          tone="good"
        />
        <Stat
          icon={TrendingUp}
          label="Spoken for"
          value={rupee(coveredLakh)}
          hint={`incl. ${rupee(verbalLakh)} in diligence`}
          tone="default"
        />
        <Stat
          icon={Flag}
          label="Still to find"
          value={rupee(remainingLakh)}
          hint={`${coveredProgress}% covered`}
          tone="warn"
        />
      </div>

      {/* 2 — Round status */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="flex items-center gap-4">
            <GaugeRing value={roundProgress} size={84} label="banked" />
            <div>
              <p className="text-[14px] font-semibold text-ink">{round.name} progress</p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
                {rupee(signedLakh)} signed of {rupee(round.targetLakh)}. Closes {round.closeTarget}.
              </p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-accent">
                {round.valuation}
              </p>
            </div>
          </div>
        </Card>

        <Card title="Round thesis" className="lg:col-span-2">
          <p className="text-[14px] leading-relaxed text-slate-600">{round.thesis}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="accent">Closes {round.closeTarget}</Badge>
            <Badge tone="good">{round.runwayMonths} months runway</Badge>
            <Badge>{round.valuation}</Badge>
            <Badge tone="warn">{rupee(grantTopUpLakh)} non-dilutive alongside</Badge>
          </div>
        </Card>
      </div>

      {/* 3 — Commitments */}
      <Card title="Commitments" action={<Badge tone="accent">{commitments.length} conversations</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {commitments.map((c) => (
            <li key={c.id} className="flex items-center gap-4 px-5 py-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-[13px] font-bold text-accent">
                {investorName(c.investorId).split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[14px] font-semibold text-ink">{investorName(c.investorId)}</p>
                  <Badge tone={commitmentStatusTone[c.status]}>{c.status}</Badge>
                  <span className="text-[11px] text-slate-400">{c.date}</span>
                </div>
                <p className="mt-0.5 truncate text-[12px] text-slate-500">{c.note}</p>
              </div>
              <span className="shrink-0 text-[14px] font-semibold tabular-nums text-ink">
                {rupee(c.amountLakh)}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 4 — Use of funds + milestones */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <Card
          title="Where the money goes"
          action={
            <Badge tone={useOfFundsTotal === 100 ? "good" : "bad"}>{useOfFundsTotal}%</Badge>
          }
        >
          <ul className="space-y-4">
            {useOfFunds.map((u) => (
              <li key={u.id}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-slate-600">{u.label}</span>
                  <span className="font-semibold tabular-nums text-ink">{u.pct}%</span>
                </div>
                <Progress value={u.pct} tone="accent" className="mt-2" />
                <p className="mt-1 text-[11px] leading-snug text-slate-400">{u.note}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="What the round has to prove" action={<Badge tone="accent">{milestones.length} milestones</Badge>}>
          <ul className="space-y-4">
            {milestones.map((m) => (
              <li key={m.id} className="rounded-xl border border-line p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13px] font-semibold text-ink">{m.name}</p>
                  <Badge tone={milestoneStatusTone[m.status]}>{m.status}</Badge>
                </div>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{m.proves}</p>
                <div className="mt-2.5 flex items-center gap-3">
                  <Progress value={m.progress} tone={m.status === "At risk" ? "warn" : "accent"} className="flex-1" />
                  <span className="w-10 text-right text-[12px] font-semibold tabular-nums text-ink">{m.progress}%</span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400">
                  Due {m.due} · {rupee(m.costLakh)} · {rupee(milestoneCostLakh)} across all milestones
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* 5 — Where to go next */}
      <Card title="Where to go next">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Funding Discovery", href: "/founder/funding/discovery", body: "Find the capital still to raise." },
            { label: "Investor Matching", href: "/founder/funding/matching", body: "Why a given fund fits this round." },
            { label: "Pitch Deck", href: "/founder/funding/pitch", body: "The narrative that carries the ask." },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border border-line p-4 transition-colors hover:border-accent"
            >
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                {link.label}
                <span className="text-accent transition-transform group-hover:translate-x-0.5">→</span>
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{link.body}</p>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
