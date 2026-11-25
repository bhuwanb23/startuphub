"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users, Building2, Landmark } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Counter } from "@/views/market-intelligence/components/counter";
import { geography, states } from "@/views/market-intelligence/constants/data";

const max = Math.max(...states.map((s) => s.count));

const mini = [
  { icon: MapPin, value: 770, suffix: "+", label: "districts with a recognised startup" },
  { icon: Landmark, value: 36, suffix: "", label: "States and Union Territories covered" },
  { icon: Users, value: 48, suffix: "%", label: "have at least one woman director" },
  { icon: Building2, value: 6789, suffix: "", label: "recognitions since closed or struck off" },
];

export function Geography() {
  return (
    <section className="border-t border-line bg-soft py-24 md:py-32">
      <Container>
        <SectionHead
          align="left"
          eyebrow="Geography"
          title={
            <>
              It stopped being{" "}
              <span className="text-accent">a Bengaluru story.</span>
            </>
          }
          lead="State-wise recognitions from the ministry's own register. The concentration is still real — but half the ecosystem now sits outside the five metros."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[15.5px] font-semibold text-ink">
                  Recognised startups by State / UT
                </h3>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                  Top 10 of 36
                </span>
              </div>

              <div className="mt-7 flex flex-1 flex-col justify-center gap-3.5">
                {states.map((s, i) => (
                  <div
                    key={s.state}
                    className="group grid grid-cols-[104px_1fr_56px_38px] items-center gap-3"
                  >
                    <span className="truncate text-[12.5px] font-medium text-slate-600">
                      {s.state}
                    </span>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(s.count / max) * 100}%` }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                          duration: 0.9,
                          delay: 0.1 + i * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full rounded-full bg-accent/80 transition-colors group-hover:bg-accent"
                      />
                    </div>
                    <span className="text-right text-[12.5px] font-semibold tabular-nums text-ink">
                      <Counter value={s.count} />
                    </span>
                    <span className="text-right text-[11px] tabular-nums text-slate-400">
                      {s.pct.toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-7 border-t border-line pt-4 text-[12px] leading-relaxed text-slate-400">
                The top ten states hold {geography.top10Share.toFixed(1)}% of all{" "}
                {geography.total.toLocaleString("en-IN")} recognitions on the register at{" "}
                {geography.asOf}.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.06}>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-ink p-7 text-white md:p-8">
                <div
                  aria-hidden="true"
                  className="dot-grid-dark absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_100%_0%,black,transparent)]"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                    <span className="ping-dot h-1.5 w-1.5 rounded-full bg-accent-300 text-accent-300" />
                    Structural shift
                  </span>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-[3.4rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                      <Counter value={geography.nonMetro} suffix="%" />
                    </span>
                    <span className="mb-2 text-[13px] text-white/60">
                      of recognised startups
                    </span>
                  </div>
                  <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-white/70">
                    come from non-metro cities — up from a rounding error a decade ago. Lower
                    costs, stronger industrial clusters and better infrastructure did what
                    incentives alone could not.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {mini.map((m) => (
                  <div key={m.label} className="bg-white p-5">
                    <m.icon className="h-4 w-4 text-accent/70" strokeWidth={1.7} />
                    <div className="mt-3 text-[1.35rem] font-semibold leading-none tracking-tight text-ink tabular-nums">
                      <Counter value={m.value} suffix={m.suffix} />
                    </div>
                    <div className="mt-1.5 text-[11.5px] leading-snug text-slate-500">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <a
                href={geography.provenance.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400 transition-colors hover:text-accent"
              >
                {geography.provenance.source} · {geography.provenance.asOf}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
