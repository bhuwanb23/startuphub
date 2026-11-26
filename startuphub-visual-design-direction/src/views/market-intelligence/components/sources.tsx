import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Container, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { methodology, sources, type SourceRef } from "@/views/market-intelligence/constants/data";
import { cn } from "@/lib/utils";

const kindClass: Record<SourceRef["kind"], string> = {
  Official: "bg-accent-soft text-accent",
  Tracker: "bg-slate-100 text-slate-600",
  Global: "bg-amber-tint text-amber-dim",
};

export function Sources() {
  return (
    <section id="sources" className="border-t border-line bg-white py-24 md:py-32">
      <Container>
        <SectionHead
          align="left"
          eyebrow="Sources and method"
          title={
            <>
              Every number here,{" "}
              <span className="text-accent">traceable in one click.</span>
            </>
          }
          lead="Eight primary and tracker publications, read directly. No aggregator sites, no modelled estimates, no chart that cannot be reproduced from the document next to it."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {sources.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.035}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col bg-white p-6 transition-colors duration-300 hover:bg-soft"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
                      kindClass[s.kind]
                    )}
                  >
                    {s.kind}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-slate-400">
                    {s.date}
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="text-[14.5px] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                    {s.title}
                  </h3>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-slate-500">{s.publisher}</div>
                <p className="mt-2 text-[11.5px] leading-relaxed text-slate-400">{s.covers}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-soft/70 p-6 md:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-accent shadow-[0_1px_2px_rgba(11,18,32,0.06)]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <h3 className="text-[14.5px] font-semibold text-ink">How we treat the numbers</h3>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
            {methodology.map((m, i) => (
              <div key={m.title} className="bg-white p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                  0{i + 1}
                </span>
                <h4 className="mt-2 text-[13px] font-semibold text-ink">{m.title}</h4>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
