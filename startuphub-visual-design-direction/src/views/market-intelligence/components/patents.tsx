"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileCheck2, ScrollText, Timer, Zap } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Counter } from "@/views/market-intelligence/components/counter";
import { ip, series } from "@/views/market-intelligence/constants/data";

const points = series.patents.points;
const W = 520;
const H = 150;
const PAD = 10;

const xs = (i: number) => PAD + (i * (W - PAD * 2)) / (points.length - 1);
const minY = Math.min(...points.map((p) => p.y));
const maxY = Math.max(...points.map((p) => p.y));
const ys = (v: number) =>
  H - PAD - ((v - minY) / (maxY - minY || 1)) * (H - PAD * 2);

const coords = points.map((p, i) => ({ x: xs(i), y: ys(p.y) }));

const line = coords
  .map((c, i) => {
    if (i === 0) return `M ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
    const prev = coords[i - 1];
    const cx = (prev.x + c.x) / 2;
    return `C ${cx.toFixed(1)} ${prev.y.toFixed(1)}, ${cx.toFixed(1)} ${c.y.toFixed(1)}, ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
  })
  .join(" ");

const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${H} L ${coords[0].x.toFixed(1)} ${H} Z`;

const factIcons = [FileCheck2, ScrollText, Timer, Zap];

const startupPeak = Math.max(...ip.startupFilings.map((s) => s.value));

export function Patents() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-line bg-white py-24 md:py-32">
      <Container>
        <SectionHead
          align="left"
          eyebrow="Intellectual property"
          title={
            <>
              India crossed 100,000 patent filings.{" "}
              <span className="text-accent">Startups led the way.</span>
            </>
          }
          lead="Patent filing is the slowest-moving signal in the ecosystem and therefore the most honest one: it cannot be talked up in a pitch deck."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-[2.9rem] font-semibold leading-none tracking-[-0.04em] text-ink tabular-nums">
                      <Counter value={105163} />
                    </span>
                    <span className="rounded-full bg-rise-tint px-2.5 py-1 text-[11px] font-semibold text-rise">
                      {ip.headlineDelta}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] text-slate-500">
                    {ip.headlineLabel} — the first time India has crossed six figures
                  </p>
                </div>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
                  WIPO · 2025
                </span>
              </div>

              <div className="mt-7 flex-1">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="h-[150px] w-full"
                  role="img"
                  aria-label={`Patent applications filed in India: ${points
                    .map((p) => `${p.x} ${p.y.toLocaleString("en-IN")}`)
                    .join(", ")}`}
                >
                  <defs>
                    <linearGradient id="miPatentFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3157E8" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#3157E8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={area}
                    fill="url(#miPatentFill)"
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                  />
                  <motion.path
                    d={line}
                    fill="none"
                    stroke="#3157E8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {coords.map((c, i) => (
                    <motion.circle
                      key={points[i].x}
                      cx={c.x}
                      cy={c.y}
                      r="3.2"
                      fill="#fff"
                      stroke="#3157E8"
                      strokeWidth="2"
                      initial={reduce ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.09 }}
                    />
                  ))}
                </svg>
                <div className="mt-1 flex justify-between px-1">
                  {points.map((p) => (
                    <span key={p.x} className="font-mono text-[10px] uppercase text-slate-400">
                      {p.x}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-line bg-soft/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-medium text-slate-600">
                    Patent applications filed by recognised startups
                  </span>
                  <span className="rounded-full bg-rise-tint px-2 py-0.5 text-[11px] font-semibold text-rise">
                    +57%
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {ip.startupFilings.map((s) => (
                    <div key={s.fy} className="flex items-center gap-3">
                      <span className="w-20 font-mono text-[10.5px] uppercase text-slate-400">
                        {s.fy}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200/70">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(s.value / startupPeak) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-accent"
                        />
                      </div>
                      <span className="w-14 text-right text-[12px] font-semibold tabular-nums text-ink">
                        <Counter value={s.value} suffix="+" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-[11.5px] leading-relaxed text-slate-400">
                Source: CGPDTM Annual Report 2024-25 for total filings and{" "}
                <a
                  href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2253019"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline decoration-slate-300 underline-offset-2 transition-colors hover:text-accent"
                >
                  PIB, April 2026
                </a>{" "}
                for startup filings.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {ip.facts.map((f, i) => {
              const Icon = factIcons[i] ?? FileCheck2;
              return (
                <Reveal key={f.label} delay={i * 0.05} className="flex-1">
                  <div className="group flex h-full items-start gap-4 bg-white p-6 transition-colors hover:bg-soft md:px-7">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <div>
                      <div className="text-[1.3rem] font-semibold leading-none tracking-tight text-ink tabular-nums">
                        {f.value}
                      </div>
                      <div className="mt-1.5 text-[13px] leading-snug text-slate-600">
                        {f.label}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-400">
                        {f.note}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            <Reveal delay={0.24}>
              <a
                href="https://www.wipo.int/pressroom/en/articles/2026/article_0017.html"
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-between bg-white px-6 py-4 text-[12px] font-semibold text-slate-500 transition-colors hover:bg-soft hover:text-accent md:px-7"
              >
                WIPO World IP Indicators 2026
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
