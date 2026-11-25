"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import { useState } from "react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { series, type SeriesKey, type SeriesPoint } from "@/views/market-intelligence/constants/data";
import { cn } from "@/lib/utils";

/* Height available to the tallest bar, leaving room for the value label
   inside the 240px plot area. */
const BAR_AREA = 196;

const tabs: { key: SeriesKey; label: string }[] = [
  { key: "recognitions", label: "Recognitions" },
  { key: "patents", label: "Patent filings" },
  { key: "capital", label: "Capital raised" },
];

function format(s: (typeof series)[SeriesKey], value: number) {
  return `${s.prefix ?? ""}${value.toLocaleString("en-IN", {
    minimumFractionDigits: s.decimals ?? 0,
    maximumFractionDigits: s.decimals ?? 0,
  })}${s.suffix ?? ""}`;
}

export default function SeriesChart() {
  const [tab, setTab] = useState<SeriesKey>("recognitions");
  const [hovered, setHovered] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const active = series[tab];
  const points = active.points;
  const max = Math.max(...points.map((p) => p.y));
  const dense = points.length >= 6;

  const focused: SeriesPoint = hovered !== null ? points[hovered] : points[points.length - 1];
  const focusedIndex = hovered !== null ? hovered : points.length - 1;
  const previous = points[focusedIndex - 1];

  return (
    <section className="border-t border-line bg-soft py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            align="left"
            eyebrow="Ten-year record"
            title={
              <>
                The trend lines,{" "}
                <span className="text-accent">drawn from the primary data.</span>
              </>
            }
            lead="Three series that explain the market better than any index: how many startups are being recognised, how much IP they file, and how much capital actually clears."
          />
          <Reveal delay={0.1}>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400 md:inline-flex">
              <Info className="h-3.5 w-3.5" />
              Hover a year for detail
            </span>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_4px_rgba(11,18,32,0.04)]">
            {/* header */}
            <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-7">
              <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto rounded-xl bg-soft p-1">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => {
                      setTab(t.key);
                      setHovered(null);
                    }}
                    className={cn(
                      "shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-200",
                      t.key === tab
                        ? "bg-white text-ink shadow-[0_1px_2px_rgba(11,18,32,0.08)]"
                        : "text-slate-500 hover:text-ink"
                    )}
                    aria-pressed={t.key === tab}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex items-end gap-3 sm:text-right">
                <div>
                  <motion.div
                    key={`${tab}-${focusedIndex}`}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[1.45rem] font-semibold leading-none tracking-tight text-ink tabular-nums"
                  >
                    {format(active, focused.y)}
                  </motion.div>
                  <div className="mt-1.5 text-[11px] text-slate-400">
                    {focused.x} · {active.unit}
                  </div>
                </div>
                <span className="mb-0.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent tabular-nums">
                  {active.headline(focused, previous)}
                </span>
              </div>
            </div>

            {/* chart */}
            <div
              className="relative px-4 pb-2 pt-9 sm:px-6 md:px-7"
              role="img"
              aria-label={`${active.title}. ${points
                .map((p) => `${p.x}: ${format(active, p.y)}`)
                .join(", ")}`}
            >
              <div className="relative h-[240px]">
                {/* gridlines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-11 top-0"
                >
                  {[0, 25, 50, 75, 100].map((p) => (
                    <div
                      key={p}
                      className="absolute inset-x-0 border-t border-dashed border-line/80"
                      style={{ bottom: `${p}%` }}
                    />
                  ))}
                </div>

                <div
                  className={cn(
                    "relative flex h-full items-end",
                    dense ? "gap-1.5 sm:gap-2.5" : "mx-auto w-full max-w-[440px] gap-6 sm:gap-10"
                  )}
                >
                  {points.map((p, i) => {
                    const barHeight = Math.max(6, (p.y / max) * BAR_AREA);
                    const isFocused = i === focusedIndex;
                    return (
                      <div
                        key={`${tab}-${p.x}`}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        className="group flex h-full flex-1 flex-col justify-end"
                      >
                        <div
                          className={cn(
                            "mb-2 text-center font-mono text-[10.5px] font-medium tabular-nums transition-opacity duration-200",
                            isFocused
                              ? "text-ink opacity-100"
                              : "text-slate-400 opacity-0 group-hover:opacity-100"
                          )}
                        >
                          {format(active, p.y)}
                        </div>
                        <motion.div
                          initial={reduce ? false : { scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: reduce ? 0 : i * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ transformOrigin: "bottom", height: barHeight }}
                          className={cn(
                            "w-full rounded-t-[7px] transition-colors duration-200",
                            isFocused
                              ? "bg-accent"
                              : "bg-[linear-gradient(180deg,#728FF4_0%,#C7D3FD_100%)]"
                          )}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className={cn(
                  "mt-3 flex items-center",
                  dense ? "gap-1.5 sm:gap-2.5" : "mx-auto w-full max-w-[440px] gap-6 sm:gap-10"
                )}
              >
                {points.map((p, i) => (
                  <span
                    key={`x-${tab}-${p.x}`}
                    className={cn(
                      "flex-1 text-center font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors",
                      i === focusedIndex ? "text-ink" : "text-slate-400"
                    )}
                  >
                    {p.x}
                  </span>
                ))}
              </div>
            </div>

            {/* footer */}
            <div className="flex flex-col gap-1.5 border-t border-line bg-soft/60 px-5 py-3.5 md:px-7">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-500">
                <span className="font-medium text-slate-600">{active.title}</span>
                <a
                  href={active.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-0.5 font-semibold text-accent transition-colors hover:text-accent-deep"
                >
                  {active.source}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <p className="text-[11.5px] leading-relaxed text-slate-400">{active.footnote}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
