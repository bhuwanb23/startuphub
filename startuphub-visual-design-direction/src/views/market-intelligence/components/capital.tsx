"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Info } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import {
  exits,
  fundingCities,
  fundingStages,
  trackers,
} from "@/views/market-intelligence/constants/data";
import { cn } from "@/lib/utils";

const total = fundingStages.reduce((sum, s) => sum + s.amount, 0);
const maxStage = Math.max(...fundingStages.map((s) => s.amount));

function Tone({ value }: { value: string }) {
  const down = value.startsWith("−");
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        down ? "bg-rose-50 text-rose-600" : "bg-rise-tint text-rise"
      )}
    >
      {value}
    </span>
  );
}

export function Capital() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <SectionHead
          align="left"
          eyebrow="Capital"
          title={
            <>
              The money did not disappear.{" "}
              <span className="text-accent">It got selective.</span>
            </>
          }
          lead="Early-stage cheques grew 33% while late-stage capital fell 38%. Read together with the exit market, that is a maturing ecosystem rather than a contracting one."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          {/* stage split */}
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[15.5px] font-semibold text-ink">
                    Capital by stage
                  </h3>
                  <p className="mt-1 text-[12.5px] text-slate-400">
                    Equity raised, FY 2025-26 · ${total.toFixed(1)}B total
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
                  Tracxn
                </span>
              </div>

              <div className="mt-8 flex flex-1 flex-col justify-center gap-7">
                {fundingStages.map((s, i) => (
                  <div key={s.stage}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="flex items-baseline gap-2">
                        <span className="text-[14px] font-semibold text-ink">{s.stage}</span>
                        <span className="text-[11.5px] text-slate-400">{s.note}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold tabular-nums text-ink">
                          ${s.amount.toFixed(1)}B
                        </span>
                        <Tone value={s.delta} />
                      </span>
                    </div>
                    <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(s.amount / maxStage) * 100}%` }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className={cn(
                          "h-full rounded-full",
                          i === 1 ? "bg-accent" : "bg-accent/45"
                        )}
                      />
                    </div>
                    <div className="mt-1.5 text-[11px] tabular-nums text-slate-400">
                      {s.share}% of all capital
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-line pt-4 text-[12px] leading-relaxed text-slate-400">
                Seed funding fell to $1.3B. Early-stage was the only stage that grew — investors moved
                to companies with revenue evidence rather than sized up their bets.
              </p>
            </div>
          </Reveal>

          {/* exits */}
          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
              <div>
                <h3 className="text-[15.5px] font-semibold text-ink">Exits and liquidity</h3>
                <p className="mt-1 text-[12.5px] text-slate-400">
                  The clearest signal in the ecosystem
                </p>
              </div>

              <div className="mt-7 grid flex-1 grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                {exits.map((e) => (
                  <div key={e.label} className="bg-white p-5">
                    <div className="text-[1.55rem] font-semibold leading-none tracking-tight text-ink tabular-nums">
                      {e.value}
                    </div>
                    <div className="mt-1.5 text-[12.5px] font-medium text-slate-600">{e.label}</div>
                    <div className="mt-1 text-[11px] text-slate-400">{e.note}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                  <Building2 className="h-3.5 w-3.5" />
                  Capital concentration · FY 2025-26
                </div>
                <div className="mt-3 flex gap-2.5">
                  {fundingCities.map((c) => (
                    <span
                      key={c.city}
                      className="inline-flex items-baseline gap-2 rounded-lg border border-line px-3 py-2"
                    >
                      <span className="text-[12.5px] font-medium text-slate-600">{c.city}</span>
                      <span className="text-[13px] font-semibold tabular-nums text-ink">
                        {c.share}%
                      </span>
                    </span>
                  ))}
                  <span className="inline-flex items-center rounded-lg px-1 text-[11.5px] text-slate-400">
                    of all funding
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* tracker divergence */}
        <Reveal delay={0.12}>
          <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex flex-col gap-1.5 border-b border-line px-6 py-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Info className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-semibold text-ink">
                    Same year, four trackers, four answers
                  </h3>
                  <p className="mt-0.5 text-[12px] text-slate-400">
                    We publish the spread instead of picking the most flattering number.
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                CY 2025 · equity and debt scopes differ
              </span>
            </div>

            <div className="hidden grid-cols-[1.1fr_0.6fr_0.7fr_0.4fr_1.4fr] gap-4 border-b border-line bg-soft/60 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 md:grid">
              <span>Tracker</span>
              <span>2025 total</span>
              <span>Deals</span>
              <span>YoY</span>
              <span>What it counts</span>
            </div>

            {trackers.map((t) => (
              <div
                key={t.name}
                className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-b border-line px-6 py-4 transition-colors last:border-b-0 hover:bg-soft/60 md:grid-cols-[1.1fr_0.6fr_0.7fr_0.4fr_1.4fr] md:items-center"
              >
                <span className="text-[13.5px] font-semibold text-ink">{t.name}</span>
                <span className="justify-self-end text-[14px] font-semibold tabular-nums text-accent md:justify-self-start">
                  {t.amount}
                </span>
                <span className="text-[12.5px] tabular-nums text-slate-500">{t.rounds}</span>
                <span
                  className={cn(
                    "text-[12.5px] font-medium tabular-nums",
                    t.yoy.startsWith("−") ? "text-rose-600" : "text-slate-400"
                  )}
                >
                  {t.yoy}
                </span>
                <span className="col-span-2 text-[12px] text-slate-400 md:col-span-1">{t.note}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <a
            href="https://tracxn.com/d/insights/market-reports/india-tech-annual-funding-report-fy-2025-2026/__bWhXNDL19uUgmF-ED7axBlmbGfcJ2AEuVTbkQiUWFRM"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-slate-500 transition-colors hover:text-accent"
          >
            Read the Tracxn FY 2025-26 report
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
