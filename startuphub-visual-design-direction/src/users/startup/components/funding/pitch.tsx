"use client";

import { Plus, Share2 } from "lucide-react";
import { Badge, Card, PageHeader, Progress, Stat } from "@/components/app/widgets";
import { averageDeckScore, deckFeedback, decks, totalDeckViews } from "@/users/startup/constants/funding-data";
import type { Tone } from "@/users/startup/constants/funding-data";

const deckTone = (score: number): Tone => (score < 75 ? "warn" : score < 85 ? "accent" : "good");

export function PitchDeck() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Pitch Deck"
        desc="Versions, views and AI feedback on what actually lands with investors."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-[10px] bg-accent px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-accent-deep">
            <Plus className="h-3.5 w-3.5" /> New deck
          </button>
        }
      />

      {/* 1 — Headline metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Decks" value={String(decks.length)} hint="across audiences" tone="default" />
        <Stat label="Average narrative score" value={`${averageDeckScore}`} hint="mean across decks" tone="good" />
        <Stat label="Total views" value={String(totalDeckViews)} delta={`${decks.filter((d) => d.views > 0).length} opened`} tone="good" />
        <Stat label="Slides to fix" value={String(deckFeedback.filter((f) => f.score < 85).length)} hint="below 85" tone="warn" />
      </div>

      {/* 2 — Decks + feedback */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <Card title="My decks" pad={false}>
          <ul className="divide-y divide-line">
            {decks.map((d) => (
              <li key={d.id} className="flex items-center gap-4 px-5 py-4">
                <div className="grid h-10 w-14 shrink-0 place-items-center rounded-lg bg-accent-soft text-[10px] font-bold text-accent">DECK</div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold text-ink">{d.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-slate-400">{d.version} · {d.updated} · {d.views} views</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Audience: {d.audience}</p>
                </div>
                <Badge tone={deckTone(d.score)}>{d.score}</Badge>
                <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-ink" aria-label="Share">
                  <Share2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="AI pitch feedback — main deck">
          <ul className="space-y-4">
            {deckFeedback.map((f) => (
              <li key={f.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[13px] font-semibold text-ink">{f.slide}</p>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      f.score < 75 ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                    }`}
                  >
                    {f.score}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{f.note}</p>
                <Progress value={f.score} className="mt-2" tone={f.score < 75 ? "warn" : "accent"} />
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
