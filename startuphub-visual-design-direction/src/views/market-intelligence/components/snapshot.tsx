import {
  Briefcase,
  CircleDollarSign,
  Gem,
  Landmark,
  Rocket,
  ScrollText,
  TrendingDown,
  TrendingUp,
  Minus,
} from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Counter } from "@/views/market-intelligence/components/counter";
import { kpis, type Kpi } from "@/views/market-intelligence/constants/data";
import { cn } from "@/lib/utils";

const icons: Record<Kpi["id"], typeof Rocket> = {
  startups: Rocket,
  jobs: Briefcase,
  capital: CircleDollarSign,
  unicorns: Gem,
  patents: ScrollText,
  fof: Landmark,
};

const toneClass = {
  up: "bg-rise-tint text-rise",
  down: "bg-rose-50 text-rose-600",
  flat: "bg-slate-100 text-slate-500",
} as const;

const toneIcon = { up: TrendingUp, down: TrendingDown, flat: Minus } as const;

export function Snapshot() {
  return (
    <section className="bg-white pb-24 pt-16 md:pb-28 md:pt-20">
      <Container>
        <SectionHead
          align="left"
          eyebrow="State of play"
          title={
            <>
              Six numbers that frame{" "}
              <span className="text-accent">every funding decision.</span>
            </>
          }
          lead="Not projections and not estimates — published counts from the ministry that issues them and the trackers that price them. Each figure names its source and its as-of date."
        />

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {kpis.map((k) => {
              const Icon = icons[k.id];
              const Tone = toneIcon[k.tone];
              return (
                <div
                  key={k.id}
                  className="group flex flex-col bg-white p-6 transition-colors duration-300 hover:bg-soft md:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                        toneClass[k.tone]
                      )}
                    >
                      <Tone className="h-3 w-3" />
                      {k.delta}
                    </span>
                  </div>

                  <div className="mt-5 text-[2.05rem] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">
                    <Counter
                      value={k.value}
                      decimals={k.decimals}
                      prefix={k.prefix}
                      suffix={k.suffix}
                    />
                  </div>
                  <div className="mt-2 text-[13.5px] font-medium text-slate-700">{k.label}</div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{k.note}</p>

                  <div className="mt-auto flex items-center gap-1.5 border-t border-line pt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                    <a
                      href={k.provenance.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="transition-colors hover:text-accent"
                    >
                      {k.provenance.source}
                    </a>
                    <span className="text-slate-300">·</span>
                    <span>{k.provenance.asOf}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
