"use client";

import { ArrowUpRight, CalendarClock, HandCoins } from "lucide-react";
import { Badge, Card, PageHeader, Stat } from "@/components/app/widgets";
import {
  averageFit,
  grantStatusTone,
  grants,
  investorStatusTone,
  investors,
  nextGrantClose,
  totalGrantLakh,
} from "@/users/startup/constants/funding-data";

const rupee = (lakh: number) => `₹${(lakh / 100).toFixed(1)} Cr`;

export function FundingDiscovery() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Funding Discovery"
        desc="Capital sources matched to your stage, sector and ticket — ranked by AI fit."
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          icon={HandCoins}
          label="Investors tracked"
          value={String(investors.length)}
          delta={`${investors.filter((i) => i.status !== "Passed").length} still live`}
          tone="good"
        />
        <Stat
          icon={HandCoins}
          label="Average fit"
          value={`${averageFit}%`}
          hint="across every investor"
          tone="default"
        />
        <Stat
          icon={CalendarClock}
          label="Non-dilutive on offer"
          value={rupee(totalGrantLakh)}
          delta={`${grants.length} grants`}
          tone="good"
        />
        <Stat
          icon={CalendarClock}
          label="Next close"
          value={`${nextGrantClose.daysLeft} days`}
          hint={nextGrantClose.name}
          tone="default"
        />
      </div>

      {/* 2 — Investors */}
      <Card title="Recommended investors" action={<Badge tone="accent">{investors.length} live matches</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {investors.map((i) => (
            <li key={i.id} className="flex items-center gap-4 px-5 py-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-[12px] font-bold text-accent">
                {i.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-[14px] font-semibold text-ink">{i.name}</p>
                  <Badge>{i.type}</Badge>
                  <Badge tone={investorStatusTone[i.status]}>{i.status}</Badge>
                </div>
                <p className="mt-0.5 truncate text-[12px] text-slate-500">{i.thesis}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{i.stage} · {i.ticket} · {i.geography}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-accent">{i.fit}%</span>
                <button className="flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-[12px] font-semibold text-ink hover:border-accent hover:text-accent">
                  Request intro <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {/* 3 — Grants */}
      <Card title="Recommended grants" action={<Badge tone="good">{rupee(totalGrantLakh)} on offer</Badge>} pad={false}>
        <ul className="divide-y divide-line">
          {grants.map((g) => (
            <li key={g.id} className="flex items-center gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <p className="text-[14px] font-semibold text-ink">{g.name}</p>
                  <span className="text-[12px] font-bold text-emerald-600">{g.amount}</span>
                  <Badge tone={grantStatusTone[g.status]}>{g.status}</Badge>
                </div>
                <p className="mt-0.5 text-[12px] text-slate-500">{g.note}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-500">
                  {g.close} · {g.daysLeft}d
                </span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-accent">{g.fit}%</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
