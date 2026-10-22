"use client";

import { ArrowUpRight, Eye, Lock, Plus } from "lucide-react";
import { Badge, Card, PageHeader, Progress, Stat } from "@/components/app/widgets";
import {
  dataRoomActivity,
  dataRoomSections,
  dataRoomWarning,
  dataRoomWeighted,
  totalDocs,
  weakestSection,
} from "@/users/startup/constants/funding-data";

export function DataRoom() {
  const totalVisits = dataRoomSections.reduce((sum, s) => sum + s.visits, 0);
  const readySections = dataRoomSections.filter((s) => s.completeness >= 70).length;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Data Room"
        desc="Diligence, pre-assembled — every document versioned, every visitor logged."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-[10px] bg-accent px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-accent-deep">
            <Plus className="h-3.5 w-3.5" /> Grant access
          </button>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Documents" value={String(totalDocs)} hint="across every section" tone="default" />
        <Stat label="Completeness" value={`${dataRoomWeighted}%`} delta="weighted by docs" tone="good" />
        <Stat label="Sections ready" value={`${readySections}/${dataRoomSections.length}`} hint="above 70%" tone="default" />
        <Stat label="Visits" value={String(totalVisits)} delta={`${dataRoomActivity.length} logged`} tone="good" />
      </div>

      {/* 2 — Sections + activity */}
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Card title="Sections" pad={false}>
          <ul className="divide-y divide-line">
            {dataRoomSections.map((s) => (
              <li key={s.id} className="px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Lock className="h-3.5 w-3.5 text-slate-300" />
                    <p className="text-[13.5px] font-semibold text-ink">{s.name}</p>
                    {s.id === weakestSection.id && <Badge tone="warn">Needs work</Badge>}
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px] text-slate-400">
                    <span>{s.docs} docs</span>
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {s.visits}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <Progress value={s.completeness} tone={s.completeness < 70 ? "warn" : "accent"} className="flex-1" />
                  <span className="w-10 text-right text-[12px] font-semibold tabular-nums text-ink">{s.completeness}%</span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400">Access: {s.access} · Owner: {s.owner}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Visitor activity" action={<Badge tone="accent">{dataRoomActivity.length} this week</Badge>}>
          <ul className="space-y-4">
            {dataRoomActivity.map((a) => (
              <li key={a.id} className="border-l-2 border-accent/60 pl-4">
                <p className="text-[13px] font-semibold text-ink">{a.who}</p>
                <p className="mt-0.5 text-[12.5px] text-slate-500">{a.what}</p>
                <p className="mt-1 text-[11px] text-slate-300">{a.when} · {a.minutes} min</p>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-[12.5px] leading-relaxed text-slate-600">
            {dataRoomWarning}
          </div>
        </Card>
      </div>
    </div>
  );
}
